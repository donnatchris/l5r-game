import { ArrowRight } from "lucide-react";
import type { MouseEventHandler } from "react";
import { Link } from "react-router-dom";
import "./home-about.css";

type HomeAboutProps = {
  id: string;
  demoPath: string;
  onDemoClick: MouseEventHandler<HTMLAnchorElement>;
};

export default function HomeAbout({
  id,
  demoPath,
  onDemoClick,
}: HomeAboutProps) {
  const titleId = `${id}-title`;

  return (
    <section
      className="jade-about"
      id={id}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <div className="jade-container">
        <h2 id={titleId} className="jade-about-title">
          Legend of the Five Rings
        </h2>
        <div className="jade-about-points">
          <div>
            <h3>Free to play</h3>
            <p>
              Play the community version of Legend of the Five Rings for free.
              Choose a clan, build a deck, and bring your strategy to the table.
            </p>
          </div>
          <div>
            <h3>Born again</h3>
            <p>
              The community kept L5R alive and gave it a second life. This
              project is part of that revival.
            </p>
          </div>
          <div>
            <h3>A worldwide table</h3>
            <p>
              We’re building a place to play L5R online against opponents from
              around the world. You can explore the demo board today.
            </p>
            <Link
              className="jade-about-link"
              to={demoPath}
              onClick={onDemoClick}
            >
              Open the demo board <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
