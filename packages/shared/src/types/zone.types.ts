export const ZONES = {
  "dynasty-deck":    { inPlay: false, temporary: false },
  "fate-deck":       { inPlay: false, temporary: false },
  "dynasty-discard": { inPlay: false, temporary: false },
  "fate-discard":    { inPlay: false, temporary: false },
  "hand":           { inPlay: false, temporary: false },
  "province":       { inPlay: false, temporary: false },
  "home":           { inPlay: true,  temporary: false },
  "outside-game":   { inPlay: false, temporary: false },
  "battlefield":    { inPlay: true,  temporary: true },
  "focusing":       { inPlay: false, temporary: true },
  "entering-play":  { inPlay: false, temporary: true },
  "resolution":     { inPlay: false, temporary: true },
  "under-card":     { inPlay: false, temporary: false },
} as const;

export type TZoneType = keyof typeof ZONES;
export type TDeckZoneType = Extract<
  TZoneType,
  "dynasty-deck" | "fate-deck"
>;

export type TZoneState = {
  readonly id: string;
  readonly ownerId: string;
  cardIds: string[];
};
