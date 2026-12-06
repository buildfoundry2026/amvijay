"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

import { DownloadCvButton } from "@/components/portfolio/download-cv-button";
import { easeOutExpo, pagePadding, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const links = [
  { id: "home", label: "Home" },
  { id: "work", label: "Selected works" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

type SectionId = (typeof links)[number]["id"];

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

function useHeroCvHidden(headerRef: React.RefObject<HTMLElement | null>) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById(HERO_CV_ID);
    if (!target) return;
    const headerHeight = headerRef.current?.offsetHeight ?? 0;

    const observer = new IntersectionObserver(
      ([entry]) =>
        setHidden(!entry.isIntersecting && entry.boundingClientRect.top < headerHeight),
      { rootMargin: `-${headerHeight}px 0px 0px 0px` }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [headerRef]);

  return hidden;
}

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const active = useActiveSection();
  const compact = useHeroCvHidden(headerRef);
  const [stuck, setStuck] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", () => {
    const top = headerRef.current?.getBoundingClientRect().top ?? 1;
    setStuck(top <= 0);
  });

  return (
    <motion.header
      ref={headerRef}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: easeOutExpo }}
      className={cn(
        "sticky top-0 z-50 mt-4 border-b py-5 transition-[background-color,border-color,backdrop-filter] duration-500",
        stuck
          ? "border-neutral-200/70 bg-white/75 backdrop-blur-md"
          : "border-transparent bg-transparent"
      )}
    >
      <div
        className={cn(
          "mx-auto flex h-5 w-full max-w-[1729px] items-center justify-between gap-6",
          pagePadding
        )}
      >
        <AnimatePresence initial={false}>
          {compact ? (
            <motion.a
              key="brand"
              href="#home"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.4, ease: easeOutExpo }}
              className="font-mono shrink-0 text-lg/[22px] text-black"
            >
              {site.name}
            </motion.a>
          ) : (
            <span key="spacer" aria-hidden />
          )}
        </AnimatePresence>

        <div className="flex items-center gap-[clamp(1rem,3.24vw,3.5rem)]">
          <motion.nav
            layout="position"
            transition={{ duration: 0.4, ease: easeOutExpo }}
            aria-label="Primary"
          >
            <ul className="font-mono flex gap-[clamp(1rem,3.24vw,3.5rem)] text-base/5 whitespace-nowrap">
              {links.map(({ id, label }) => (
                <li
                  key={id}
                  className={cn(compact && id !== "contact" && "hidden md:block")}
                >
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "true" : undefined}
                    className={cn(
                      "transition-colors duration-300 hover:text-neutral-950",
                      active === id ? "text-neutral-700" : "text-neutral-400"
                    )}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          <AnimatePresence initial={false}>
            {compact && (
              <motion.div
                key="header-cv"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.4, ease: easeOutExpo }}
              >
                <DownloadCvButton size="compact" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
}
