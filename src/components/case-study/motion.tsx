"use client";

import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

import { easeOutExpo } from "@/lib/site";
import { cn } from "@/lib/utils";

const inViewOnce = { once: true, margin: "0px 0px -12% 0px" } as const;

export function Stagger({
  children,
  className,
  delay = 0,
  step = 0.1,
  onMount = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  step?: number;
  /** Animate on page load instead of when scrolled into view. */
  onMount?: boolean;
}) {
  const variants = {
    hidden: {},
    show: { transition: { delayChildren: delay, staggerChildren: step } },
  };
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      {...(onMount
        ? { animate: "show" }
        : { whileInView: "show", viewport: inViewOnce })}
    >
      {children}
    </motion.div>
  );
}

type ItemEffect = "rise" | "pop";

const itemVariants = {
  rise: {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOutExpo } },
  },
  pop: {
    hidden: { opacity: 0, scale: 0.6, rotate: -14 },
    show: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { type: "spring", stiffness: 260, damping: 16 },
    },
  },
} as const;

export function StaggerItem({
  children,
  className,
  effect = "rise",
}: {
  children: ReactNode;
  className?: string;
  effect?: ItemEffect;
}) {
  return (
    <motion.div className={className} variants={itemVariants[effect]}>
      {children}
    </motion.div>
  );
}

export function WordReveal({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <motion.span
      className={className}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
    >
      {lines.map((line, lineIndex) => (
        <span key={line}>
          {line.split(" ").map((word, wordIndex) => {
            return (
              <span
                key={`${lineIndex}-${wordIndex}`}
                className="-mb-[0.08em] inline-block overflow-hidden pb-[0.08em] align-bottom"
              >
                <motion.span
                  className="inline-block"
                  variants={{
                    hidden: { y: "105%" },
                    show: { y: "0%", transition: { duration: 0.9, ease: easeOutExpo } },
                  }}
                >
                  {word}
                </motion.span>
                {"\u00a0"}
              </span>
            );
          })}
          {lineIndex < lines.length - 1 && <br className="hidden sm:inline" />}
        </span>
      ))}
    </motion.span>
  );
}

export function FloatingParallax({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.94]);

  return (
    <motion.div ref={ref} style={{ y, scale }} className={className}>
      <motion.div
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function DrawRule({ className }: { className?: string }) {
  return (
    <motion.div
      aria-hidden
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={inViewOnce}
      transition={{ duration: 1.2, ease: easeOutExpo }}
      className={cn("h-2 w-full origin-left bg-neutral-200 lg:h-[13px]", className)}
    />
  );
}

export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, inViewOnce);
  const reduce = useReducedMotion();
  const parts = value.split(/(\d+)/);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const numbers = [...el.querySelectorAll<HTMLSpanElement>("[data-count]")];
    if (!inView) {
      numbers.forEach((n) => (n.textContent = "0"));
      return;
    }
    const controls = animate(0, 1, {
      duration: 1.6,
      ease: easeOutExpo,
      onUpdate: (progress) =>
        numbers.forEach((n) => {
          n.textContent = String(Math.round(Number(n.dataset.count) * progress));
        }),
    });
    return () => controls.stop();
  }, [inView, reduce]);

  return (
    <p ref={ref} className={cn("tabular-nums", className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden>
        {parts.map((part, index) =>
          /^\d+$/.test(part) ? (
            <span key={index} data-count={part}>
              {part}
            </span>
          ) : (
            <span key={index}>{part}</span>
          )
        )}
      </span>
    </p>
  );
}

export function ClipReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(14% 6% 14% 6%)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={inViewOnce}
      transition={{ duration: 1.1, ease: easeOutExpo }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollParallax({
  children,
  className,
  style,
  distance = 28,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const raw = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [distance, -distance]);
  const y = useSpring(raw, { stiffness: 120, damping: 24, mass: 0.4 });

  return (
    <motion.div ref={ref} className={className} style={{ ...style, y }}>
      {children}
    </motion.div>
  );
}
