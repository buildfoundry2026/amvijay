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
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "#contact" },
];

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
          "mx-auto flex h-14 w-full max-w-[1729px] items-center justify-between gap-4 text-base/5",
          pagePadding,
          "pr-[clamp(1.5rem,4.844vw,5.234375rem)]"
        )}
      >
        <Link
          href="/"
          className="shrink-0 text-neutral-700 transition-colors duration-300 hover:text-neutral-950"
        >
          {site.name}
        </Link>

        <div className="flex items-center gap-[clamp(0.75rem,2.5vw,3.5rem)]">
          <nav aria-label="Primary">
            <ul className="flex items-center gap-[clamp(0.75rem,2.5vw,3.5rem)] whitespace-nowrap">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-neutral-500 transition-colors duration-300 hover:text-neutral-950"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <DownloadCvButton size="compact" />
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
