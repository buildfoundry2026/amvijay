"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import type { CSSProperties } from "react";

import { ScrollParallax } from "@/components/case-study/motion";
import { easeOutExpo } from "@/lib/site";
import { cn } from "@/lib/utils";

export type ArrowSpec = {
  viewBox: string;
  width: number;
  height: number;
  paths: { d: string; transform: string }[];
  /** Absolute placement; omitted when the arrow sits under its note. */
  x?: number;
  y?: number;
  rotate?: number;
};

export type NoteSpec = {
  text: string;
  x: number;
  y: number;
  textWidth: number;
  padding?: number;
  centered?: boolean;
  arrowBelow?: ArrowSpec;
};

export type ScreenSpec = {
  src: string;
  alt: string;
  x: number;
  y: number;
  width: number;
  height: number;
  /** Spans the full row in the stacked layout (desktop screenshots). */
  wide?: boolean;
  className?: string;
};

export type ShowcaseGroup = { notes: NoteSpec[]; screens: ScreenSpec[] };

const viewport = { once: true, margin: "0px 0px -12% 0px" } as const;

/** Paper pixels scaled to the canvas width (`--u` is one Paper pixel). */
const u = (px: number) => `calc(var(--u) * ${px})`;

const rise = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOutExpo } },
};

const fade = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOutExpo } },
};

const draw = {
  hidden: { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" },
  show: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 0.9, ease: easeOutExpo },
  },
};

function ScreenImage({ screen, sizes }: { screen: ScreenSpec; sizes: string }) {
  return (
    <div
      className={cn(
        "relative size-full overflow-hidden rounded-[10px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2",
        "after:pointer-events-none after:absolute after:inset-0 after:rounded-[10px] after:shadow-[inset_0_2px_3px_#00000033]",
        screen.className
      )}
    >
      <Image src={screen.src} alt={screen.alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}

function Arrow({ arrow, style }: { arrow: ArrowSpec; style?: CSSProperties }) {
  return (
    <motion.svg
      aria-hidden
      variants={draw}
      viewBox={arrow.viewBox}
      xmlns="http://www.w3.org/2000/svg"
      className="block shrink-0 overflow-visible"
      style={{ width: u(arrow.width), height: u(arrow.height), ...style }}
    >
      {arrow.paths.map((path) => (
        <path
          key={path.d}
          d={path.d}
          transform={path.transform}
          fillRule="nonzero"
          className="fill-[oklch(50.9%_0.149_29.2)]"
        />
      ))}
    </motion.svg>
  );
}

function NoteBox({ note, scaled }: { note: NoteSpec; scaled: boolean }) {
  return (
    <p
      className={cn(
        "bg-[oklch(59.6%_0.15_294.2)] text-neutral-50",
        scaled ? "leading-[1.2857]" : "p-2.5 text-sm/[18px]",
        note.centered && "text-center"
      )}
      style={
        scaled
          ? {
              width: u(note.textWidth + (note.padding ?? 8) * 2),
              padding: u(note.padding ?? 8),
              fontSize: `max(11px, ${u(14)})`,
            }
          : undefined
      }
    >
      {note.text}
    </p>
  );
}

/**
 * Paper's absolutely positioned layout, scaled down uniformly with the
 * container from xl up; a stacked note-then-screens flow below that.
 */
export function AnnotatedScreens({
  width,
  height,
  groups,
  arrows = [],
  className,
}: {
  width: number;
  height: number;
  groups: ShowcaseGroup[];
  arrows?: ArrowSpec[];
  className?: string;
}) {
  const reduce = useReducedMotion();
  const notes = groups.flatMap((group) => group.notes);
  const screens = groups.flatMap((group) => group.screens);
  const motionProps = reduce
    ? {}
    : {
        initial: "hidden",
        whileInView: "show",
        viewport,
        variants: { hidden: {}, show: { transition: { staggerChildren: 0.12 } } },
      };

  return (
    <div className={className}>
      <div className="@container mx-auto hidden w-full xl:block" style={{ maxWidth: width }}>
        <motion.div
          {...motionProps}
          className="relative w-full"
          style={{ "--u": `calc(100cqw / ${width})`, height: u(height) } as CSSProperties}
        >
          {screens.map((screen, index) => (
            <motion.div
              key={screen.src}
              variants={rise}
              className="absolute"
              style={{
                left: u(screen.x),
                top: u(screen.y),
                width: u(screen.width),
                height: u(screen.height),
              }}
            >
              <ScrollParallax className="size-full" distance={14 + (index % 3) * 10}>
                <ScreenImage
                  screen={screen}
                  sizes={`(min-width: 1729px) ${screen.width}px, ${Math.ceil((screen.width / 1729) * 100)}vw`}
                />
              </ScrollParallax>
            </motion.div>
          ))}
          {notes.map((note) => (
            <motion.div
              key={note.text}
              variants={fade}
              className="absolute flex flex-col items-center"
              style={{ left: u(note.x), top: u(note.y), gap: u(10) }}
            >
              <NoteBox note={note} scaled />
              {note.arrowBelow && <Arrow arrow={note.arrowBelow} />}
            </motion.div>
          ))}
          {arrows.map((arrow) => (
            <Arrow
              key={arrow.viewBox}
              arrow={arrow}
              style={{
                position: "absolute",
                left: u(arrow.x ?? 0),
                top: u(arrow.y ?? 0),
                rotate: `${arrow.rotate ?? 0}deg`,
                transformOrigin: "0% 0%",
              }}
            />
          ))}
        </motion.div>
      </div>

      <div className="flex flex-col gap-12 xl:hidden">
        {groups.map((group) => (
          <motion.div
            key={group.screens[0]?.src}
            {...motionProps}
            className="flex flex-col gap-6"
          >
            {group.notes.map((note) => (
              <motion.div key={note.text} variants={fade} className="max-w-md">
                <NoteBox note={note} scaled={false} />
              </motion.div>
            ))}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
              {group.screens.map((screen) => (
                <motion.div
                  key={screen.src}
                  variants={rise}
                  className={cn(screen.wide && "col-span-full")}
                  style={{ aspectRatio: `${screen.width} / ${screen.height}` }}
                >
                  <ScreenImage
                    screen={screen}
                    sizes={screen.wide ? "100vw" : "(min-width: 640px) 30vw, 45vw"}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
