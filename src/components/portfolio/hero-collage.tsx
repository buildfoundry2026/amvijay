"use client";

import Image from "next/image";
import {
  motion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

import { easeOutExpo } from "@/lib/site";
import { cn } from "@/lib/utils";

type Layer = {
  src: string;
  alt: string;
  left: string;
  top: string;
  width: string;
  height: string;
  rotate: number;
  depth: number;
  delay: number;
  float?: boolean;
  preload?: boolean;
};

// Positions are percentages of the 831×620 collage frame in the Paper design.
const layers: Layer[] = [
  {
    src: "/images/hero-statue.png",
    alt: "Torn-paper collage of a classical marble statue head",
    left: "0%",
    top: "27.72%",
    width: "89.65%",
    height: "74.28%",
    rotate: -13.33,
    depth: 14,
    delay: 0.2,
    preload: true,
  },
  {
    src: "/images/wax-seal.png",
    alt: "",
    left: "61.95%",
    top: "16.75%",
    width: "13.95%",
    height: "20.33%",
    rotate: 0,
    depth: 36,
    delay: 0.75,
    float: true,
  },
  {
    src: "/images/torn-paper.png",
    alt: "",
    left: "11.43%",
    top: "74.68%",
    width: "50.88%",
    height: "23.27%",
    rotate: -12.72,
    depth: 24,
    delay: 0.55,
  },
  {
    src: "/images/torn-paper.png",
    alt: "",
    left: "13.83%",
    top: "24.82%",
    width: "39.42%",
    height: "18.02%",
    rotate: -12.72,
    depth: 28,
    delay: 0.45,
  },
];

function CollageLayer({
  layer,
  pointerX,
  pointerY,
}: {
  layer: Layer;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}) {
  const x = useTransform(pointerX, (v) => v * layer.depth);
  const y = useTransform(pointerY, (v) => v * layer.depth);

  return (
    <motion.div
      className="absolute"
      style={{
        left: layer.left,
        top: layer.top,
        width: layer.width,
        height: layer.height,
        x,
        y,
      }}
    >
      <motion.div
        className="relative size-full origin-top-left"
        initial={{ opacity: 0, rotate: layer.rotate + 6, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, rotate: layer.rotate, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: easeOutExpo, delay: layer.delay }}
      >
        <motion.div
          className="relative size-full"
          animate={layer.float ? { y: [0, -10, 0], rotate: [0, 4, 0] } : undefined}
          transition={
            layer.float
              ? { duration: 6, ease: "easeInOut", repeat: Infinity, delay: 2 }
              : undefined
          }
        >
          <Image
            src={layer.src}
            alt={layer.alt}
            fill
            preload={layer.preload}
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover select-none"
            draggable={false}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function HeroCollage({
  pointerX,
  pointerY,
  className,
}: {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  className?: string;
}) {
  const springX = useSpring(pointerX, { stiffness: 60, damping: 18, mass: 0.6 });
  const springY = useSpring(pointerY, { stiffness: 60, damping: 18, mass: 0.6 });

  return (
    <div
      className={cn("pointer-events-none relative aspect-831/620", className)}
    >
      {layers.map((layer, index) => (
        <CollageLayer
          key={index}
          layer={layer}
          pointerX={springX}
          pointerY={springY}
        />
      ))}
    </div>
  );
}
