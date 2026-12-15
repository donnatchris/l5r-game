// import type { TFactionId } from "./faction.types";

export const CARD_TYPES = [
  "personality",
  "holding",
  "event",
  "region",
  "strategy",
  "follower",
  "item",
  "spell",
  "ring",
  "stronghold",
  "sensei",
  "wind",
] as const;

export type TCardType = (typeof CARD_TYPES)[number];

export const DECK_TYPES = [
  "dynasty",
  "fate",
  "starting-card",
] as const;

export type TDeckType = (typeof DECK_TYPES)[number];

export type TCardImageUrls = {
	low: string;
	high: string;
};

export type TCardDefinition = {
  readonly id: string;
  readonly name: string;
  readonly deckType: TDeckType;
  readonly type: TCardType;
  readonly images: Readonly<TCardImageUrls>;
};

export type TCardState = {
	readonly id: string;
	readonly cardDefinitionId: string;
	readonly ownerId: string;
	controllerId: string;
	bowed: boolean;
	faceUp: boolean;
	dishonored: boolean;
	attachedToCardId: string;
}
