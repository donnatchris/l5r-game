import { ArrowRight, Pause, Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { authClient } from "@/lib/auth-client";
import "./home.css";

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

export default function Home() {
	const { data } = authClient.useSession();
	const reduceMotion = useReducedMotion();
	const [paused, setPaused] = useState(false);
	const [signingOut, setSigningOut] = useState(false);
	const [signOutError, setSignOutError] = useState(false);

	async function signOut() {
		setSigningOut(true);
		setSignOutError(false);
		try {
			const { error } = await authClient.signOut();
			setSignOutError(Boolean(error));
		} catch {
			setSignOutError(true);
		} finally {
			setSigningOut(false);
		}
	}

	return (
		<div className="jade-home">
			<div className="jade-scene" data-paused={paused} aria-hidden="true">
				<picture>
					<source media="(max-width: 700px)" srcSet="/bamboo-grove/grove-mobile.webp" />
					<img className="jade-panorama" src="/bamboo-grove/grove.webp" alt="" fetchPriority="high" />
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
				<img className="jade-bamboo jade-bamboo-left" src="/bamboo-grove/left.webp" alt="" decoding="async" />
				<Rain depth="near" />
				<div className="jade-lightning" />
			</div>

			<header className="jade-header jade-container">
				<Link to="/" className="jade-wordmark" aria-label="Jade Champion home">
					<span className="jade-seal" aria-hidden="true" />
					<span>Jade Champion</span>
				</Link>
				<nav aria-label="Account" className="jade-account">
					{data ? (
						<>
							<span className="jade-player" title={data.user.name}>
								{data.user.name}
							</span>
							<button
								className="jade-account-outline"
								type="button"
								disabled={signingOut}
								onClick={() => void signOut()}
							>
								{signingOut ? "Signing out…" : "Sign out"}
							</button>
						</>
					) : (
						<>
							<Link className="jade-account-link" to="/sign-in">
								Sign in
							</Link>
							<Link className="jade-account-outline" to="/sign-up">
								Create an account
							</Link>
						</>
					)}
					{signOutError && (
						<p className="jade-account-error" role="alert">
							Couldn’t sign out. Try again.
						</p>
					)}
				</nav>
			</header>

			<section className="jade-hero jade-container" aria-labelledby="jade-title">
				<motion.div
					className="jade-hero-copy"
					initial={reduceMotion ? false : { opacity: 0.72, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.65, ease: [0.2, 0.65, 0.3, 1] }}
				>
					<h1 id="jade-title" className="jade-title">
						<span>Test of the</span> Jade Champion
					</h1>
					<p className="jade-description">A strategy card game set in the world of the Five Rings.</p>
					<Link to="/game/demo" className="jade-demo">
						Open the demo board <ArrowRight size={17} aria-hidden="true" />
					</Link>
				</motion.div>
			</section>

			<div className="jade-footer jade-container">
				<button className="jade-motion-control" type="button" onClick={() => setPaused(!paused)}>
					{paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
					{paused ? "Resume animation" : "Pause animation"}
				</button>
			</div>
		</div>
	);
}
