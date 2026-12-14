import "./bamboo-scene.css";

function makeRainStreaks(count: number, minDuration: number, seed: number) {
  return Array.from({ length: count }, (_, index) => {
    const phase = ((index * 37 + seed) % 101) / 101;
    const duration = minDuration + ((index * 7 + seed) % 13) * 0.035;
    return {
      left: `${((index + phase) / count) * 100}%`,
      animationDuration: `${duration}s`,
      animationDelay: `${-phase * duration}s`,
    };
  });
}

const rainStreaks = {
  far: makeRainStreaks(34, 1.15, 23),
  near: makeRainStreaks(24, 0.66, 59),
};

function Rain({ depth }: { depth: keyof typeof rainStreaks }) {
  return (
    <div className={`jade-rain jade-rain-${depth}`}>
      {rainStreaks[depth].map((style) => (
        <span className="jade-raindrop" key={style.left} style={style} />
      ))}
    </div>
  );
}

export default function BambooScene({ paused }: { paused: boolean }) {
  return (
    <div className="jade-scene" data-paused={paused} aria-hidden="true">
      <picture>
        <source
          media="(max-width: 700px)"
          srcSet="/bamboo-grove/grove-mobile.webp"
        />
        <img
          className="jade-panorama"
          src="/bamboo-grove/grove.webp"
          alt=""
          fetchPriority="high"
        />
      </picture>
      <img
        className="jade-bamboo jade-bamboo-distant"
        src="/bamboo-grove/distant.webp"
        alt=""
        decoding="async"
      />
      <Rain depth="far" />
      <img
        className="jade-bamboo jade-bamboo-right"
        src="/bamboo-grove/right.webp"
        alt=""
        decoding="async"
      />
      <img
        className="jade-bamboo jade-bamboo-left"
        src="/bamboo-grove/left.webp"
        alt=""
        decoding="async"
      />
      <Rain depth="near" />
      <div className="jade-lightning" />
    </div>
  );
}
