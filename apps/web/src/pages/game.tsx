type ZoneTone = "default" | "deck" | "landmark";

type ZoneProps = {
  label: string;
  className?: string;
  tone?: ZoneTone;
};

const cardSlotClass =
  "aspect-63/88 h-auto w-[min(100%,11.1vh)] justify-self-center";

export default function GamePage() {
  return (
    <main className="h-dvh w-screen overflow-hidden bg-[#1a1714]">
      <div
        className="grid h-dvh w-screen box-border grid-rows-[5vh_minmax(0,1fr)_clamp(0.75rem,2.5vh,1.75rem)_minmax(0,1fr)_5vh] gap-[clamp(0.2rem,0.6vmin,0.55rem)] bg-[url('/background-image-1.png')] bg-cover bg-center p-[clamp(0.3rem,0.9vmin,0.75rem)] text-[#fff8ed]"
        aria-label="Legend of the Five Rings game board"
      >
        <Zone
          label="Opponent Hand"
          className="w-[min(36rem,48vw)] justify-self-center"
        />

        <PlayerDomain side="opponent" />

        <div aria-hidden="true" />

        <PlayerDomain side="player" />

        <Zone
          label="Your Hand"
          className="w-[min(36rem,48vw)] justify-self-center"
        />
      </div>
    </main>
  );
}

function PlayerDomain({ side }: { side: "player" | "opponent" }) {
  const isPlayer = side === "player";

  const home = (
    <section
      className="grid min-h-0 min-w-0 grid-cols-[minmax(0,0.55fr)_minmax(0,0.55fr)_minmax(0,4.5fr)] items-center gap-[clamp(0.15rem,0.55vmin,0.65rem)]"
      aria-label={isPlayer ? "Your Domain" : "Opponent Domain"}
    >
      <Zone
        label={isPlayer ? "Your Stronghold" : "Opponent Stronghold"}
        className={cardSlotClass}
        tone="landmark"
      />
      <Zone
        label={isPlayer ? "Your Sensei" : "Opponent Sensei"}
        className={cardSlotClass}
        tone="landmark"
      />
    </section>
  );

  return (
    <section className="relative grid min-h-0 min-w-0 grid-rows-2 gap-[clamp(0.2rem,0.6vmin,0.55rem)] rounded-[clamp(0.5rem,1vmin,0.9rem)] border border-[rgb(255_245_225_/_0.48)] bg-[rgb(20_24_25_/_0.16)] p-[clamp(0.45rem,0.85vmin,0.75rem)] shadow-[0_0.25rem_1rem_rgb(0_0_0_/_0.1)] backdrop-blur-[1px]">
      <span
        className={`absolute left-1/2 z-2 -translate-x-1/2 rounded-full border border-[rgb(255_245_225_/_0.35)] bg-[rgb(20_24_25_/_0.52)] px-[0.7rem] py-[0.2rem] font-accent text-[clamp(0.6rem,calc(0.48rem+0.4vmin),0.85rem)] tracking-[0.06em] [text-shadow:0_1px_5px_rgb(0_0_0_/_0.9)] ${isPlayer ? "top-[0.35rem]" : "bottom-[0.35rem]"}`}
      >
        {isPlayer ? "Your Domain" : "Opponent Domain"}
      </span>
      {isPlayer ? home : <DeckRow side="opponent" />}
      {isPlayer ? <DeckRow side="player" /> : home}
    </section>
  );
}

function DeckRow({ side }: { side: "player" | "opponent" }) {
  const prefix = side === "player" ? "Your" : "";

  return (
    <section
      className="grid min-h-0 min-w-0 grid-cols-8 items-center gap-[clamp(0.15rem,0.55vmin,0.65rem)]"
      aria-label={
        side === "player"
          ? "Your provinces and decks"
          : "Opponent provinces and decks"
      }
    >
      <Zone
        label={prefix ? `${prefix} Dynasty Discard` : "Dynasty Discard"}
        className={cardSlotClass}
        tone="deck"
      />
      <Zone
        label={prefix ? `${prefix} Dynasty Deck` : "Dynasty Deck"}
        className={cardSlotClass}
        tone="deck"
      />
      <Zone label="Province 1" className={cardSlotClass} tone="deck" />
      <Zone label="Province 2" className={cardSlotClass} tone="deck" />
      <Zone label="Province 3" className={cardSlotClass} tone="deck" />
      <Zone label="Province 4" className={cardSlotClass} tone="deck" />
      <Zone
        label={prefix ? `${prefix} Fate Deck` : "Fate Deck"}
        className={cardSlotClass}
        tone="deck"
      />
      <Zone
        label={prefix ? `${prefix} Fate Discard` : "Fate Discard"}
        className={cardSlotClass}
        tone="deck"
      />
    </section>
  );
}

function Zone({ label, className = "", tone = "default" }: ZoneProps) {
  const toneClass = {
    default: "bg-[rgb(20_24_25_/_0.28)]",
    deck: "bg-[rgb(25_28_28_/_0.34)]",
    landmark: "bg-[rgb(35_31_26_/_0.32)]",
  }[tone];

  return (
    <div
      className={`grid min-h-0 min-w-0 place-items-center overflow-hidden rounded-[clamp(0.35rem,0.8vmin,0.75rem)] border border-[rgb(255_245_225_/_0.42)] p-[clamp(0.15rem,0.4vmin,0.35rem)] text-center font-accent text-[clamp(0.55rem,calc(0.42rem+0.45vmin),0.95rem)] leading-[1.15] tracking-[0.035em] shadow-[0_0.25rem_1rem_rgb(0_0_0_/_0.12)] backdrop-blur-[2px] [overflow-wrap:anywhere] [text-shadow:0_1px_5px_rgb(0_0_0_/_0.9)] ${toneClass} ${className}`}
    >
      {label}
    </div>
  );
}
