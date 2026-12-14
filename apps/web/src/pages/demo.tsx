import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Accessibility } from "@dnd-kit/dom";
import {
  DragDropProvider,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useDraggable,
  useDroppable,
  type DragEndEvent,
} from "@dnd-kit/react";
import { CircleDashed } from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { HonorCounter } from "@/components/game/honor-counter";
import {
  canMove,
  createBoard,
  findCardSource,
  getSourceCard,
  isPlacementZone,
  isProvince,
  moveCard,
  provinceIds,
  revealCard,
  zoneIds,
  zoneLabels,
  type Board,
  type BoardSide,
  type CardInPlay,
  type CardPosition,
  type CardSource,
  type PlacementZoneId,
  type ProvinceRowZoneId,
  type PlayingCard,
  type ZoneId,
} from "@/components/game/demo-board-state";
import "./demo.css";

const sensors = [
  PointerSensor,
  KeyboardSensor.configure({
    keyboardCodes: {
      ...KeyboardSensor.defaults.keyboardCodes,
      start: ["Space"],
    },
    offset: 24,
  }),
];

const accessibility = Accessibility.configure({
  announcements: {},
  screenReaderInstructions: {
    draggable:
      "To drag with the keyboard, press Space, use the arrow keys to move, then press Space to drop or Escape to cancel.",
  },
});

type Slide = { id: string; x: number; y: number };
type Boards = Record<BoardSide, Board>;
type OwnedSource = CardSource & { side: BoardSide };
const sides = ["opponent", "player"] as const;

function zoneKey(zone: ZoneId, side?: BoardSide) {
  return side === "opponent" ? `opponent-${zone}` : zone;
}

function zoneLabel(zone: ZoneId, side?: BoardSide) {
  if (zone === "home")
    return side === "opponent" ? "Opponent’s home" : "Your home";
  return zoneLabels[zone];
}

function findOwnedSource(
  boards: Boards,
  cardId: string | number,
): OwnedSource | null {
  for (const side of sides) {
    const source = findCardSource(boards[side], cardId);
    if (source) return { ...source, side };
  }
  return null;
}

function CardFace({
  entry,
  reducedMotion,
}: {
  entry: CardInPlay;
  reducedMotion?: boolean;
}) {
  const { card, faceUp } = entry;
  const backType = card.type === "Fate" ? "Fate" : "Dynasty";
  const backImage = `${import.meta.env.BASE_URL}demo-cards/${backType.toLowerCase()}-back.webp`;

  return (
    <motion.span
      aria-hidden="true"
      className="jade-card-face"
      data-face-up={faceUp}
      data-reduced-motion={Boolean(reducedMotion)}
      initial={false}
      animate={{ rotateY: faceUp && !reducedMotion ? 180 : 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.32 }}
    >
      <span className="jade-card-back">
        <img src={backImage} alt="" draggable={false} />
      </span>
      <span className="jade-card-front">
        <img src={card.thumbnailUrl} alt="" draggable={false} />
        <span>{card.type}</span>
      </span>
    </motion.span>
  );
}

function showZoomDialog(dialog: HTMLDialogElement | null) {
  if (dialog && !dialog.open) dialog.showModal();
}

function CardZoom({
  card,
  onClose,
}: {
  card: PlayingCard;
  onClose: () => void;
}) {
  const title = `${card.type} card`;

  return (
    <dialog
      ref={showZoomDialog}
      className="jade-card-zoom"
      aria-labelledby="jade-card-zoom-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="jade-card-zoom-content">
        <header>
          <h2 id="jade-card-zoom-title">{title}</h2>
          <form method="dialog">
            <button type="submit">Close</button>
          </form>
        </header>
        <img src={card.zoomImageUrl} alt={`${title} illustration`} />
      </div>
    </dialog>
  );
}

type ZoneProps = {
  id: ProvinceRowZoneId;
  side: BoardSide;
  board: Board;
  active: CardSource | null;
  dragging: boolean;
  over: boolean;
  reducedMotion: boolean;
  slide: Slide | null;
  onChoose: (id: ProvinceRowZoneId, intent?: "move") => void;
};

