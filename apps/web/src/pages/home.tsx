import { useState, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import BambooScene from "@/components/home/bamboo-scene";
import HomeAbout from "@/components/home/home-about";
import HomeHeader from "@/components/home/home-header";
import HomeHero from "@/components/home/home-hero";
import "./home.css";

const demoPath = "/demo";
const aboutId = "about-l5r";

export default function Home() {
  const navigate = useNavigate();
  const [enteringDemo, setEnteringDemo] = useState(false);

  function openDemo(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    event.preventDefault();
    setEnteringDemo(true);
  }

  return (
    <div className="jade-home">
      <HomeHero
        header={<HomeHeader />}
        aboutHref={`#${aboutId}`}
        demoPath={demoPath}
        onDemoClick={openDemo}
      />
      <HomeAbout id={aboutId} demoPath={demoPath} onDemoClick={openDemo} />
      {enteringDemo && (
        <div
          className="jade-demo-entrance"
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (event.animationName === "jade-entrance-appear")
              void navigate(demoPath);
          }}
        >
          <BambooScene paused={false} />
        </div>
      )}
    </div>
  );
}
