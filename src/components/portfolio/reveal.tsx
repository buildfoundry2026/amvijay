"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { easeOutExpo } from "@/lib/site";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, ease: easeOutExpo, delay }}
    >
      {children}
    </motion.div>
  );
}
