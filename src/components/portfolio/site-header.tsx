"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

import { easeOutExpo, pagePadding, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const links = [
  { id: "home", label: "Home", hideBelowMd: true },
  { id: "work", label: "Selected works", hideBelowMd: true },
  { id: "about", label: "About", hideBelowMd: true },
  { id: "contact", label: "Contact", hideBelowMd: false },
] as const;

type SectionId = (typeof links)[number]["id"];

/** Id on the hero Download CV control (for deep links / tests). */
export const HERO_CV_ID = "hero-cv";

function useActiveSection() {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id as SectionId);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

export function SiteHeader() {
  const active = useActiveSection();

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: easeOutExpo }}
      className="sticky top-0 z-50 border-b border-neutral-200/80 bg-[oklch(0.995_0.002_95)]/95 sm:bg-white/80 sm:backdrop-blur-md"
    >
      <div
        className={cn(
          "mx-auto flex h-14 w-full max-w-[1729px] items-center justify-between gap-3",
          pagePadding
        )}
      >
        <a
          href="#home"
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center text-sm text-neutral-800 transition-colors duration-300 hover:text-neutral-950 md:text-base/5"
        >
          <span className="md:hidden">{site.name.split(" ")[0]}</span>
          <span className="hidden md:inline">{site.name}</span>
        </a>

        <nav aria-label="Primary" className="min-w-0">
          <ul className="flex items-center gap-x-3 text-sm md:gap-[clamp(1rem,2.5vw,3.5rem)] md:text-base/5">
            {links.map(({ id, label, hideBelowMd }) => (
              <li key={id} className={cn(hideBelowMd && "hidden md:block")}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={cn(
                    "inline-flex min-h-11 min-w-11 items-center transition-colors duration-300 hover:text-neutral-950",
                    active === id ? "text-neutral-950" : "text-neutral-600"
                  )}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </motion.header>
  );
}
