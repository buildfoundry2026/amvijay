import type { Metadata } from "next";
import Image from "next/image";

import { CaseStudyHeader } from "@/components/case-study/case-study-header";
import {
  ClipReveal,
  CountUp,
  DrawRule,
  FloatingParallax,
  ScrollParallax,
  Stagger,
  StaggerItem,
  WordReveal,
} from "@/components/case-study/motion";
import { UserJourney } from "@/components/case-study/user-journey";
import { Reveal } from "@/components/portfolio/reveal";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { pagePadding, sharedOpenGraph } from "@/lib/site";
import { cn } from "@/lib/utils";

const caseStudy01Title = "From a fertilizer catalog to a service-to-sales platform";
const caseStudy01Description =
  "Case study: designing the Farmer Services system across Yara FarmCare, FieldForce, and the Admin Portal.";

export const metadata: Metadata = {
  title: caseStudy01Title,
  description: caseStudy01Description,
  openGraph: {
    ...sharedOpenGraph,
    type: "article",
    title: caseStudy01Title,
    description: caseStudy01Description,
    url: "/case-study01",
  },
  twitter: {
    card: "summary_large_image",
    title: caseStudy01Title,
    description: caseStudy01Description,
    images: ["/opengraph-image"],
  },
};

const container = cn(
  "mx-auto w-full max-w-[1729px]",
  pagePadding,
  "pr-[clamp(1.5rem,4.844vw,5.234375rem)]"
);

const sectionTitle =
  "font-display text-2xl/[30px] font-medium tracking-[-0.02em] text-neutral-700 lg:text-3xl/9";
const bigNumber = "text-5xl/[60px] text-neutral-700 lg:text-6xl/[72px]";

const overview = [
  { label: "Role", value: "Lead Product Designer:\nflows, IA, UI, and copy" },
  {
    label: "Company",
    value: "Yara Digital Farming,\nenterprise agronomy platform,\nThailand first",
  },
  {
    label: "Surfaces",
    value:
      "Yara FarmCare (farmers)\nFieldForce (agronomists)\nAdmin Portal (business teams)",
  },
  { label: "Timeline", value: "4 design sprints\nJan–Mar 2026" },
  {
    label: "Team",
    value: "Product owner,\nBusiness analyst,\nengineering,\ncountry commercial team",
  },
];

const successMetrics = [
  {
    seal: { src: "/images/case-study/seal-arrow.png", width: 75, height: 101 },
    value: "10–15%",
    label: "of FarmCare GMV from services,\nyear-one target share",
  },
  {
    seal: { src: "/images/case-study/seal-leaf.png", width: 76, height: 104 },
    value: "+20%",
    label: "higher purchase value from\nservice users than non-users",
  },
  {
    seal: { src: "/images/case-study/seal-dollar.png", width: 73, height: 98 },
    value: "$268k",
    label: "revenue target from soil health\ntests in 2026, across 260 MT",
  },
  {
    seal: { src: "/images/case-study/seal-smile.png", width: 76, height: 99 },
    value: "2×",
    label: "six-month retention for\nservice users",
  },
];

const userBase = [
  { value: "1M+", label: "farmers on\nFarmCare" },
  { value: "100+", label: "sales agronomists\non FieldForce" },
  { value: "30+", label: "admin users" },
  { value: "60+", label: "senior agronomists" },
];

type Solution = {
  title: string;
  description: string;
  color: string;
  actions: { label: string; href?: string }[];
  imageFirst: boolean;
  /** Space between the image and the text, as padding on the text column. */
  textInset: string;
  textGap: string;
  mockup: {
    src: string;
    alt: string;
    left: string;
    top: string;
    width: string;
    height: string;
    objectPosition: string;
    sizes: string;
  };
};

