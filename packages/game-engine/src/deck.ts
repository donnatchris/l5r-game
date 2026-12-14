import { Zone } from "./zone.ts";

import type { TDeckZoneType, TZoneState } from "@l5r/shared/types/zone";

export class Deck extends Zone {
  constructor(id: string, type: TDeckZoneType, state: TZoneState) {
    super(id, type, state);
  }

  public draw(): string | undefined {
    return this.state.cardIds.pop();
  }

  public peekTop(count: number = 1): string[] {
    if (!Number.isInteger(count) || count < 0) {
      throw new Error("Invalid card count");
    }
    if (count === 0) return [];
    return this.state.cardIds.slice(-count).reverse();
  }

  public peekBottom(count: number = 1): string[] {
    if (!Number.isInteger(count) || count < 0) {
      throw new Error("Invalid card count");
    }
    return this.state.cardIds.slice(0, count);
  }

  public addToTop(cardId: string): void {
    this.addCard(cardId);
  }

  public addToBottom(cardId: string): void {
    if (this.hasCard(cardId)) {
      throw new Error(`Card ${cardId} already in deck ${this.id}`);
    }
    this.state.cardIds.unshift(cardId);
  }

  public shuffle(): void {
    const cards = this.state.cardIds;
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j]!, cards[i]!];
    }
  }
}
