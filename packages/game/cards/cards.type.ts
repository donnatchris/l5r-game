export const factions = [
	"Crab Clan",
	"Crane Clan",
	"Dragon Clan",
	"Lion Clan",
	"Phoenix Clan",
	"Scorpion Clan",
	"Unicorn Clan"
] as const;

export type TFaction = (typeof factions)[number];

export const cardTypes = [
	"Starting Card",
	"Stronghold",
	"Sensei",
	"Holding",
	"Personality",
	"Event",
	"Item",
	"Follower",
	"Spell",
	"Strategy",
	"Ring",
] as const;

export type TCardType = (typeof cardTypes)[number];

export const keywords = [
	"Air",
	"Earth",
	"Fire",
	"Water",
	"Void",
] as const;

export type TKeyword = (typeof keywords)[number];

export type TTextBox = {
	keywords: readonly TKeyword[];
	traits:  string[];
	flavorText: string[];
}

export type TStats = {
	force?: TStatValue;
	chi?: TStatValue;
	goldCost?: TStatValue;
	honorRequirement?: TStatValue;
	provinceStrength?: TStatValue;
	goldProduction?: TStatValue;
	startingFamilyHonor?: TStatValue;
}

export type TBaseCard = {
	id: string;
	imageUrl: string;
	title: string;
	subtitles?: string[];
	textBox: TTextBox;
	stats: TStats;
	types: readonly TCardType[];
	maxInDeck: 3;
	keywords: readonly TKeyword[];
	alignments?: TFaction[];
};

export type TVariableValue = '*';

export type TNoValue = '-';

export type TStatValue = number | TVariableValue | TNoValue;

/**************************************************************************************************
Starting Cards
**************************************************************************************************/

export type TStartingCard = TBaseCard & {
	types: readonly ["Starting Card"];
};

export type TStrongholdCard = Omit<TStartingCard, "types" | "maxInDeck"> & {
	types: [...TStartingCard["types"], "Stronghold"];
	maxInDeck: 1;
	provinceStrength: TStatValue;
	goldProduction: TStatValue;
	startingFamilyHonor: TStatValue;
};

export type TSenseiCard = Omit<TStartingCard, "types" | "maxInDeck"> & {
	types: [...TStartingCard["types"], "Sensei"];
	maxInDeck: 1;
	provinceStrengthModifier?: TStatValue;
	goldProductionModifier?: TStatValue;
	startingFamilyHonorModifier?: TStatValue;
};

/**************************************************************************************************
Dynasty Cards
**************************************************************************************************/

export type TDynastyCard = TBaseCard & {
	types: readonly ["Dynasty"];
}

export type THoldingCard = Omit<TDynastyCard, "types"> & {
	types: [TDynastyCard["types"], "Holding"];
	goldProduction: TStatValue;
}

export type TPersonalityCard = Omit<TDynastyCard, "types"> & {
	types: [TDynastyCard["types"], "Personality"];
	force: TStatValue;
	chi: TStatValue;
	honorRequirement: TStatValue;
	personalHonor: TStatValue;
}

export const eventDurations = [
	"Instant",
	"Round",
	"Game",
] as const;

export type TEventDuration = (typeof eventDurations)[number];

export type TEventCard = Omit<TDynastyCard, "types"> & {
	types: [TDynastyCard["types"], "Event"];
	duration: TEventDuration;
	durationValue?: number;
}

/**************************************************************************************************
Fate Cards
**************************************************************************************************/

export type TFateCard = TBaseCard & {
	types: readonly ["Fate"];
	focusValue: TStatValue;
}

export type TStrategyCard = Omit<TAttachmentCard, "types"> & {
	types: [TFateCard["types"], "Strategy"];
}

export type TRingCard = Omit<TFateCard, "types"> & {
	types: [TFateCard["types"], "Ring"];
	enteringPlayConditions: string[];
}

export type TAttachmentCard = Omit<TFateCard, "types"> & {
	types: [TFateCard["types"], "Attachment"];
	forceModifier?: TStatValue;
	chiModifier?: TStatValue;
}

export type TItemCard = Omit<TAttachmentCard, "types"> & {
	types: [TAttachmentCard["types"], "Item"];
}

export type TSpellCard = Omit<TAttachmentCard, "types"> & {
	types: [TAttachmentCard["types"], "Spell"];
}

export type TFollowerCard = Omit<TAttachmentCard, "types"> & {
	types: [TAttachmentCard["types"], "Follower"];
	force: TStatValue;
}