// Mockup positions are percentages of the 731×484 image block in Paper.
const solutions: Solution[] = [
  {
    title: "FarmCare app",
    description:
      "Farmers find a service, book it with pre-filled details, and see advice and recommended products afterwards.",
    color: "oklch(73.3% 0.105 213.2)",
    actions: [
      { label: "App Store", href: "https://apps.apple.com/in/app/yarafarmcare/id6514303707" },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.yara.farmhealth.production&pcampaignid=web_share",
      },
      { label: "View Figma flow" },
    ],
    imageFirst: true,
    textInset: "lg:pl-[46px]",
    textGap: "gap-5",
    mockup: {
      src: "/images/case-study/farmcare-app.png",
      alt: "FarmCare app, services home screen",
      left: "28.32%",
      top: "9.71%",
      width: "24.35%",
      height: "80.37%",
      objectPosition: "50% 0%",
      sizes: "(min-width: 1024px) 12vw, 25vw",
    },
  },
  {
    title: "FieldForce app",
    description:
      "Agronomists accept, confirm a time, capture photos and notes, recommend products, and complete—one job at a time.",
    color: "oklch(74.2% 0.185 151.2)",
    actions: [
      { label: "App Store", href: "https://apps.apple.com/vn/app/yarafieldforce/id6774108202" },
      { label: "View Figma flow" },
    ],
    imageFirst: false,
    textInset: "lg:pr-[46px]",
    textGap: "gap-[30px]",
    mockup: {
      src: "/images/case-study/fieldforce-app.png",
      alt: "FieldForce app, agronomist job screen",
      left: "37.76%",
      top: "9.09%",
      width: "24.62%",
      height: "81.82%",
      objectPosition: "50% 50%",
      sizes: "(min-width: 1024px) 12vw, 25vw",
    },
  },
  {
    title: "Admin portal",
    description:
      "Admins build the service catalog, choose how each service is fulfilled, assign bookings, and track every status.",
    color: "oklch(59.6% 0.15 294.2)",
    actions: [{ label: "Watch recording" }, { label: "View Figma flow" }],
    imageFirst: true,
    textInset: "lg:pl-[79px] lg:-mr-[33px]",
    textGap: "gap-[30px]",
    mockup: {
      src: "/images/case-study/admin-portal.png",
      alt: "Admin portal, service catalog dashboard",
      left: "24.62%",
      top: "13.02%",
      width: "50.89%",
      height: "73.97%",
      objectPosition: "50% 50%",
      sizes: "(min-width: 1024px) 25vw, 50vw",
    },
  },
];

const fullFlowUrl =
  "https://drive.google.com/file/d/17hdfAciaYb969k7bv7GunR2yFQAkdK8t/view?usp=sharing";

const projectReality = [
  { value: "10", label: "trade-offs\nwith product" },
  { value: "8", label: "with engineering" },
  { value: "15", label: "with business" },
  { value: "4", label: "design sprints" },
];

function OutlineButton({ children, href }: { children: string; href?: string }) {
  return (
    <a
      href={href ?? "#"}
      {...(href && { target: "_blank", rel: "noopener noreferrer" })}
      className="font-mono inline-flex rounded-[7px] p-3 text-sm/[18px] text-neutral-950 outline outline-1 outline-black transition-[background-color,color,transform] duration-300 hover:bg-neutral-950 hover:text-white active:scale-[0.97]"
    >
      {children}
    </a>
  );
}

function Stat({
  value,
  label,
  labelClassName,
}: {
  value: string;
  label: string;
  labelClassName: string;
}) {
  return (
    <div className="flex flex-col gap-[13px]">
      <CountUp value={value} className={bigNumber} />
      <p
        className={cn(
          "font-mono text-lg/[22px] whitespace-pre-line lg:text-2xl/[30px]",
          labelClassName
        )}
      >
        {label}
      </p>
    </div>
  );
}

