"use client";

import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";

import { DownloadCvButton } from "@/components/portfolio/download-cv-button";
import { easeOutExpo, pagePadding, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "/", hideBelowMd: true },
  { label: "About", href: "/#about", hideBelowMd: true },
  { label: "Contact", href: "#contact", hideBelowMd: false },
] as const;

export function CaseStudyHeader() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: easeOutExpo }}
      className="sticky top-0 z-50 border-b border-neutral-200/80 bg-[oklch(0.995_0.002_95)]/95 sm:bg-white/80 sm:backdrop-blur-md"
    >
      <div
        className={cn(
          "mx-auto flex h-14 w-full max-w-[1729px] items-center justify-between gap-3 text-sm md:text-base/5",
          pagePadding,
          "pr-[clamp(1.5rem,4.844vw,5.234375rem)]"
        )}
      >
        <Link
          href="/"
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center text-neutral-700 transition-colors duration-300 hover:text-neutral-950"
        >
          <span className="md:hidden">{site.name.split(" ")[0]}</span>
          <span className="hidden md:inline">{site.name}</span>
        </Link>

        <div className="flex min-w-0 items-center gap-3 md:gap-[clamp(1rem,2.5vw,3.5rem)]">
          <nav aria-label="Primary">
            <ul className="flex items-center gap-x-3 md:gap-[clamp(1rem,2.5vw,3.5rem)]">
              {links.map((link) => (
                <li
                  key={link.label}
                  className={cn(link.hideBelowMd && "hidden md:block")}
                >
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 min-w-11 items-center text-neutral-600 transition-colors duration-300 hover:text-neutral-950"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <DownloadCvButton size="compact" className="max-md:px-2.5 max-md:py-2 max-md:text-xs" />
        </div>
      </div>

      {!reduce && (
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="absolute inset-x-0 -bottom-px h-px origin-left bg-neutral-950"
        />
      )}
    </motion.header>
  );
}
