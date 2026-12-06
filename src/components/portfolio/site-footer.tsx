import Image from "next/image";

import { Reveal } from "@/components/portfolio/reveal";
import { pagePadding, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const linkClass =
  "font-mono w-fit text-neutral-700 underline-offset-4 transition-colors duration-300 hover:text-neutral-950 hover:underline";

export function SiteFooter() {
  return (
    <footer id="contact" className="w-full bg-neutral-100">
      <Reveal
        className={cn(
          "mx-auto flex w-full max-w-[1729px] flex-col gap-3.5 pt-16 pb-20 text-base/5 lg:pt-[90px] lg:pb-[112px]",
          pagePadding
        )}
      >
        <p className="font-display max-w-[320px] text-lg/[24px] font-medium tracking-[-0.02em] text-neutral-800">
          Hiring for a senior or lead product design role? Let&apos;s talk.
        </p>
        <a href={`mailto:${site.email}`} className={linkClass}>
          {site.email}
        </a>
        <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={linkClass}>
          {site.phone}
        </a>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="w-fit transition-transform duration-300 hover:-translate-y-0.5"
        >
          <Image src="/images/linkedin.png" alt="" width={32} height={32} />
        </a>
      </Reveal>
    </footer>
  );
}
