import Image from "next/image";
import type { CSSProperties } from "react";

import { Reveal } from "@/components/portfolio/reveal";

type JourneyStep = {
  caption: string;
  image: { src: string; alt: string; width: number; height: number; offsetX: number };
  circle: { width: number; height: number };
  /** Distance from the illustration's top edge to the top of the grey circle. */
  circleOffset: number;
  /** Circle centre as a share of the 1527px-wide journey canvas in Paper. */
  left: string;
  top: number;
};

const steps: JourneyStep[] = [
  {
    caption: "Farmer books a\nservice in FarmCare",
    image: {
      src: "/images/case-study/journey-farmer.png",
      alt: "Farmer holding a phone",
      width: 115,
      height: 198,
      offsetX: 32.5,
    },
    circle: { width: 156, height: 157 },
    circleOffset: 68,
    left: "6.75%",
    top: 124,
  },
  {
    caption: "Admin reviews the request\nand assigns a\nsales agronomist",
    image: {
      src: "/images/case-study/journey-admin.png",
      alt: "Admin working on a laptop",
      width: 192,
      height: 192,
      offsetX: 3,
    },
    circle: { width: 133, height: 133 },
    circleOffset: 26,
    left: "36.08%",
    top: 19,
  },
  {
    caption: "Agronomist confirms\nthe schedule\nin FieldForce",
    image: {
      src: "/images/case-study/journey-agronomist.png",
      alt: "Agronomist checking a phone",
      width: 178,
      height: 178,
      offsetX: 6,
    },
    circle: { width: 133, height: 133 },
    circleOffset: 67,
    left: "62.15%",
    top: 125,
  },
  {
    caption:
      "Agronomist visits,\nrecords advice and\nproduct picks, and\ncompletes the booking",
    image: {
      src: "/images/case-study/journey-visit.png",
      alt: "Agronomist advising a farmer in the field",
      width: 166,
      height: 166,
      offsetX: 2.5,
    },
    circle: { width: 133, height: 133 },
    circleOffset: 45,
    left: "87.52%",
    top: 0,
  },
];

export function UserJourney() {
  return (
    <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-14 sm:grid-cols-4 lg:mt-[104px] xl:relative xl:block xl:h-[423px]">
      {steps.map((step, index) => (
        <div
          key={step.image.src}
          className="flex justify-center xl:absolute xl:top-(--step-top) xl:left-(--step-left) xl:-translate-x-1/2"
          style={
            {
              "--step-top": `${step.top}px`,
              "--step-left": step.left,
            } as CSSProperties
          }
        >
          <Reveal delay={index * 0.12}>
            <figure
              className="group relative flex flex-col items-center"
              style={{ paddingTop: step.circleOffset }}
            >
              <span
                aria-hidden
                className="block shrink-0 rounded-full bg-[#DDDDDD]"
                style={{ width: step.circle.width, height: step.circle.height }}
              />
              <Image
                src={step.image.src}
                alt={step.image.alt}
                width={step.image.width}
                height={step.image.height}
                sizes={`${step.image.width}px`}
                className="absolute top-0 left-1/2 max-w-none object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2"
                style={{
                  width: step.image.width,
                  height: step.image.height,
                  marginLeft: step.image.offsetX - step.image.width / 2,
                }}
              />
              <figcaption className="font-mono mt-[30px] text-center text-sm/[18px] whitespace-pre-line text-neutral-500 sm:text-lg/[22px]">
                {step.caption}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      ))}
    </div>
  );
}
