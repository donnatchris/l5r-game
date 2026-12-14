import { clans, type ClanId } from "@l5r/game";
import { motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import "./honor-counter.css";

const monImages = import.meta.glob<string>("../../assets/clan-mon/*.webp", {
  eager: true,
  import: "default",
  query: "?url",
});

const sharedMon: Partial<Record<ClanId, ClanId>> = {
  "yoritomos-alliance": "mantis",
  "yogo-junzos-army": "shadowlands",
};

function clanSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[\s_]+/g, "-");
}

const clanIdsByName = new Map(
  (Object.entries(clans) as [ClanId, (typeof clans)[ClanId]][]).flatMap(
    ([id, name]) => [[id, id] as const, [clanSlug(name), id] as const],
  ),
);

clanIdsByName.set("alliance-of-minor-clans", "minor-clan-alliance");
clanIdsByName.set("lying-darkness", "ninja");
clanIdsByName.set("nezumi", "ratling");
clanIdsByName.set("panku", "pan-ku");
clanIdsByName.set("shadowlands-horde", "shadowlands");
clanIdsByName.set("spirits", "spirit");
clanIdsByName.set("yoritomo-alliance", "yoritomos-alliance");

type HonorCounterProps = {
  startingHonor: number;
  clan?: string;
  readOnly?: boolean;
};

export function HonorCounter({
  startingHonor,
  clan,
  readOnly = false,
}: HonorCounterProps) {
  const labelId = useId();
  const reducedMotion = useReducedMotion();
  const [{ honor, direction }, setScore] = useState({
    honor: startingHonor,
    direction: 0,
  });
  const scoreText = String(honor);
  const clanId = clanIdsByName.get(clanSlug(clan ?? ""));
  const monId = clanId && (sharedMon[clanId] ?? clanId);
  const mon = monId && monImages[`../../assets/clan-mon/${monId}.webp`];

  function adjustHonor(delta: -1 | 1) {
    setScore(({ honor }) => ({ honor: honor + delta, direction: delta }));
  }

  return (
    <div
      className="honor-counter"
      data-read-only={readOnly}
      role="group"
      aria-labelledby={labelId}
    >
      {mon && clanId ? (
        <img
          className="honor-counter-mon"
          src={mon}
          alt={clans[clanId]}
          draggable={false}
        />
      ) : (
        <span
          className="honor-counter-mon honor-counter-neutral"
          role={clanId ? "img" : undefined}
          aria-label={clanId ? clans[clanId] : undefined}
          aria-hidden={clanId ? undefined : true}
        >
          <span />
        </span>
      )}
      <div className="honor-counter-controls">
        {!readOnly && (
          <button
            type="button"
            aria-label="Decrease family honor"
            onClick={() => adjustHonor(-1)}
          >
            −
          </button>
        )}
        <output
          className="honor-counter-score"
          aria-live="polite"
          aria-atomic="true"
          aria-labelledby={labelId}
        >
          <span className="sr-only">{scoreText}</span>
          <motion.span
            key={honor}
            aria-hidden="true"
            style={{
              fontSize: `min(var(--honor-score-max, 1.75rem), calc(var(--honor-score-width) / ${scoreText.length}))`,
            }}
            initial={
              direction && !reducedMotion
                ? { y: 7 * direction, opacity: 0.6 }
                : false
            }
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.18, ease: "easeOut" }}
          >
            {scoreText}
          </motion.span>
        </output>
        {!readOnly && (
          <button
            type="button"
            aria-label="Increase family honor"
            onClick={() => adjustHonor(1)}
          >
            +
          </button>
        )}
      </div>
      <span className="honor-counter-label" id={labelId}>
        Family honor
      </span>
    </div>
  );
}
