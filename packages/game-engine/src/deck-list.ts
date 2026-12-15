
import type { TCardDefinition } from "@l5r/shared/types/card";
import type {
  TDeckListEntry,
  TResolvedDeckListEntry,
  TDeckListValidation,
  TParsedDeckList,
} from "@l5r/shared/types/deck-list";
import type { ICardCatalog } from "./card-catalog.interface";

export class DeckList {
  public readonly format: string;
  private readonly entries: TResolvedDeckListEntry[];

  constructor(
    format: string,
    entries: TResolvedDeckListEntry[],
  ) {
    this.format = format;
    this.entries = entries.map(entry => ({ ...entry }));
  }

  // IMPORT

  public static async fromText(
    text: string,
    catalog: ICardCatalog,
  ): Promise<DeckList> {
    const { format, entries } = DeckList.parse(text);

    const resolvedEntries = await Promise.all(
      entries.map(async entry => {
        const card = await catalog.findCard(
          entry.cardName,
          entry.edition,
        );

        if (!card) {
          throw new Error(
            `Card not found: ${entry.cardName} (${entry.edition})`,
          );
        }

        return {
          card,
          quantity: entry.quantity,
        };
      }),
    );

    return new DeckList(format, resolvedEntries);
  }

  // PARSING

  public static parse(text: string): TParsedDeckList {
    const lines = text
      .split(/\r?\n/)
      .map(line => line.trim())
      .filter(line => line.length > 0);

    const header = lines.shift();

    if (!header) {
      throw new Error("Empty deck list");
    }

    const match = header.match(/^Legality:\s*(.+)$/);

    if (!match) {
      throw new Error("Missing or invalid deck format");
    }

    const format = match[1]!.trim();

    if (!format) {
      throw new Error("Empty deck format");
    }

    return {
      format,
      entries: lines.map(line => DeckList.parseLine(line)),
    };
  }

  private static parseLine(line: string): TDeckListEntry {
    const match = line.match(/^(\d+)\s+(.+)\s+\(([^()]+)\)$/);

    if (!match) {
      throw new Error(`Invalid deck list entry: ${line}`);
    }

    const quantity = Number(match[1]);
    const cardName = match[2]!.trim();
    const edition = match[3]!.trim();

    if (!Number.isSafeInteger(quantity) || quantity <= 0) {
      throw new Error(`Invalid card quantity: ${line}`);
    }

    if (!cardName || !edition) {
      throw new Error(`Invalid deck list entry: ${line}`);
    }

    return {
      quantity,
      cardName,
      edition,
    };
  }

  // STARTING CARDS

  get stronghold(): TCardDefinition | undefined {
    return this.entries.find(
      entry => entry.card.type === "stronghold",
    )?.card;
  }

  get sensei(): TCardDefinition | undefined {
    return this.entries.find(
      entry => entry.card.type === "sensei",
    )?.card;
  }

  get wind(): TCardDefinition | undefined {
    return this.entries.find(
      entry => entry.card.type === "wind",
    )?.card;
  }

  // DECK ENTRIES

  get dynastyEntries(): TResolvedDeckListEntry[] {
    return this.entries.filter(
      entry => entry.card.deckType === "dynasty",
    );
  }

  get fateEntries(): TResolvedDeckListEntry[] {
    return this.entries.filter(
      entry => entry.card.deckType === "fate",
    );
  }

  // CARD COUNTS

  get dynastyCount(): number {
    return this.countEntries(this.dynastyEntries);
  }

  get fateCount(): number {
    return this.countEntries(this.fateEntries);
  }

  get cardCount(): number {
    return this.countEntries(this.entries);
  }

  private countEntries(
    entries: TResolvedDeckListEntry[],
  ): number {
    return entries.reduce(
      (total, entry) => total + entry.quantity,
      0,
    );
  }

  // CARD DEFINITIONS

  public getEntries(): TResolvedDeckListEntry[] {
    return this.entries.map(entry => ({ ...entry }));
  }

  public getDynastyCards(): TCardDefinition[] {
    return this.expandEntries(this.dynastyEntries);
  }

  public getFateCards(): TCardDefinition[] {
    return this.expandEntries(this.fateEntries);
  }

  private expandEntries(
    entries: TResolvedDeckListEntry[],
  ): TCardDefinition[] {
    return entries.flatMap(entry =>
      Array.from(
        { length: entry.quantity },
        () => entry.card,
      ),
    );
  }

  public getCardQuantity(cardId: string): number {
    return this.countEntries(
      this.entries.filter(
        entry => entry.card.id === cardId,
      ),
    );
  }

  // VALIDATION

  public validate(): TDeckListValidation {
    const errors: string[] = [];

    const strongholdCount = this.countEntries(
      this.entries.filter(
        entry => entry.card.type === "stronghold",
      ),
    );

    const senseiCount = this.countEntries(
      this.entries.filter(
        entry => entry.card.type === "sensei",
      ),
    );

    const windCount = this.countEntries(
      this.entries.filter(
        entry => entry.card.type === "wind",
      ),
    );

    if (strongholdCount !== 1) {
      errors.push("Deck must contain exactly one Stronghold");
    }

    if (senseiCount > 1) {
      errors.push("Deck cannot contain more than one Sensei");
    }

    if (windCount > 1) {
      errors.push("Deck cannot contain more than one Wind");
    }

    if (this.dynastyCount < 40) {
      errors.push("Dynasty deck must contain at least 40 cards");
    }

    if (this.fateCount < 40) {
      errors.push("Fate deck must contain at least 40 cards");
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}
