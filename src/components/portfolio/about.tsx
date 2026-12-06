import { CareerTimeline } from "@/components/portfolio/career-timeline";
import { Reveal } from "@/components/portfolio/reveal";
import { pagePadding, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className={cn(
        "mx-auto w-full max-w-[1729px] pt-24 pb-24 lg:pt-[168px] lg:pb-[71px]",
        pagePadding
      )}
    >
      <div className="flex max-w-[1035px] flex-col items-start gap-8 lg:gap-[41px]">
        <Reveal>
          <h2
            id="about-title"
            className="font-display text-[clamp(2.125rem,3.47vw,3.75rem)] leading-[1.15] font-medium tracking-[-0.03em] text-neutral-300"
          >
            About
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="font-mono text-base/5 text-neutral-500">
            {site.role}
            <br />
            {site.availability}
            <br />
            specializing in B2B SaaS / Mobile Consumer Apps / Telecom / Retail /
            Industrial print and agritech
          </p>
        </Reveal>

        <Reveal
          delay={0.16}
          className="max-w-[994px] text-base/[1.55] text-neutral-500 lg:min-h-[200px] lg:text-lg/[1.55]"
        >
          <p>
            In 2011 I made logos and campaign screens. By 2014 I saw that visual
            design falls flat if the underlying flow is broken, so I went deep
            into product. Fifteen years later I don&apos;t separate visual craft
            from product thinking.
          </p>
        </Reveal>
      </div>

      <div className="mt-20 lg:mt-[137px]">
        <CareerTimeline />
      </div>
    </section>
  );
}