function BoardZone({
  id,
  side,
  board,
  active,
  dragging,
  over,
  reducedMotion,
  slide,
  onChoose,
}: ZoneProps) {
  const cards = board[id];
  const top = cards.at(-1);
  const label = zoneLabels[id];
  const actionZone = side === "opponent" ? `opponent’s ${label}` : label;
  const isDeck = id === "dynasty-deck" || id === "fate-deck";
  const canDrag = Boolean(top && (isDeck || (isProvince(id) && top.faceUp)));
  const isSelected = Boolean(top && active?.id === top.id && !dragging);
  const compatible = Boolean(active && canMove(board, active, id));
  const zoneId = zoneKey(id, side);
  const { ref: dropRef } = useDroppable({
    id: zoneId,
    disabled: isDeck,
    data: { zone: id, side },
    accept: (source) => {
      const origin = findCardSource(board, source.data.cardId);
      return Boolean(origin && canMove(board, origin, id));
    },
  });
  const draggable = useDraggable({
    id: `card-in-${zoneId}`,
    data: { cardId: top?.id },
    disabled: !canDrag,
  });
  const incoming = slide && slide.id === top?.id ? slide : null;
  const canZoom = Boolean(top?.faceUp);
  const canClick = compatible || Boolean(top);
  const showMoveButton = canZoom && (canDrag || (compatible && !dragging));
  let actionLabel = actionZone;
  if (canZoom) actionLabel = `Zoom card in ${actionZone}`;
  else if (compatible) actionLabel = `Move selected card to ${actionZone}`;
  else if (top && canDrag)
    actionLabel = `${isSelected ? "Deselect" : "Select"} ${actionZone} card`;
  else if (top && !top.faceUp) actionLabel = `Reveal card in ${actionZone}`;

  return (
    <section
      id={`demo-${zoneId}`}
      className="jade-board-zone"
      aria-label={label}
      tabIndex={-1}
      data-compatible={compatible}
      data-over={over}
      data-drag-source={dragging && active?.zone === id}
      data-selected={isSelected}
      data-stacked={cards.length > 1}
    >
      <div className="jade-board-slot" ref={isDeck ? undefined : dropRef}>
        {top ? (
          <motion.div
            key={top.id}
            className="jade-board-card"
            layoutId={!reducedMotion && !incoming ? top.id : undefined}
            initial={
              incoming && !reducedMotion
                ? { x: incoming.x, y: incoming.y }
                : false
            }
            animate={{ x: 0, y: 0 }}
            transition={{
              type: "tween",
              duration: reducedMotion ? 0 : 0.22,
              ease: "easeOut",
            }}
          >
            <CardFace entry={top} reducedMotion={reducedMotion} />
          </motion.div>
        ) : (
          <CircleDashed
            className="jade-board-empty"
            size={26}
            aria-hidden="true"
          />
        )}

        {canClick && (
          <button
            ref={canDrag ? draggable.ref : undefined}
            type="button"
            className="jade-board-action"
            data-draggable={canDrag}
            aria-label={actionLabel}
            aria-haspopup={canZoom ? "dialog" : undefined}
            aria-pressed={canDrag && !canZoom ? isSelected : undefined}
            onClick={() => onChoose(id)}
          />
        )}
      </div>
      <h3>{label}</h3>
      {!isProvince(id) && (
        <p>
          {cards.length} {cards.length === 1 ? "card" : "cards"}
        </p>
      )}
      {showMoveButton && (
        <button
          type="button"
          className="jade-board-move"
          aria-label={
            compatible
              ? `Move selected card to ${actionZone}`
              : `${isSelected ? "Deselect" : "Select"} ${actionZone} card to move`
          }
          disabled={dragging}
          onClick={() => onChoose(id, "move")}
        >
          {compatible
            ? "Move here"
            : isSelected
              ? "Deselect"
              : "Select to move"}
        </button>
      )}
    </section>
  );
}

const provinceGroups = [
  { label: "Dynasty piles", zones: ["dynasty-discard", "dynasty-deck"] },
  { label: "Provinces", zones: provinceIds },
  { label: "Fate piles", zones: ["fate-deck", "fate-discard"] },
] as const;

