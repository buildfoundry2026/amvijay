"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

import { easeOutExpo, pagePadding, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const links = [
  { id: "home", label: "Home" },
  { id: "work", label: "Selected works" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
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
          "mx-auto flex h-14 w-full max-w-[1729px] items-center justify-between gap-4",
          pagePadding
        )}
      >
        <a
          href="#home"
          className="shrink-0 text-base/5 text-neutral-800 transition-colors duration-300 hover:text-neutral-950"
        >
          {site.name}
        </a>

        <nav aria-label="Primary">
          <ul className="flex items-center gap-[clamp(0.75rem,2.5vw,3.5rem)] text-base/5 whitespace-nowrap">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={cn(
                    "transition-colors duration-300 hover:text-neutral-950",
                    active === id ? "text-neutral-700" : "text-neutral-500"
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
