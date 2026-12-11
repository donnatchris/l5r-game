import HomeAbout from "@/components/home/home-about";
import HomeHeader from "@/components/home/home-header";
import HomeHero from "@/components/home/home-hero";
import "./home.css";

const demoPath = "/game/demo";
const aboutId = "about-l5r";

export default function Home() {
	return (
		<div className="jade-home">
			<HomeHero header={<HomeHeader />} aboutHref={`#${aboutId}`} demoPath={demoPath} />
			<HomeAbout id={aboutId} demoPath={demoPath} />
		</div>
	);
}