function BoardProvinces({
  side,
  renderZone,
}: {
  side: BoardSide;
  renderZone: (id: ProvinceRowZoneId) => ReactNode;
}) {
  const isOpponent = side === "opponent";
  const groups = isOpponent ? provinceGroups.toReversed() : provinceGroups;
  const headingId = `demo-${side}-provinces`;

  return (
    <section
      className="jade-province-row"
      data-side={side}
      aria-labelledby={headingId}
    >
      <h2 id={headingId}>
        {isOpponent ? "Opponent’s provinces" : "Your provinces"}
      </h2>
      <div className="jade-board">
        {groups.map(({ label, zones }) => (
          <div
            key={label}
            className={
              label === "Provinces" ? "jade-board-provinces" : "jade-board-pair"
            }
            aria-label={label}
            role="group"
          >
            {(isOpponent ? zones.toReversed() : zones).map(renderZone)}
          </div>
        ))}
      </div>
    </section>
  );
}

function positionInArea(point: CardPosition, rect: DOMRect): CardPosition {
  return {
    x: Math.min(1, Math.max(0, (point.x - rect.left) / rect.width)),
    y: Math.min(1, Math.max(0, (point.y - rect.top) / rect.height)),
  };
}

type FreePlayCardProps = {
  entry: CardInPlay;
  location: OwnedSource;
  areaName: string;
  number: number;
  selected: boolean;
  dragged: boolean;
  reducedMotion: boolean;
  onZoom: (card: PlayingCard) => void;
  onSelect: (source: OwnedSource) => void;
};

function FreePlayCard({
  entry,
  location,
  areaName,
  number,
  selected,
  dragged,
  reducedMotion,
  onZoom,
  onSelect,
}: FreePlayCardProps) {
  const { ref } = useDraggable({ id: entry.id, data: { cardId: entry.id } });
  const { x, y } = entry.position ?? { x: 0.5, y: 0.5 };
  const label = `${entry.card.type} card ${number} in ${areaName}`;

  return (
    <motion.div
      id={`demo-play-${entry.id}`}
      className="jade-free-card"
      data-selected={selected}
      data-dragged={dragged}
      layoutId={reducedMotion ? undefined : entry.id}
      style={{
        left: `clamp(0px, calc(${x * 100}% - var(--free-card-width) / 2), calc(100% - var(--free-card-width)))`,
        top: `clamp(0px, calc(${y * 100}% - var(--free-card-height) / 2), calc(100% - var(--free-card-height)))`,
      }}
    >
      <CardFace entry={entry} reducedMotion={reducedMotion} />
      <button
        ref={ref}
        type="button"
        className="jade-board-action"
        data-draggable="true"
        aria-label={`Zoom ${label}`}
        aria-haspopup="dialog"
        onClick={() => onZoom(entry.card)}
      />
      <button
        type="button"
        className="jade-free-card-move"
        aria-label={`Select ${label} to move`}
        aria-pressed={selected}
        onClick={() => onSelect(location)}
      >
        Move
      </button>
    </motion.div>
  );
}

type PlacementAreaProps = {
  zone: PlacementZoneId;
  side?: BoardSide;
  boards: Boards;
  active: OwnedSource | null;
  dragging: boolean;
  over: boolean;
  reducedMotion: boolean;
  onPlace: (position?: CardPosition) => void;
  onZoom: (card: PlayingCard) => void;
  onSelect: (source: OwnedSource) => void;
};

function PlacementArea({
  zone,
  side,
  boards,
  active,
  dragging,
  over,
  reducedMotion,
  onPlace,
  onZoom,
  onSelect,
}: PlacementAreaProps) {
  const heading = zoneLabel(zone, side);
  const areaName = zone === "home" ? heading : "the free placement area";
  const { ref } = useDroppable({
    id: zoneKey(zone, side),
    data: { zone, side },
    accept: (source) => {
      const origin = findOwnedSource(boards, source.data.cardId);
      return Boolean(
        origin &&
        (!side || side === origin.side) &&
        canMove(boards[origin.side], origin, zone),
      );
    },
  });
  const compatible = Boolean(
    active &&
    (!side || active.side === side) &&
    canMove(boards[active.side], active, zone),
  );
  const entries = (side ? [side] : sides).flatMap((owner) =>
    boards[owner][zone].map((entry) => ({ entry, owner })),
  );

  return (
    <section
      ref={ref}
      className={
        zone === "home" ? "jade-free-play jade-home-area" : "jade-free-play"
      }
      aria-label={heading}
      data-side={side}
      data-compatible={compatible}
      data-over={over}
    >
      {zone === "home" && <h2>{heading}</h2>}
      {compatible && !dragging && (
        <button
          type="button"
          className="jade-board-action"
          aria-label={`Move selected card to ${areaName}`}
          onClick={(event) => {
            const point = { x: event.clientX, y: event.clientY };
            onPlace(
              event.detail > 0
                ? positionInArea(
                    point,
                    event.currentTarget.getBoundingClientRect(),
                  )
                : undefined,
            );
          }}
        />
      )}
      {entries.map(({ entry, owner }, index) => (
        <FreePlayCard
          key={entry.id}
          entry={entry}
          location={{ side: owner, zone, id: entry.id }}
          areaName={areaName}
          number={index + 1}
          selected={active?.id === entry.id && !dragging}
          dragged={active?.id === entry.id && dragging}
          reducedMotion={reducedMotion}
          onZoom={onZoom}
          onSelect={onSelect}
        />
      ))}
    </section>
  );
}

