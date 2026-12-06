"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

import { easeOutExpo, pagePadding } from "@/lib/site";
import { cn } from "@/lib/utils";

type MockupLayer = {
  src: string;
  alt: string;
  left: string;
  top: string;
  width: string;
  height: string;
  objectPosition: string;
  shadow: string;
  lift: string;
};

type Work = {
  id: number;
  category: string;
  duration: string;
  title: string;
  color: string;
  mockup?: MockupLayer[];
  href?: string;
};

// Mockup positions are percentages of the 731×484 card image in the Paper design.
const agronomistMockup: MockupLayer[] = [
  {
    src: "/images/work/agronomist-dashboard.png",
    alt: "Agronomist visit dashboard on desktop",
    left: "17.92%",
    top: "15.08%",
    width: "42%",
    height: "60.95%",
    objectPosition: "50% 50%",
    shadow: "shadow-[-8px_-7px_3px_rgba(0,0,0,0.2)]",
    lift: "group-hover:-translate-y-1.5",
  },
  {
    src: "/images/work/agronomist-phone-1.png",
    alt: "Farmer mobile app, visit summary screen",
    left: "50.21%",
    top: "30.17%",
    width: "16.14%",
    height: "53.51%",
    objectPosition: "50% 0%",
    shadow: "shadow-[-7px_-8px_3px_rgba(0,0,0,0.2)]",
    lift: "group-hover:-translate-y-3",
  },
  {
    src: "/images/work/agronomist-phone-2.png",
    alt: "Farmer mobile app, recommendations screen",
    left: "59.92%",
    top: "39.88%",
    width: "16.14%",
    height: "53.51%",
    objectPosition: "50% 50%",
    shadow: "shadow-[-5px_-4px_3px_rgba(0,0,0,0.2)]",
    lift: "group-hover:-translate-y-4",
  },
];

const dealerMockup: MockupLayer[] = [
  {
    src: "/images/work/dealer-dashboard.png",
    alt: "YaraConnect dealer portal, invoice support thread",
    left: "18.02%",
    top: "17.15%",
    width: "53.63%",
    height: "61.16%",
    objectPosition: "50% 50%",
    shadow: "shadow-[-7px_-6px_3px_rgba(0,0,0,0.2)]",
    lift: "group-hover:-translate-y-1.5",
  },
  {
    src: "/images/work/dealer-phone.png",
    alt: "Dealer mobile app, order details screen",
    left: "63.44%",
    top: "30.17%",
    width: "17.92%",
    height: "58.68%",
    objectPosition: "50% 50%",
    shadow: "shadow-[-4px_-2px_3px_rgba(0,0,0,0.2)]",
    lift: "group-hover:-translate-y-3",
  },
];

const works: Work[] = [
  {
    id: 0,
    category: "Yara · FarmCare / FieldForce",
    duration: "90 sec",
    title: "Making the agronomist visit measurable",
    color: "oklch(73.3% 0.105 213.2)",
    mockup: agronomistMockup,
    href: "/case-study01",
  },
  {
    id: 1,
    category: "Yara · Dealer Ordering System",
    duration: "1 min",
    title: "Architecting a self-serve B2B ordering ecosystem",
    color: "oklch(84.6% 0.157 92.2)",
    mockup: dealerMockup,
    href: "/case-study02",
  },
];

export function SelectedWorks() {
  return (
    <section
      id="work"
      aria-labelledby="selected-works-title"
      className={cn(
        "mx-auto w-full max-w-[1729px] pt-24 lg:pt-[236px]",
        pagePadding,
        "pr-[clamp(1.5rem,4.844vw,5.234375rem)]"
      )}
    >
      <motion.h2
        id="selected-works-title"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 0.8, ease: easeOutExpo }}
        className="font-display text-[clamp(2.125rem,3.47vw,3.75rem)] leading-[1.15] font-medium tracking-[-0.03em] text-neutral-300"
      >
        Selected works
      </motion.h2>

      <ul className="mt-8 grid grid-cols-1 gap-x-[clamp(1.5rem,5.147vw,5.5625rem)] gap-y-14 sm:grid-cols-2 lg:mt-[45px] lg:gap-y-[61px]">
        {works.map((work, index) => (
          <motion.li
            key={work.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{
              duration: 0.9,
              ease: easeOutExpo,
              delay: (index % 2) * 0.1,
            }}
          >
            {work.href ? (
              <Link href={work.href} className="block">
                <WorkCard work={work} />
              </Link>
            ) : (
              <WorkCard work={work} />
            )}
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

function WorkCard({ work }: { work: Work }) {
  return (
    <article className="group cursor-pointer">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-base/5 text-neutral-700">{work.category}</p>
        <span className="font-mono flex h-5 w-[61px] shrink-0 items-center justify-center rounded-full text-xs/4 text-neutral-500 outline outline-1 outline-neutral-200">
          {work.duration}
        </span>
      </div>
      <h3 className="font-display mt-[3px] text-xl/6 font-medium tracking-[-0.02em] text-neutral-700 transition-colors duration-300 group-hover:text-neutral-950">
        {work.title}
      </h3>
      <div className="mt-[25px] aspect-731/484 overflow-hidden">
        <div
          className="relative size-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          style={{ backgroundColor: work.color }}
        >
          {work.mockup?.map((layer) => (
            <div
              key={layer.src}
              className={cn(
                "absolute overflow-hidden rounded-[10px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                layer.shadow,
                layer.lift
              )}
              style={{
                left: layer.left,
                top: layer.top,
                width: layer.width,
                height: layer.height,
              }}
            >
              <Image
                src={layer.src}
                alt={layer.alt}
                fill
                sizes="(min-width: 640px) 20vw, 45vw"
                className="object-cover"
                style={{ objectPosition: layer.objectPosition }}
              />
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
