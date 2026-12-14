export type TFactionDefinition = {
	id: string;
	name: string;
	color: `#${string}`
}

export const FACTIONS = [
  // Great Clans
  { id: "crab", name: "Crab Clan", color: "#536878" },
  { id: "crane", name: "Crane Clan", color: "#87CEEB" },
  { id: "dragon", name: "Dragon Clan", color: "#228B22" },
  { id: "lion", name: "Lion Clan", color: "#C49A35" },
  { id: "phoenix", name: "Phoenix Clan", color: "#E87524" },
  { id: "scorpion", name: "Scorpion Clan", color: "#9B111E" },
  { id: "unicorn", name: "Unicorn Clan", color: "#7952A0" },
  { id: "mantis", name: "Mantis Clan", color: "#2E8B78" },
  { id: "spider", name: "Spider Clan", color: "#212121" },
  // Historical and other factions
  { id: "yoritomos-alliance", name: "Yoritomo's Alliance", color: "#2E8B78" },
  { id: "yogo-junzos-army", name: "Yogo Junzo's Army", color: "#4C0519" },
  { id: "brotherhood-of-shinsei", name: "Brotherhood of Shinsei", color: "#C9A66B" },
  { id: "fudo", name: "Fudo", color: "#9F1239" },
  { id: "pan-ku", name: "Pan'Ku", color: "#581C87" },
  { id: "imperial", name: "Imperial", color: "#166534" },
  { id: "minor-clan-alliance", name: "Minor Clan Alliance", color: "#78716C" },
  { id: "naga", name: "Naga", color: "#65A30D" },
  { id: "ninja", name: "Ninja", color: "#171717" },
  { id: "ratling", name: "Ratling", color: "#96734D" },
  { id: "shadowlands", name: "Shadowlands", color: "#450A0A" },
  { id: "spirit", name: "Spirit", color: "#94A3B8" },
  { id: "toturis-army", name: "Toturi's Army", color: "#8B7355" },
  { id: "unaligned", name: "Unaligned", color: "#808080" },
  // Minor Clans
  { id: "badger", name: "Badger Clan", color: "#B0B0B0" },
  { id: "bat", name: "Bat Clan", color: "#191919" },
  { id: "boar", name: "Boar Clan", color: "#173B57" },
  { id: "cat", name: "Cat Clan", color: "#6D28D9" },
  { id: "centipede", name: "Centipede Clan", color: "#D97706" },
  { id: "deer", name: "Deer Clan", color: "#404040" },
  { id: "dragonfly", name: "Dragonfly Clan", color: "#4682B4" },
  { id: "falcon", name: "Falcon Clan", color: "#254D32" },
  { id: "firefly", name: "Firefly Clan", color: "#A4B83E" },
  { id: "fox", name: "Fox Clan", color: "#A0522D" },
  { id: "hare", name: "Hare Clan", color: "#D32F2F" },
  { id: "kolat", name: "Kolat", color: "#334155" },
  { id: "monkey", name: "Monkey Clan", color: "#CD853F" },
  { id: "moth", name: "Moth Clan", color: "#A78BFA" },
  { id: "oriole", name: "Oriole Clan", color: "#F97316" },
  { id: "ox", name: "Ox Clan", color: "#274690" },
  { id: "snake", name: "Snake Clan", color: "#81748C" },
  { id: "sparrow", name: "Sparrow Clan", color: "#967969" },
  { id: "tanuki", name: "Tanuki Clan", color: "#795548" },
  { id: "tortoise", name: "Tortoise Clan", color: "#8FBC8F" },
  { id: "wasp", name: "Wasp Clan", color: "#D4AF37" },
] as const satisfies readonly TFactionDefinition[];

export type TFaction = (typeof FACTIONS)[number];
export type TFactionId = TFaction["id"];
export type TFactionName = TFaction["name"];
export type TFactionColor = TFaction["color"];
