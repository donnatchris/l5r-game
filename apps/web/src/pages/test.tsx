import { motion } from "motion/react";
import { GameBoard } from "@/components/game/game-board";

export default function Test() {
	return (
		<div className="flex min-h-screen flex-col items-center justify-between p-24 text-primary background-primary">
			<motion.button
				drag
				dragMomentum={false}
				whileDrag={{
					opacity: 0.5,
					zIndex: 50,
				}}
				onDragEnd={(_event, info) => {
					console.log(info.point.x);
					console.log(info.point.y);
				}}
				className="px-6 py-3 bg-primary text-background font-semibold rounded-lg shadow-lg"
				whileHover={{ scale: 1.1 }}
				whileTap={{ scale: 0.9 }}
			>
				Click Me!
			</motion.button>
			<GameBoard />
		</div>
	);
}	