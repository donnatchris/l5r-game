import { useRef } from "react";
import { motion, type PanInfo } from "motion/react";

type Props = {
  onDragEnd: (event: PointerEvent, info: PanInfo) => void;
};

export function DraggableCard({ onDragEnd }: Props) {
  return (
    <motion.div
      drag
      dragMomentum={false}
      whileDrag={{ opacity: 0.5, zIndex: 50 }}
      onDragEnd={onDragEnd}
      className="w-32 h-48 bg-primary text-background font-semibold rounded-lg shadow-lg flex items-center justify-center"
    >
      Carte
    </motion.div>
  );
}

function isInsideRectangle(
  point: { x: number; y: number },
  rectangle: DOMRect,
) {
  return (
    point.x >= rectangle.left &&
    point.x <= rectangle.right &&
    point.y >= rectangle.top &&
    point.y <= rectangle.bottom
  );
}

export function GameBoard() {
  const playAreaRef = useRef<HTMLDivElement>(null);

  function handleDragEnd(_event: PointerEvent, info: PanInfo) {
    const element = playAreaRef.current;

    if (!element) return;

    const rectangle = element.getBoundingClientRect();

    const isInside = isInsideRectangle(info.point, rectangle);

    console.log(
      `The point is ${isInside ? "inside" : "outside"} the rectangle.`,
    );
  }

  // Conservé pour la future activation du glisser-déposer de cartes.
  void handleDragEnd;

  return (
    <>
      <div className="h-100 w-full rounded-lg bg-accent p-1">
        <div
          ref={playAreaRef}
          className="h-full w-full rounded-lg bg-secondary"
        >
          Zone de jeu
        </div>
      </div>

      {/* <DraggableCard onDragEnd={handleDragEnd} /> */}
    </>
  );
}
