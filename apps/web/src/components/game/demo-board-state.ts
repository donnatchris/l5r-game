export type PlayingCard = {
  thumbnailUrl: string;
  zoomImageUrl: string;
  type: "startingCard" | "Fate" | "Dynasty";
};

export type CardDeck = {
  cards: PlayingCard[];
};

export const provinceIds = [
  "province-1",
  "province-2",
  "province-3",
  "province-4",
] as const;

export const zoneLabels = {
  "dynasty-discard": "Dynasty discard",
  "dynasty-deck": "Dynasty deck",
  "province-1": "Province 1",
  "province-2": "Province 2",
  "province-3": "Province 3",
  "province-4": "Province 4",
  "fate-deck": "Fate deck",
  "fate-discard": "Fate discard",
  home: "Home",
  "play-area": "Free placement area",
} as const;

export type ZoneId = keyof typeof zoneLabels;
export type PlacementZoneId = "home" | "play-area";
export type ProvinceRowZoneId = Exclude<ZoneId, PlacementZoneId>;
export type BoardSide = "player" | "opponent";
export type CardPosition = { x: number; y: number };
export type CardInPlay = {
  id: string;
  card: PlayingCard;
  faceUp: boolean;
  position?: CardPosition;
};
export type Board = Record<ZoneId, CardInPlay[]>;
export type CardSource = { zone: ZoneId; id: string };
export const zoneIds = Object.keys(zoneLabels) as ZoneId[];

export function createBoard(side: BoardSide): Board {
  const makeDeck = (type: "Dynasty" | "Fate", count: number): CardDeck => {
    const imagePath = `${import.meta.env.BASE_URL}demo-cards/${type.toLowerCase()}`;
    return {
      cards: Array.from({ length: count }, () => ({
        thumbnailUrl: `${imagePath}.webp`,
        zoomImageUrl: `${imagePath}-zoom.webp`,
        type,
      })),
    };
  };

  const toStack = (deck: CardDeck): CardInPlay[] =>
    deck.cards.map((card, index) => ({
      id: `${side}-${card.type}-${index + 1}`,
      card,
      faceUp: false,
    }));

  return {
    "dynasty-discard": [],
    "dynasty-deck": toStack(makeDeck("Dynasty", 6)),
    "province-1": [],
    "province-2": [],
    "province-3": [],
    "province-4": [],
    "fate-deck": toStack(makeDeck("Fate", 4)),
    "fate-discard": [],
    home: [],
    "play-area": [],
  };
}

export function isProvince(zone: ZoneId) {
  return provinceIds.some((province) => province === zone);
}

export function isPlacementZone(zone: ZoneId): zone is PlacementZoneId {
  return zone === "home" || zone === "play-area";
}

export function findCardSource(
  board: Board,
  id: string | number,
): CardSource | null {
  if (typeof id !== "string") return null;
  const zone = zoneIds.find((zone) => getSourceCard(board, { zone, id }));
  return zone ? { zone, id } : null;
}

export function getSourceCard(board: Board, source: CardSource) {
  const cards = board[source.zone];
  if (isPlacementZone(source.zone))
    return cards.find((card) => card.id === source.id);
  const top = cards.at(-1);
  return top?.id === source.id ? top : undefined;
}

export function canMove(board: Board, source: CardSource, destination: ZoneId) {
  const entry = getSourceCard(board, source);
  if (!entry) return false;

  if (source.zone === "dynasty-deck") {
    return (
      entry.card.type === "Dynasty" &&
      isProvince(destination) &&
      board[destination].length === 0
    );
  }

  if (source.zone === "fate-deck") {
    return (
      entry.card.type === "Fate" &&
      (destination === "fate-discard" || isPlacementZone(destination))
    );
  }

  if (
    !entry.faceUp ||
    !(isProvince(source.zone) || isPlacementZone(source.zone))
  )
    return false;
  if (entry.card.type === "Dynasty")
    return destination === "dynasty-discard" || isPlacementZone(destination);
  return (
    entry.card.type === "Fate" &&
    (destination === "fate-discard" || isPlacementZone(destination))
  );
}

export function moveCard(
  board: Board,
  source: CardSource,
  destination: ZoneId,
  position?: CardPosition,
): Board {
  const entry = getSourceCard(board, source);
  if (!entry || !canMove(board, source, destination)) return board;

  const remaining = board[source.zone].filter((card) => card.id !== source.id);
  const destinationCards =
    source.zone === destination ? remaining : board[destination];
  const moved: CardInPlay = {
    id: entry.id,
    card: entry.card,
    faceUp: !isProvince(destination),
  };
  if (isPlacementZone(destination)) {
    const count = destinationCards.length;
    moved.position = position ?? {
      x: 0.1 + (count % 5) * 0.2,
      y: count < 5 ? 0.32 : 0.68,
    };
  }

  return {
    ...board,
    [source.zone]: remaining,
    [destination]: [...destinationCards, moved],
  };
}

export function revealCard(board: Board, source: CardSource): Board {
  const top = board[source.zone].at(-1);
  if (!isProvince(source.zone) || !top || top.id !== source.id || top.faceUp)
    return board;

  return { ...board, [source.zone]: [{ ...top, faceUp: true }] };
}
