"use client";

import { AnimatePresence, motion, useMotionValue } from "motion/react";
import { Fragment, useEffect, useState, type PointerEvent } from "react";

import { DownloadCvButton } from "@/components/portfolio/download-cv-button";
import { HeroCollage } from "@/components/portfolio/hero-collage";
import { HERO_CV_ID } from "@/components/portfolio/site-header";
import { easeOutExpo, pagePadding, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const taglines = [
  ["Shaping human instinct", "into living interfaces.//"],
  ["Designing systems that", "scale with people.//"],
] as const;

const TAGLINE_INTERVAL_MS = 3500;

const headlineClass =
  "font-display text-[clamp(2.125rem,3.47vw,3.75rem)] leading-[1.15] tracking-[-0.03em] font-medium";

function Tagline({ lines }: { lines: readonly string[] }) {
  let wordIndex = 0;

  return (
    <motion.span
      className="block"
      exit={{ opacity: 0, y: "-0.35em", filter: "blur(6px)" }}
      transition={{ duration: 0.45, ease: easeOutExpo }}
    >
      {lines.map((line, lineIndex) => (
        <Fragment key={line}>
          {lineIndex > 0 && <br className="hidden sm:inline" />}
          {line.split(" ").map((word) => {
            const delay = wordIndex++ * 0.05;
            return (
              <Fragment key={`${word}-${delay}`}>
                <span className="inline-block overflow-hidden pb-[0.06em] align-top">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: easeOutExpo, delay }}
                  >
                    {word}
                  </motion.span>
                </span>{" "}
              </Fragment>
            );
          })}
        </Fragment>
      ))}
    </motion.span>
  );
}

export function Hero() {
  const [active, setActive] = useState(0);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  // One pass only, and none on phones or with reduced motion.
  useEffect(() => {
    if (active >= taglines.length - 1) return;
    if (window.matchMedia("(max-width: 639px), (prefers-reduced-motion: reduce)").matches) return;
    const timeout = setTimeout(() => setActive(active + 1), TAGLINE_INTERVAL_MS);
    return () => clearTimeout(timeout);
  }, [active]);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "relative mx-auto flex w-full max-w-[1729px] flex-col pt-10 sm:pt-[68px]",
        pagePadding
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.1 }}
        className="relative z-10 flex flex-col gap-[13px] text-black"
      >
        <p className="text-lg/[22px]">{site.greeting}</p>
        <p className="text-base leading-6 text-neutral-700">
          {site.role}
          <br />
          {site.availability}
        </p>
      </motion.div>

      <HeroCollage
        pointerX={pointerX}
        pointerY={pointerY}
        className="order-last mx-auto mt-12 w-[min(100%,560px)] lg:absolute lg:top-[45px] lg:left-[54.6%] lg:mx-0 lg:mt-0 lg:w-[48.1%] lg:max-w-[832px]"
      />

      <div className="relative z-10 mt-12 lg:mt-[42px]">
        <h1
          className={cn(
            "min-h-[5.04em] text-neutral-950 sm:min-h-[2.52em]",
            headlineClass
          )}
        >
          <AnimatePresence mode="wait" initial={false}>
            <Tagline key={active} lines={taglines[active]} />
          </AnimatePresence>
        </h1>

        <div className="mt-10 lg:mt-[47px]">
          <DownloadCvButton id={HERO_CV_ID} size="compact" />
        </div>
      </div>
    </section>
  );
}
