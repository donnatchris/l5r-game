import type { TCardDefinition, TCardState } from "@l5r/shared/types/card";

export class Card {
  public readonly cardDefinition: TCardDefinition;
  private readonly state: TCardState;
  constructor(cardDefinition: TCardDefinition, state: TCardState) {
    this.cardDefinition = cardDefinition;
    this.state = { ...state };
  }

  get id(): string {
    return this.state.id;
  }

  public get ownerId(): string {
    return this.state.ownerId;
  }

  public get controllerId(): string {
    return this.state.controllerId;
  }

  get isBowed(): boolean {
    return this.state.bowed;
  }

  get isFaceUp(): boolean {
    return this.state.faceUp;
  }

  public bow(): void {
    this.state.bowed = true;
  }

  public straighten(): void {
    this.state.bowed = false;
  }

  public hide(): void {
    this.state.faceUp = false;
  }

  public reveal(): void {
    this.state.faceUp = true;
  }

  public changeController(controllerId: string) {
    this.state.controllerId = controllerId;
  }

  public resetController(): void {
    this.state.controllerId = this.ownerId;
  }

  public toSnapeshot(): TCardState {
    return { ...this.state };
  }
}
