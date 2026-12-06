"use client";

import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { useRef, useState } from "react";

import { DownloadCvButton } from "@/components/portfolio/download-cv-button";
import { easeOutExpo, pagePadding, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "#contact" },
];

export function CaseStudyHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const [stuck, setStuck] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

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
          "font-mono mx-auto flex h-5 w-full max-w-[1729px] items-center justify-between gap-6 text-base/5",
          pagePadding,
          "pr-[clamp(1.5rem,4.844vw,5.234375rem)]"
        )}
      >
        <Link
          href="/"
          className="shrink-0 text-neutral-700 transition-colors duration-300 hover:text-neutral-950"
        >
          {site.name.split(" ")[0]}
        </Link>

        <div className="flex items-center gap-[clamp(1rem,3.24vw,3.5rem)]">
          <nav aria-label="Primary">
            <ul className="flex items-center gap-[clamp(1rem,3.24vw,3.5rem)] whitespace-nowrap">
              {links.map((link) => (
                <li key={link.label} className={cn(link.label !== "Contact" && "hidden md:block")}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 transition-colors duration-300 hover:text-neutral-950"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.2 }}
          >
            <DownloadCvButton size="compact" />
          </motion.div>
        </div>
      </div>

      {!reduce && (
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className={cn(
            "absolute inset-x-0 -bottom-px h-px origin-left bg-neutral-950 transition-opacity duration-500",
            stuck ? "opacity-100" : "opacity-0"
          )}
        />
      )}
    </motion.header>
  );
}
