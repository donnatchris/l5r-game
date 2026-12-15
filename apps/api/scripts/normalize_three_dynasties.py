#!/usr/bin/env python3
"""Split the local Three Dynasties SQLite catalog into queryable fields."""

import sqlite3
from contextlib import closing
from pathlib import Path
from tempfile import NamedTemporaryFile


API = Path(__file__).resolve().parents[1]
SOURCE = API / "three-dynasties.sqlite"
DESTINATION = API / "three-dynasties-normalized.sqlite"

# Canonical integers are convenient to query. Preserve printed notation like
# "+1", "-", "*" and "2*" verbatim.
STATS = {
    "chi": "chi",
    "cost": "gold_cost",
    "focus": "focus_value",
    "force": "force",
    "honor": "honor_requirement",
    "ph": "personal_honor",
    "production": "gold_production",
    "startinghonor": "starting_honor",
    "strength": "province_strength",
}


def identifier(name):
    return '"' + name.replace('"', '""') + '"'


def normalize(db, table, owner, identity_columns, relationships=()):
    scalar_fields = db.execute(f"""
        SELECT field.key
        FROM source.{table} AS document, json_each(document.data) AS field
        GROUP BY field.key
        HAVING min(CASE field.type
            WHEN 'text' THEN 1
            WHEN 'array' THEN json_array_length(field.value) = 1
                AND json_type(field.value, '$[0]') IS 'text'
            ELSE 0
        END) = 1
        ORDER BY field.key
    """).fetchall()
    identities = [definition.split()[0] for definition in identity_columns]
    definitions = list(identity_columns)
    names = identities.copy()
    values = [f"document.{name}" for name in identities]
    parameters = []
    for (field,) in scalar_fields:
        if field in identities:
            continue
        column = identifier(STATS.get(field, field))
        names.append(column)
        definitions.append(f"{column} {'ANY' if field in STATS else 'TEXT'}")
        # Collapse only text and singleton text arrays into convenience columns.
        # The field tree below preserves the exact shape of every source value.
        values.append("""(
            SELECT CASE field.type
                WHEN 'array' THEN json_extract(field.value, '$[0]')
                ELSE field.value
            END
            FROM json_each(document.data) AS field
            WHERE field.key = ?
        )""")
        parameters.append(field)

    fields = "card_fields" if table == "cards" else "printing_fields"
    db.execute(f"CREATE TABLE {table} ({', '.join(definitions + list(relationships))}) STRICT")
    db.execute(
        f"INSERT INTO {table} ({', '.join(names)}) "
        f"SELECT {', '.join(values)} FROM source.{table} AS document ORDER BY document.{owner}",
        parameters,
    )
    for column in STATS.values():
        if identifier(column) in names:
            db.execute(f"""
                UPDATE {table}
                SET {column} = CAST({column} AS INTEGER)
                WHERE CAST(CAST({column} AS INTEGER) AS TEXT) = {column}
            """)

    db.execute(f"""
        CREATE TABLE {fields} (
            {owner} INTEGER NOT NULL REFERENCES {table}({owner}) ON DELETE CASCADE,
            node_id INTEGER NOT NULL,
            parent_id INTEGER,
            key ANY,
            kind TEXT NOT NULL,
            value ANY,
            PRIMARY KEY ({owner}, node_id),
            FOREIGN KEY ({owner}, parent_id) REFERENCES {fields}({owner}, node_id)
        ) STRICT, WITHOUT ROWID
    """)
    db.execute(f"""
        INSERT INTO {fields}
        SELECT document.{owner}, field.id, field.parent, field.key, field.type, field.atom
        FROM source.{table} AS document, json_tree(document.data) AS field
    """)
    db.execute(f"CREATE INDEX {fields}_parent ON {fields} ({owner}, parent_id)")


def main():
    with NamedTemporaryFile(dir=API, suffix=".tmp", delete=False) as file:
        temporary = Path(file.name)
    try:
        with closing(sqlite3.connect(temporary, uri=True)) as db:
            db.execute("PRAGMA foreign_keys = ON")
            db.execute("ATTACH DATABASE ? AS source", (SOURCE.as_uri() + "?mode=ro",))
            with db:
                normalize(db, "cards", "cardid", ("cardid INTEGER PRIMARY KEY",))
                normalize(
                    db,
                    "printings",
                    "collector_number",
                    (
                        "collector_number INTEGER PRIMARY KEY",
                        "cardid INTEGER NOT NULL REFERENCES cards(cardid)",
                        "printingid TEXT NOT NULL",
                    ),
                    ("UNIQUE (cardid, printingid)",),
                )
            if db.execute("PRAGMA main.integrity_check").fetchall() != [("ok",)]:
                raise ValueError("SQLite integrity check failed")
            if db.execute("PRAGMA main.foreign_key_check").fetchall():
                raise ValueError("SQLite foreign key check failed")
        temporary.chmod(0o644)
        temporary.replace(DESTINATION)
    finally:
        temporary.unlink(missing_ok=True)

    print(DESTINATION)


if __name__ == "__main__":
    main()