export default function DemoPage() {
  const [boards, setBoards] = useState<Boards>(() => ({
    player: createBoard("player"),
    opponent: createBoard("opponent"),
  }));
  const [selection, setSelection] = useState<OwnedSource | null>(null);
  const [drag, setDrag] = useState<OwnedSource | null>(null);
  const [over, setOver] = useState<string | number>();
  const [message, setMessage] = useState("");
  const [slide, setSlide] = useState<Slide | null>(null);
  const [zoomCard, setZoomCard] = useState<PlayingCard | null>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const focusTarget = useRef<string | null>(null);
  const overlayCard = useRef<HTMLDivElement>(null);
  const active = drag ?? selection;
  const draggedCard = drag ? getSourceCard(boards[drag.side], drag) : undefined;

  useLayoutEffect(() => {
    const id = focusTarget.current;
    if (!id) return;
    focusTarget.current = null;
    const zone = document.getElementById(id);
    (zone?.querySelector("button") ?? zone)?.focus({ preventScroll: true });
  }, [boards]);

  function commitMove(
    source: OwnedSource,
    destination: ZoneId,
    transition?: { slide?: Slide; position?: CardPosition },
  ) {
    const board = boards[source.side];
    const next = moveCard(board, source, destination, transition?.position);
    if (next === board) return;
    focusTarget.current = isPlacementZone(destination)
      ? `demo-play-${source.id}`
      : `demo-${zoneKey(destination, source.side)}`;
    setSlide(transition?.slide ?? null);
    setBoards({ ...boards, [source.side]: next });
    setSelection(null);
    setMessage(`Card moved to ${zoneLabel(destination, source.side)}.`);
  }

  function selectCard(source: OwnedSource) {
    if (drag) return;
    const nextSelection = selection?.id === source.id ? null : source;
    setSelection(nextSelection);
    setMessage(
      nextSelection
        ? `${zoneLabel(source.zone, source.side)} card selected. Choose a highlighted destination.`
        : "Selection cleared.",
    );
  }

  function openZoom(card: PlayingCard) {
    if (!drag) setZoomCard(card);
  }

  function chooseZone(side: BoardSide, id: ProvinceRowZoneId, intent?: "move") {
    if (drag) return;
    const board = boards[side];
    const top = board[id].at(-1);
    if (top?.faceUp && intent !== "move") {
      openZoom(top.card);
      return;
    }

    if (selection?.side === side && canMove(board, selection, id)) {
      commitMove(selection, id);
      return;
    }

    if (!top) return;
    const source = { zone: id, id: top.id, side };
    const revealed = revealCard(board, source);
    if (revealed !== board) {
      focusTarget.current = `demo-${zoneKey(id, side)}`;
      setSlide(null);
      setSelection(null);
      setBoards({ ...boards, [side]: revealed });
      setMessage(`Dynasty card revealed in ${zoneLabels[id]}.`);
      return;
    }

    selectCard(source);
  }

  function endDrag(event: DragEndEvent) {
    const { source, target } = event.operation;
    const origin = source && findOwnedSource(boards, source.data.cardId);
    const destination = zoneIds.find((id) => id === target?.data.zone);
    const targetRect = target?.element?.getBoundingClientRect();
    const pointer =
      event.nativeEvent instanceof PointerEvent ? event.nativeEvent : null;
    const outsideTarget =
      pointer &&
      targetRect &&
      (pointer.clientX < targetRect.left ||
        pointer.clientX > targetRect.right ||
        pointer.clientY < targetRect.top ||
        pointer.clientY > targetRect.bottom);
    setDrag(null);
    setOver(undefined);
    if (
      event.canceled ||
      !origin ||
      !destination ||
      outsideTarget ||
      (target?.data.side && target.data.side !== origin.side) ||
      !canMove(boards[origin.side], origin, destination)
    ) {
      setMessage("Move cancelled.");
      return;
    }

    if (isPlacementZone(destination) && targetRect) {
      const point = pointer
        ? { x: pointer.clientX, y: pointer.clientY }
        : event.operation.position.current;
      commitMove(origin, destination, {
        position: positionInArea(point, targetRect),
      });
      return;
    }

    const from = overlayCard.current?.getBoundingClientRect();
    const offset =
      from && targetRect
        ? {
            id: origin.id,
            x: from.left - targetRect.left,
            y: from.top - targetRect.top,
          }
        : undefined;
    commitMove(origin, destination, { slide: offset });
  }

  const renderZone = (side: BoardSide, id: ProvinceRowZoneId) => (
    <BoardZone
      key={id}
      id={id}
      side={side}
      board={boards[side]}
      active={active?.side === side ? active : null}
      dragging={Boolean(drag)}
      over={over === zoneKey(id, side)}
      reducedMotion={reducedMotion}
      slide={slide}
      onChoose={(zone, intent) => chooseZone(side, zone, intent)}
    />
  );

  const renderPlacement = (zone: PlacementZoneId, side?: BoardSide) => (
    <PlacementArea
      zone={zone}
      side={side}
      boards={boards}
      active={active}
      dragging={Boolean(drag)}
      over={over === zoneKey(zone, side)}
      reducedMotion={reducedMotion}
      onPlace={(position) => {
        if (selection && !drag && (!side || side === selection.side)) {
          commitMove(selection, zone, { position });
        }
      }}
      onZoom={openZoom}
      onSelect={selectCard}
    />
  );

  return (
    <section
      className="jade-demo-page"
      aria-label="Game board"
      onKeyDown={(event) => {
        if (event.key === "Escape" && selection && !drag && !zoomCard) {
          setSelection(null);
          setMessage("Selection cleared.");
        }
      }}
    >
      <div className="jade-demo-table">
        <DragDropProvider
          sensors={sensors}
          plugins={(defaults) =>
            defaults.map((plugin) =>
              plugin === Accessibility ? accessibility : plugin,
            )
          }
          onDragStart={({ operation }) => {
            const source = operation.source
              ? findOwnedSource(boards, operation.source.data.cardId)
              : null;
            setSelection(null);
            setDrag(source);
            if (source)
              setMessage(
                `Picked up card from ${zoneLabel(source.zone, source.side)}.`,
              );
          }}
          onDragOver={({ operation }) => {
            const target = operation.target;
            const zone = zoneIds.find((id) => id === target?.data.zone);
            setOver(target?.id);
            if (zone) setMessage(`Over ${zoneLabel(zone, target?.data.side)}.`);
          }}
          onDragEnd={endDrag}
        >
          <LayoutGroup id="demo-board">
            <div className="jade-board-layout">
              <BoardProvinces
                side="opponent"
                renderZone={(id) => renderZone("opponent", id)}
              />
              {renderPlacement("home", "opponent")}
              <div
                className="jade-board-honor"
                data-side="opponent"
                role="group"
                aria-label="Opponent’s honor"
              >
                <HonorCounter startingHonor={2} clan="scorpion" readOnly />
              </div>
              {renderPlacement("play-area")}
              {renderPlacement("home", "player")}
              <div
                className="jade-board-honor"
                data-side="player"
                role="group"
                aria-label="Your honor"
              >
                <HonorCounter startingHonor={5} clan="crane" />
              </div>
              <BoardProvinces
                side="player"
                renderZone={(id) => renderZone("player", id)}
              />
            </div>
          </LayoutGroup>
          <DragOverlay dropAnimation={null}>
            {draggedCard && (
              <div
                ref={overlayCard}
                className="jade-drag-card"
                aria-hidden="true"
              >
                <CardFace entry={draggedCard} reducedMotion={reducedMotion} />
              </div>
            )}
          </DragOverlay>
        </DragDropProvider>
        <p className="sr-only" role="status">
          {message}
        </p>
      </div>
      {zoomCard && (
        <CardZoom card={zoomCard} onClose={() => setZoomCard(null)} />
      )}
    </section>
  );
}
