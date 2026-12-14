import { ZONES } from "@l5r/shared/types/zone";
import type { TZoneType, TZoneState } from "@l5r/shared/types/zone";

export class Zone {
  public readonly id: string;
  public readonly type: TZoneType;
  protected readonly state: TZoneState;

  constructor(id: string, type: TZoneType, state: TZoneState) {
    this.id = id;
    this.type = type;
    this.state = { ...state, cardIds: [...state.cardIds] };
  }

  get inPlay(): boolean {
    return ZONES[this.type].inPlay;
  }

  get temporary(): boolean {
    return ZONES[this.type].temporary;
  }

  get ownerId(): string | null {
    return this.state.ownerId;
  }

  get count(): number {
    return this.state.cardIds.length;
  }

  get isEmpty(): boolean {
    return this.count === 0;
  }

  public getCardIds(): string[] {
    return [...this.state.cardIds];
  }

  public hasCard(cardId: string): boolean {
    return this.state.cardIds.includes(cardId);
  }

  public addCard(cardId: string) {
    if (this.hasCard(cardId))
      throw new Error(`Card ${cardId} already in ${this.type}`);
    this.state.cardIds.push(cardId);
  }

  public toSnapshot() {
    return {
      id: this.id,
      type: this.type,
      state: {
        ...this.state,
        cardIds: [...this.state.cardIds],
      },
    };
  }
}
