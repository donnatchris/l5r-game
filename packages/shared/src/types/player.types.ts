import type { TFactionId } from "./faction.types";
import { TDeckType } from "./card.types";
import { TDeckZoneType, TZoneState } from "./zone.types";

export type TPlayerState = {
  readonly userId: string;
  clanAlignment: TFactionId | null;
  familyHonor: number;
  maximumHandSize: number | null;
  goldPool: number;
  ignoreHonorRequirements: boolean;
  turnsPlayed: number;
  eliminated: boolean;
};


export type TPlayerZones = {
  readonly dynastyDeck: TDeckZoneType;
  readonly fateDeck: TDeckZoneType;
  readonly dynastyDiscard: TZoneState
  readonly fateDiscard: TZoneState;
  readonly hand: TZoneState;
  readonly home: TZoneState;
  readonly outsideGame: TZoneState;
  readonly provinces: 
};