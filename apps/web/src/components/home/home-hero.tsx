import { ArrowDown, ArrowRight, Pause, Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState, type MouseEventHandler, type ReactNode } from "react";
import { Link } from "react-router-dom";
import BambooScene from "./bamboo-scene";
import "./home-hero.css";

type HomeHeroProps = {
  header: ReactNode;
  aboutHref: string;
  demoPath: string;
  onDemoClick: MouseEventHandler<HTMLAnchorElement>;
};

export default function HomeHero({
  header,
  aboutHref,
  demoPath,
  onDemoClick,
}: HomeHeroProps) {
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);

  return (
    <div className="jade-opening">
      <BambooScene paused={paused} />
      {header}

      <section
        className="jade-hero jade-container"
        aria-labelledby="jade-title"
      >
        <motion.div
          className="jade-hero-copy"
          initial={reduceMotion ? false : { opacity: 0.72, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.2, 0.65, 0.3, 1] }}
        >
          <h1 id="jade-title" className="jade-title">
            <span>Test of the</span> Jade Champion
          </h1>
          <p className="jade-description">
            A strategy card game set in the world of the Five Rings.
          </p>
          <Link to={demoPath} className="jade-demo" onClick={onDemoClick}>
            Open the demo board <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </motion.div>
      </section>

      <div className="jade-footer jade-container">
        <a className="jade-discover" href={aboutHref}>
          Discover L5R <ArrowDown size={15} aria-hidden="true" />
        </a>
        <button
          className="jade-action jade-motion-control"
          type="button"
          onClick={() => setPaused((current) => !current)}
        >
          {paused ? (
            <Play size={14} aria-hidden="true" />
          ) : (
            <Pause size={14} aria-hidden="true" />
          )}
          {paused ? "Resume animation" : "Pause animation"}
        </button>
      </div>
    </div>
  );
}
