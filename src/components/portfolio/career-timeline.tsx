"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";

type Milestone = {
  period: string;
  company: string;
  logo: { src: string; width: number; height: number; offsetX: number };
  story: string;
};

const milestones: Milestone[] = [
  {
    period: "2011 – 2013",
    company: "Rediffusion",
    logo: { src: "/images/career/rediffusion.png", width: 175, height: 47, offsetX: -5 },
    story:
      "Brand identity, print, and early mobile screens. I learned how typography and rhythm let one layout carry a whole campaign.",
  },
  {
    period: "2013 – 2017",
    company: "Interactive Avenues",
    logo: { src: "/images/career/interactive-avenues.png", width: 137, height: 137, offsetX: -29 },
    story:
      "Static screens stopped being enough. I moved into end-to-end digital workflows, working between copywriters, creative directors, product managers, and developers to turn wireframes into design systems.",
  },
  {
    period: "2017 – 2019",
    company: "Lycamobile",
    logo: { src: "/images/career/lycamobile.png", width: 137, height: 54, offsetX: 0 },
    story:
      "I stopped asking \u201cdoes this look good?\u201d and started asking \u201cwhy did the user hesitate here?\u201d Two years untangling telecom, retail, and enterprise flows.",
  },
  {
    period: "2019 – 2020",
    company: "Ace Turtle",
    logo: { src: "/images/career/ace-turtle.png", width: 117, height: 104, offsetX: -10 },
    story:
      "I designed for the people behind the counter and inside the warehouse: order management, inventory, and fulfillment, so store staff spend less time fighting software.",
  },
  {
    period: "2020 – 2021",
    company: "EFI",
    logo: { src: "/images/career/efi.png", width: 107, height: 68, offsetX: 0 },
    story:
      "I stripped clutter from dense technical dashboards so operators of industrial print lines could make high-stakes decisions with quiet confidence.",
  },
  {
    period: "2022 – Present",
    company: "Yara",
    logo: { src: "/images/career/yara.png", width: 78, height: 78, offsetX: 0 },
    story:
      "Leading design on multi-country enterprise platforms: the farmer app, agronomist tools, and admin systems. Latest: a service-booking platform that ties field visits to sales.",
  },
];

// Column widths are the Paper proportions of the 1541px content area: date / rail / story / rest.
const gridColumns =
  "grid-cols-[24px_minmax(0,1fr)] gap-x-4 lg:grid-cols-[36.9%_11.9%_37.1%_1fr] lg:gap-x-0";
const railCenter = "left-[10px] lg:left-[calc(42.46%-2px)]";

type RailGeometry = { top: number; height: number; stops: number[] };

function useRailGeometry(
  containerRef: React.RefObject<HTMLDivElement | null>,
  dotRefs: React.RefObject<(HTMLSpanElement | null)[]>
) {
  const [geometry, setGeometry] = useState<RailGeometry>({
    top: 0,
    height: 0,
    stops: milestones.map((_, index) => index / (milestones.length - 1)),
  });

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const centers = dotRefs.current
        .filter((dot): dot is HTMLSpanElement => dot !== null)
        .map((dot) => dot.offsetTop + dot.offsetHeight / 2);
      if (centers.length < 2) return;
      const top = centers[0];
      const height = centers[centers.length - 1] - top;
      setGeometry({
        top,
        height,
        stops: centers.map((center) => (center - top) / height),
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef, dotRefs]);

  return geometry;
}

function MilestoneDot({
  progress,
  stop,
  dotRef,
}: {
  progress: MotionValue<number>;
  stop: number;
  dotRef: (node: HTMLSpanElement | null) => void;
}) {
  const backgroundColor = useTransform(
    progress,
    [stop - 0.015, stop],
    ["#DDDDDD", "#0a0a0a"]
  );
  const scale = useTransform(progress, [stop - 0.03, stop, stop + 0.04], [1, 1.45, 1]);

  return (
    <motion.span
      ref={dotRef}
      aria-hidden
      style={{ backgroundColor, scale }}
      className="relative z-10 col-start-1 row-start-1 size-[18px] justify-self-center rounded-full lg:col-start-2 lg:ml-[calc(46.74%-9px)] lg:justify-self-start"
    />
  );
}

function MilestoneEntry({
  milestone,
  progress,
  stop,
  dotRef,
  isLast,
}: {
  milestone: Milestone;
  progress: MotionValue<number>;
  stop: number;
  dotRef: (node: HTMLSpanElement | null) => void;
  isLast: boolean;
}) {
  const entryRef = useRef<HTMLLIElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: entryRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  const dateY = useTransform(smooth, [0, 1], reduceMotion ? [0, 0] : [36, -36]);
  const contentY = useTransform(smooth, [0, 1], reduceMotion ? [0, 0] : [90, -90]);
  const logoY = useTransform(smooth, [0, 1], reduceMotion ? [0, 0] : [60, -60]);
  const fade = useTransform(scrollYProgress, [0.05, 0.3], [0, 1]);

  return (
    <li
      ref={entryRef}
      className={`grid items-center ${gridColumns} ${isLast ? "" : "pb-20 lg:pb-[110px]"}`}
    >
      <motion.p
        style={{ y: dateY, opacity: fade }}
        className="font-display col-start-2 row-start-1 text-[clamp(1.5rem,2.08vw,2.25rem)] leading-[1.22] font-medium tracking-[-0.02em] text-neutral-600 lg:col-start-1 lg:text-right"
      >
        {milestone.period}
      </motion.p>

      <MilestoneDot progress={progress} stop={stop} dotRef={dotRef} />

      <motion.div
        style={{ y: logoY, opacity: fade, marginLeft: milestone.logo.offsetX }}
        className="col-start-2 row-start-2 mt-6 lg:col-start-3 lg:row-start-1 lg:mt-0"
      >
        <Image
          src={milestone.logo.src}
          alt={`${milestone.company} logo`}
          width={milestone.logo.width}
          height={milestone.logo.height}
          className="h-auto max-w-full object-contain"
          style={{ width: milestone.logo.width }}
        />
      </motion.div>

      <motion.p
        style={{ y: contentY, opacity: fade }}
        className="col-start-2 row-start-3 mt-7 self-start text-lg/[1.55] text-neutral-500 lg:col-start-3 lg:row-start-2 lg:min-h-[290px]"
      >
        {milestone.story}
      </motion.p>
    </li>
  );
}

export function CareerTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const geometry = useRailGeometry(containerRef, dotRefs);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start center", "end center"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  const headTop = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative">
      <div
        ref={railRef}
        aria-hidden
        className={`pointer-events-none absolute w-1 bg-[#DDDDDD] ${railCenter}`}
        style={{ top: geometry.top, height: geometry.height }}
      >
        <motion.div
          className="absolute inset-0 origin-top bg-neutral-900"
          style={{ scaleY: progress }}
        />
        <motion.span
          className="absolute left-1/2 z-20 size-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-950 shadow-[0_0_0_6px_rgba(10,10,10,0.08)]"
          style={{ top: headTop }}
        />
      </div>

      <ol aria-label="Career journey">
        {milestones.map((milestone, index) => (
          <MilestoneEntry
            key={milestone.period}
            milestone={milestone}
            progress={progress}
            stop={geometry.stops[index]}
            isLast={index === milestones.length - 1}
            dotRef={(node) => {
              dotRefs.current[index] = node;
            }}
          />
        ))}
      </ol>
    </div>
  );
}