export default function CaseStudyPage() {
  return (
    <div className="flex flex-1 flex-col overflow-x-clip">
      <CaseStudyHeader />

      <main className={cn(container, "flex-1")}>
        <Stagger
          onMount
          delay={0.15}
          step={0.12}
          className="mt-7 flex flex-col items-center gap-10 text-center lg:mt-[87px]"
        >
          <StaggerItem>
            <FloatingParallax>
              <Image
                src="/images/case-study/hero-two-men-field.png"
                alt="Collage of an agronomist showing a farmer product recommendations on his phone in a Thai rice field"
                width={597}
                height={398}
                sizes="(min-width: 768px) 597px, 90vw"
                preload
                className="block h-auto w-[min(597px,90vw)]"
              />
            </FloatingParallax>
          </StaggerItem>
          <StaggerItem>
            <p className="font-mono text-lg/[22px] text-neutral-700 lg:text-2xl/[30px]">
              Thailand
            </p>
          </StaggerItem>
          <h1 className="font-display text-[clamp(2rem,3.47vw,3.75rem)] leading-[1.15] font-medium tracking-[-0.03em] text-neutral-700">
            <WordReveal lines={["From a fertilizer catalog to a", "service-to-sales platform."]} />
          </h1>
          <StaggerItem>
            <p className="max-w-[1108px] text-base/[1.55] text-neutral-500 lg:text-lg/[1.55]">
              I designed the Farmer Services system across Yara FarmCare, FieldForce, and
              the Admin Portal, so offline agronomist visits now leave a trail from
              request to sale.
            </p>
          </StaggerItem>
        </Stagger>

        <DrawRule className="mt-14 lg:mt-[79px]" />

        <Stagger
          step={0.08}
          className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 text-sm/5 sm:grid-cols-3 lg:mt-[46px] lg:text-base/5 xl:flex xl:justify-center xl:gap-x-[89px]"
        >
          {overview.map((item) => (
            <StaggerItem key={item.label}>
              <dl className="flex flex-col gap-[13px]">
                <dt className="font-mono text-neutral-500">{item.label}</dt>
                <dd className="font-mono whitespace-pre-line text-neutral-600">{item.value}</dd>
              </dl>
            </StaggerItem>
          ))}
        </Stagger>

        <section
          aria-labelledby="metrics-title"
          className="mx-auto mt-24 w-full max-w-[967px] lg:mt-[140px]"
        >
          <Reveal>
            <h2 id="metrics-title" className={cn(sectionTitle, "font-medium")}>
              Success metrics
            </h2>
          </Reveal>
          <Reveal
            delay={0.1}
            className="mt-3.5 flex items-center justify-center bg-[oklch(84.6%_0.157_92.2)] px-6 py-14 lg:h-[685px] lg:p-0"
          >
            <Stagger
              delay={0.25}
              step={0.15}
              className="grid grid-cols-1 gap-x-[61px] gap-y-12 sm:grid-cols-2"
            >
              {successMetrics.map((metric) => (
                <StaggerItem key={metric.value} className="flex flex-col gap-[13px]">
                  <StaggerItem effect="pop" className="w-fit">
                    <Image
                      src={metric.seal.src}
                      alt=""
                      width={metric.seal.width}
                      height={metric.seal.height}
                      sizes={`${metric.seal.width}px`}
                      className="transition-transform duration-500 hover:-rotate-6 hover:scale-110"
                    />
                  </StaggerItem>
                  <CountUp value={metric.value} className={bigNumber} />
                  <p className="text-base/5 whitespace-pre-line text-neutral-950 lg:text-xl/6">
                    {metric.label}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
        </section>

        <div className="mt-20 grid grid-cols-1 gap-12 lg:mt-[161px] lg:min-h-[235px] xl:h-[235px] lg:grid-cols-[repeat(2,minmax(0,685px))] lg:justify-center lg:gap-x-[124px]">
          <Reveal>
            <h2 className={sectionTitle}>The problem</h2>
            <p className="mt-[29px] text-base/[1.55] text-neutral-500 lg:text-lg/[1.55]">
              Agronomist visits and soil tests drove sales, but nobody could prove it.
              Requests arrived over WhatsApp, SMS, and LINE. Results sat in a check-in
              tool with no order data. Of 1,320 free soil tests since 2023, the business
              couldn&apos;t say how many led to a sale.
              <br />
              <br />
              &ldquo;How might we turn every visit and soil test into a trackable step
              toward a sale, without adding admin work in the field?&rdquo;
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className={sectionTitle}>My role</h2>
            <p className="mt-[29px] text-base/[1.55] text-neutral-500 lg:text-lg/[1.55]">
              I led design across the farmer, agronomist, and admin experiences: service
              flows, information architecture, UI, and copy. I worked daily with the
              product owner and business analyst, and with engineering and the Thailand
              commercial team.
            </p>
          </Reveal>
        </div>

        <DrawRule className="mt-16 lg:mt-[88px]" />

        <section aria-labelledby="user-base-title" className="py-16 lg:py-[127px]">
          <Reveal>
            <h2 id="user-base-title" className={sectionTitle}>
              User base
            </h2>
          </Reveal>
          <Stagger
            delay={0.1}
            className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:mt-[54px] lg:flex lg:h-[115px] lg:justify-between"
          >
            {userBase.map((stat) => (
              <StaggerItem key={stat.value}>
                <Stat {...stat} labelClassName="text-neutral-700" />
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        <DrawRule />

        <section aria-labelledby="journey-title" className="mt-16 lg:mt-[69px] lg:pl-[27px]">
          <Reveal>
            <h2 id="journey-title" className={sectionTitle}>
              User journey (high level)
            </h2>
            <p className="mt-[21px] max-w-[685px] text-base/[1.55] text-neutral-500 lg:min-h-[78px] lg:text-lg/[1.55]">
              One catalog that admins configure, one booking lifecycle, and three
              connected apps.
            </p>
          </Reveal>
          <UserJourney />
          <div className="mt-14 flex justify-center lg:mt-[115px]">
            <OutlineButton href={fullFlowUrl}>See the full flow</OutlineButton>
          </div>
        </section>

        <DrawRule className="mt-16 lg:mt-[85px]" />

        <section aria-labelledby="solution-title" className="mt-24 lg:mt-[160px] lg:pl-[59px]">
          <Reveal>
            <h2 id="solution-title" className={sectionTitle}>
              Solution
            </h2>
          </Reveal>
          <div className="mt-10 flex flex-col gap-14 lg:mt-[52px] lg:gap-0">
            {solutions.map((solution) => (
              <div
                key={solution.title}
                className={cn(
                  "grid grid-cols-1 items-center gap-y-8 lg:max-w-[1462px] lg:grid-cols-2"
                )}
              >
                <ClipReveal
                  className={cn(
                    "group relative aspect-731/484 overflow-hidden",
                    !solution.imageFirst && "lg:order-last"
                  )}
                >
                  <div
                    className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    style={{ backgroundColor: solution.color }}
                  />
                  <ScrollParallax
                    className="absolute"
                    style={{
                      left: solution.mockup.left,
                      top: solution.mockup.top,
                      width: solution.mockup.width,
                      height: solution.mockup.height,
                    }}
                  >
                    <div className="relative size-full overflow-hidden rounded-[10px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2">
                      <Image
                        src={solution.mockup.src}
                        alt={solution.mockup.alt}
                        fill
                        sizes={solution.mockup.sizes}
                        className="object-cover"
                        style={{ objectPosition: solution.mockup.objectPosition }}
                      />
                    </div>
                  </ScrollParallax>
                </ClipReveal>
                <Reveal delay={0.1} className={cn("flex flex-col", solution.textGap, solution.textInset)}>
                  <h3 className="text-xl/[26px] text-neutral-500 lg:text-2xl/[30px]">
                    {solution.title}
                  </h3>
                  <p className="max-w-[685px] text-base/[1.55] text-neutral-500 lg:text-lg/[1.55]">
                    {solution.description}
                  </p>
                  <div className="flex flex-wrap gap-5">
                    {solution.actions.map((action) => (
                      <OutlineButton key={action.label} href={action.href}>
                        {action.label}
                      </OutlineButton>
                    ))}
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="reality-title" className="mt-24 lg:mt-[259px]">
          <Reveal>
            <h2 id="reality-title" className={cn(sectionTitle, "font-medium")}>
              Project reality
            </h2>
          </Reveal>
          <Stagger
            delay={0.1}
            className="mt-8 grid max-w-[1503px] grid-cols-2 gap-x-6 gap-y-10 lg:mt-[31px] lg:flex lg:justify-between"
          >
            {projectReality.map((stat) => (
              <StaggerItem key={stat.label}>
                <Stat {...stat} labelClassName="text-neutral-500" />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      </main>

      <div className="mt-20 lg:mt-[104px]">
        <SiteFooter />
      </div>
    </div>
  );
}
