#!/usr/bin/env python3
"""Import the public Oracle of the Void Three Dynasties catalog into SQLite."""

import json
import re
import sqlite3
import time
from contextlib import closing
from pathlib import Path
from tempfile import NamedTemporaryFile
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import urlopen


SET_NAME = "Three Dynasties"
SET_URL = "https://oracleofthevoid.com/browse/l5r/set/three-dynasties"
FETCH_URL = "https://api.oracleofthevoid.com/oracle-fetch"
DATABASE = Path(__file__).resolve().parents[1] / "three-dynasties.sqlite"
BATCH_SIZE = 50

SCHEMA = """
CREATE TABLE cards (
    cardid INTEGER PRIMARY KEY,
    data TEXT NOT NULL CHECK (json_type(data) = 'object')
) STRICT;

CREATE TABLE printings (
    collector_number INTEGER PRIMARY KEY,
    cardid INTEGER NOT NULL REFERENCES cards(cardid),
    printingid TEXT NOT NULL,
    data TEXT NOT NULL CHECK (json_type(data) = 'object'),
    UNIQUE (cardid, printingid)
) STRICT;
"""


def download(url):
    for attempt in range(3):
        try:
            with urlopen(url, timeout=30) as response:
                return response.read()
        except HTTPError as error:
            if error.code not in (429, 500, 502, 503, 504) or attempt == 2:
                raise
        except (URLError, TimeoutError):
            if attempt == 2:
                raise
        time.sleep(2**attempt)


def edition_rows():
    html = download(SET_URL).decode("utf-8")
    count = re.search(r"set list:\s*([\d,]+) cards\.", html)
    rows = [
        (int(number), int(cardid))
        for number, cardid in re.findall(
            r'<tr>\s*<td>(\d+)</td>\s*<td><a href="/browse/l5r/card/(\d+)/', html
        )
    ]
    if not rows or not count or len(rows) != int(count[1].replace(",", "")):
        raise ValueError(f"Could not read the full Three Dynasties list ({len(rows)} rows)")
    if len({number for number, _ in rows}) != len(rows):
        raise ValueError("Duplicate collector numbers in the Oracle set list")
    return rows


def fetch_cards(cardids):
    cards = {}
    for offset in range(0, len(cardids), BATCH_SIZE):
        batch = cardids[offset : offset + BATCH_SIZE]
        params = urlencode({"table": "l5r", "cardid": ",".join(map(str, batch))})
        response = json.loads(download(f"{FETCH_URL}?{params}"))
        if isinstance(response, dict):
            response = [response]
        received = {card["cardid"]: card for card in response}
        if set(received) != set(batch) or len(response) != len(batch):
            raise ValueError(f"Unexpected Oracle response for card IDs {batch}")
        cards.update(received)
    return cards


def edition_printings(rows, cards):
    printings = []
    for number, cardid in rows:
        matches = [
            printing
            for printing in cards[cardid]["printing"]
            if SET_NAME in printing["set"]
            and any(value.isdecimal() and int(value) == number for value in printing["number"])
        ]
        if len(matches) != 1:
            raise ValueError(f"Expected one Three Dynasties printing for card {cardid}, number {number}")
        printing = matches[0]
        printings.append((number, cardid, printing["printingid"], encode(printing)))
    return printings


def encode(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))


def main():
    rows = edition_rows()
    cards = fetch_cards(sorted({cardid for _, cardid in rows}))
    printings = edition_printings(rows, cards)

    # Publish only once the entire catalog has been validated and written.
    with NamedTemporaryFile(dir=DATABASE.parent, suffix=".tmp", delete=False) as file:
        temporary = Path(file.name)
    try:
        with closing(sqlite3.connect(temporary)) as db:
            db.execute("PRAGMA foreign_keys = ON")
            db.executescript(SCHEMA)
            with db:
                db.executemany(
                    "INSERT INTO cards VALUES (?, ?)",
                    ((cardid, encode(card)) for cardid, card in cards.items()),
                )
                db.executemany("INSERT INTO printings VALUES (?, ?, ?, ?)", printings)
            if db.execute("PRAGMA integrity_check").fetchall() != [("ok",)]:
                raise ValueError("SQLite integrity check failed")
        temporary.chmod(0o644)
        temporary.replace(DATABASE)
    finally:
        temporary.unlink(missing_ok=True)

    print(f"{len(cards)} cards and {len(printings)} printings written to {DATABASE}")


if __name__ == "__main__":
    main()
