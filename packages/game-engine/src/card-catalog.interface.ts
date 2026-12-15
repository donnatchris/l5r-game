import type {
  TCardDefinition,
} from "@l5r/shared/types/card";

export interface ICardCatalog {
  findCard(
    name: string,
    edition: string,
  ): Promise<TCardDefinition | null>;
}
