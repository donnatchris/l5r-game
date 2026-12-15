import type { TCardDefinition } from "./card.types";

export type TDeckListEntry = {
  readonly quantity: number;
  readonly cardName: string;
  readonly edition: string;
};

export type TParsedDeckList = {
  readonly format: string;
  readonly entries: TDeckListEntry[];
};

export type TResolvedDeckListEntry = {
  readonly quantity: number;
  readonly card: TCardDefinition;
};

export type TDeckListValidation = {
  readonly valid: boolean;
  readonly errors: string[];
};
