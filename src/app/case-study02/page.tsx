import type { Metadata } from "next";
import Image from "next/image";

import {
  AnnotatedScreens,
  type ArrowSpec,
  type ShowcaseGroup,
} from "@/components/case-study/annotated-screens";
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
import { Reveal } from "@/components/portfolio/reveal";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { pagePadding } from "@/lib/site";
import { cn } from "@/lib/utils";

const caseStudy02Title = "A self-serve B2B ordering ecosystem around an asynchronous ERP";
const caseStudy02Description =
  "Case study: designing Yara's Dealer Ordering System inside the YaraConnect app, on top of a one-way SunSystems ERP.";

export const metadata: Metadata = {
  title: caseStudy02Title,
  description: caseStudy02Description,
  openGraph: {
    type: "article",
    title: caseStudy02Title,
    description: caseStudy02Description,
    url: "/case-study02",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Vijay Kumar — Lead Product Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: caseStudy02Title,
    description: caseStudy02Description,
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
const bodyText = "text-base/[1.55] text-neutral-500 lg:text-lg/[1.55]";
const yellow = "bg-[oklch(84.6%_0.157_92.2)]";

const overview = [
  { label: "Role", value: "Lead Product Designer" },
  { label: "Company", value: "Yara Digital Farming" },
  {
    label: "Surfaces",
    value: "YaraConnect dealer app,\nAdmin Portal,\nSunSystems (ERP) hand-off",
  },
  {
    label: "Markets",
    value: "Thailand first build.\nKenya, India as-is\njourney mapped",
  },
  { label: "Timeline", value: "Walkthrough Apr 2025,\npilot release Sept 2025" },
];

const goals = [
  { goal: "Cut license cost", measure: "71 Repsly licenses retired, about USD 21k a year" },
  {
    goal: "Better ordering experience",
    measure: "Dealer satisfaction from 7 to 8 out of 10 or higher",
  },
  { goal: "Adoption", measure: "50% of dealers ordering through DOS within two months" },
  { goal: "Engagement", measure: "20% more active dealers on YaraConnect" },
  { goal: "Reach", measure: "Dealers with an online shop: 90 to 110 of 125" },
];

const img = (name: string) => `/images/case-study-02/${name}.png`;

// Coordinates below are Paper pixels within each composition.
const catalogGroups: ShowcaseGroup[] = [
  {
    notes: [
      {
        text: "I separated the catalog into two primary tabs: Floor Load (individual bags/bottles,\nrepresenting 90% of Thai orders) and Sling.",
        x: 86.7,
        y: 12,
        textWidth: 265,
      },
    ],
    screens: [
      { src: img("floor-load-1"), alt: "Floor Load catalog tab", x: 86.7, y: 152, width: 247, height: 549 },
      {
        src: img("floor-load-2"),
        alt: "Floor Load product detail",
        x: 376.7,
        y: 152,
        width: 247,
        height: 549,
        className: "border-t border-neutral-400",
      },
    ],
  },
  {
    notes: [
      {
        text: "Sling (large nylon carriers holding multiple bags, typically 2MT).",
        x: 751.7,
        y: 0,
        textWidth: 217,
      },
      {
        text: "Quantity Constraints: Increments were hardcoded to match physical packaging. For example, 25kg bags step by 0.025 MT, 50kg bags by 0.05 MT, and NPK slings by 2 MT.",
        x: 1076.7,
        y: 0,
        textWidth: 254,
      },
    ],
    screens: [
      { src: img("sling-1"), alt: "Sling catalog tab", x: 751.7, y: 152, width: 247, height: 549 },
      { src: img("sling-2"), alt: "Sling quantity stepper", x: 1055.7, y: 152, width: 247, height: 549 },
    ],
  },
];

const catalogArrows: ArrowSpec[] = [
  {
    viewBox: "0 -0.075 82.803 147.004",
    width: 82.794,
    height: 147,
    x: 123.696,
    y: 250.001,
    rotate: 162.23,
    paths: [
      {
        transform: "translate(76.25 0)",
        d: "M-40.569 34.394C-41.904 27.835-45.664 22.01-46.725 15.408-47.578 10.884-43.632 8.078-40.093 6.229-37.49 4.519-34.942 2.733-32.393 0.948-31.804 0.353-30.981-0.015-30.108 0-27.903 0.005-26.401 2.453-27.32 4.422-28.423 6.341-30.773 7.155-32.425 8.554-43.588 15.815-41.258 12.661-36.994 24.898-36.051 27.515-35.222 30.154-34.528 32.847-33.559 36.762-39.495 38.327-40.569 34.394Z",
      },
      {
        transform: "translate(0 28.7)",
        d: "M4.177 117.844C1.503 117.048-1.609 113.874 0.96 111.298 3.894 108.696 5.253 112.666 8.205 112.086 18.087 112.33 27.123 108.809 36.142 105.379 48.99 101.119 62.519 94.999 68.785 82.258 73.558 73.468 74.4 63.355 75.937 53.648 78.775 36.376 75.39 18.672 63.055 5.688 57.662-0.469 51.596-6.673 43.893-9.83 40.754-11.565 33.421-10.233 34.358-15.539 35.395-18.862 39.121-17.442 41.597-16.92 51.315-14.984 58.914-7.885 65.523-0.947 81.88 15.742 85.73 36.027 81.544 58.458 80.013 68.45 78.522 78.752 72.963 87.443 66.436 99.002 54.109 105.746 41.862 109.887 29.824 114.281 17.268 119.979 4.177 117.844Z",
      },
    ],
  },
  {
    viewBox: "193.822 217.003 162.786 263.005",
    width: 162.776,
    height: 263,
    x: 1207.704,
    y: 159.999,
    rotate: 338.76,
    paths: [
      {
        transform: "translate(11.97 0)",
        d: "M186.177 471.804C183.123 467.47 198.745 461.215 201.744 458.903 221.47 448.733 240.947 437.89 258.977 424.889 280.654 407.533 313.945 365.102 304.077 335.944 294.624 344.16 253.48 360.497 244.046 349.423 238.897 343.237 243.217 334.857 247.852 329.751 261.319 314.396 294.356 305.571 306.132 327.115 331.962 301.791 341.189 263.458 338.436 228.247 338.903 224.702 335.372 217.929 340.186 216.734 341.673 216.638 342.897 217.783 343.033 219.236 347.873 259.206 338.765 303.922 308.49 332.239 320.842 364.239 288.258 406.305 265.427 426.614 247.505 440.384 227.615 451.5 207.578 461.858 201.463 465.034 195.521 468.541 189.894 472.526 188.713 473.368 186.986 472.996 186.177 471.804ZM253.817 347.936C270.788 346.237 288.367 341.38 302.016 330.767 294.566 314.652 273.571 319.159 260.854 325.811 253.903 329.043 237.967 346.736 253.817 347.936Z",
      },
      {
        transform: "translate(0 708.37)",
        d: "M213.276-228.91C207.012-232.261 193.516-232.29 193.799-241.659 195.498-245.254 196.047-255.998 200.09-256.61 206.498-256.591 199.122-244.254 199.046-240.552 202.326-236.129 219.03-236.218 216.867-230.11 216.206-228.78 214.567-228.282 213.276-228.91Z",
      },
    ],
  },
];

const cartGroups: ShowcaseGroup[] = [
  {
    notes: [
      {
        text: "Truck-Sequence Cart: The warehouse loads trucks in the exact order the items are listed. I designed the cart to function as a loading sequence, allowing dealers to manually shuffle line items so products meant for the back of the truck are loaded first. Truck license plates are prefilled from the previous order to reduce friction.",
        x: 431.75,
        y: 0,
        textWidth: 481,
        padding: 10,
        centered: true,
        arrowBelow: {
          viewBox: "92 240.274 38 99.471",
          width: 38,
          height: 99.463,
          paths: [
            {
              transform: "translate(7.78 0)",
              d: "M86.626 339.907C84.327 337.865 87.301 335.62 88.793 334.191 91.462 331.786 93.545 328.858 95.739 326.04 100.056 320.78 103.62 314.989 106.889 309.04 110.717 303.18 112.589 296.293 113.023 289.356 107.277 294.015 97.2 298.935 91.221 292.179 88.384 288.8 87.503 283.452 89.989 279.654 94.533 272.582 111.823 267.358 116.015 276.968 120.25 264.915 116.976 256.293 113.393 244.735 113.084 243.631 112.579 242.568 112.379 241.444 112.112 239.1 115.408 238.053 116.558 240.121 119.116 248.326 122.334 256.637 122.629 265.315 122.261 271.814 120.885 278.673 117.641 284.375 117.737 291.177 116.812 298.099 114.269 304.444 110.799 312.03 106.351 319.247 101.434 325.996 97.862 330.698 94.303 335.401 89.899 339.373 89.222 340.481 87.62 340.702 86.626 339.907ZM98.888 291.026C104.408 290.539 109.433 287.143 113.056 283.122 112.698 280.801 112.246 277.441 109.682 276.592 109.718 276.6 109.754 276.608 109.789 276.616 109.844 276.636 109.9 276.656 109.955 276.676 103.996 275.466 96.348 277.474 93.252 283.029 92.202 286.654 94.7 291.444 98.888 291.026Z",
            },
            {
              transform: "translate(0 284.88)",
              d: "M93.004 54.896C90.906 54.095 91.316 51.709 91.798 49.991 92.573 46.378 93.306 42.759 93.902 39.113 94.369 37.34 94.03 35.388 94.65 33.694 95.606 32.013 98.316 32.434 98.739 34.314 98.855 39.965 97.145 45.565 96.125 51.106 101.041 51.645 106.036 50.433 110.885 49.805 111.504 49.684 112.107 49.712 112.658 50.045 114.326 50.957 113.939 53.759 112.035 54.115 109.69 54.533 107.328 54.859 104.965 55.159 101.028 55.623 96.816 56.319 93.004 54.896Z",
            },
          ],
        },
      },
    ],
    screens: [
      { src: img("cart-1"), alt: "Cart as a truck loading sequence", x: 0, y: 273, width: 280, height: 624 },
      { src: img("cart-2"), alt: "Reordering cart line items", x: 338, y: 273, width: 272, height: 606 },
      { src: img("cart-3"), alt: "Prefilled truck license plate", x: 668, y: 273, width: 270, height: 599 },
      { src: img("cart-4"), alt: "Order review before submitting", x: 996, y: 273, width: 270, height: 599 },
    ],
  },
];

const statusGroups: ShowcaseGroup[] = [
  {
    notes: [
      {
        text: "I stripped the status model down to three honest states: Pending (submitted via YC), Fulfilled (fully invoiced in the daily ERP report), and Cancelled.",
        x: 147,
        y: 0,
        textWidth: 314,
        centered: true,
      },
    ],
    screens: [
      { src: img("status-1"), alt: "Orders list with Pending status", x: 0, y: 181, width: 328, height: 582 },
      { src: img("status-2"), alt: "Order marked Fulfilled", x: 369, y: 181, width: 328, height: 582 },
      { src: img("status-3"), alt: "Order marked Cancelled", x: 738, y: 181, width: 327, height: 581 },
    ],
  },
];

const statusArrows: ArrowSpec[] = [
  {
    viewBox: "-0.071 112.084 69.463 82",
    width: 69.458,
    height: 82,
    x: 570,
    y: 84,
    rotate: 90,
    paths: [
      {
        transform: "translate(0 28.97)",
        d: "M3.802 164.449C-3.289 158.047 1.196 135.921 3.997 127.602 11.994 104.715 38.961 89.181 62.267 97.592 63.742 98.109 65.207 98.723 66.573 99.487 70.477 101.571 67.517 107.569 63.527 105.595 62.102 104.799 60.579 104.193 59.018 103.733 48.252 100.836 42.552 101.722 32.336 105.961 18.448 112.353 9.398 126.253 7.58 141.332 6.872 146.969 6.485 152.807 7.654 158.405 8.592 159.967 9.861 161.676 8.515 163.531 7.494 165.053 5.299 165.526 3.802 164.449Z",
      },
      {
        transform: "translate(113.46 0)",
        d: "M-63.986 148.304C-65.183 146.929-65.093 144.674-63.674 143.483-60.678 140.918-57.874 138.139-55.023 135.412-53.709 133.859-51.7 132.382-51.284 130.331-53.574 127.001-56.375 124.032-59.628 121.643-61.271 120.373-63.076 119.308-64.678 117.997-67.615 115.461-64.36 110.609-60.91 112.381-55.276 116.111-49.796 120.379-45.952 126.077-41.452 132.169-48.159 138.371-52.402 142.346-55.591 144.589-59.763 152.186-63.986 148.304Z",
      },
    ],
  },
];

const messagingGroups: ShowcaseGroup[] = [
  {
    notes: [
      {
        text: "I removed the ability to edit a submitted order entirely. Instead, I designed a two-way messaging module appended to every individual order. Dealers can send text and image attachments (up to 5MB) directly to customer support (ADMIN).",
        x: 928,
        y: 0,
        textWidth: 275,
      },
    ],
    screens: [
      {
        src: img("support-desktop"),
        alt: "Admin portal order conversation",
        x: 0,
        y: 0,
        width: 850,
        height: 642,
        wide: true,
      },
      { src: img("support-phone-1"), alt: "Dealer order messages", x: 645, y: 219, width: 283, height: 616 },
      { src: img("support-phone-2"), alt: "Sending an image attachment", x: 836, y: 351, width: 262, height: 582 },
    ],
  },
];

const messagingArrows: ArrowSpec[] = [
  {
    viewBox: "78.522 43.505 183.005 101.395",
    width: 183,
    height: 101.387,
    x: 1102.004,
    y: 359.999,
    rotate: 261.17,
    paths: [
      {
        transform: "matrix(1 0 0 -1 0.001 83.129)",
        d: "M93.465 40.326C86.562 39.743 86.404 31.188 84.593 26.013 83.032 20.356 81.473 14.703 79.924 9.044 79.469 7.396 78.905 5.709 78.738 4.003 78.522-0.98 86.136-1.423 86.473 3.597 86.468 3.541 86.462 3.485 86.456 3.431 86.454 3.419 86.451 3.406 86.44 3.253 89.007 12.957 91.604 22.669 94.466 32.289 100.542 30.076 121.466 5.032 126.389 13.107 127.532 14.939 126.934 17.338 125.174 18.508 119.29 22.11 113.748 26.154 108.789 30.99 104.218 34.644 99.752 40.299 93.465 40.326Z",
      },
      {
        transform: "matrix(1 0 0 -1 25.778 211.36)",
        d: "M66.999 164.169C65.418 163.277 64.977 160.554 65.583 159.254 66.858 154.547 68.525 149.964 70.096 145.352 77.604 124.765 88.062 104.294 103.737 88.852 113.846 79.307 126.613 73.35 139.756 69.379 153.705 63.15 172.282 65.359 179.332 80.586 189.047 76.738 199.703 76.818 208.991 81.863 218.304 86.122 226.346 93.003 230.939 102.339 232.338 106.397 239.076 112.088 234.239 115.803 232.46 116.935 230.002 116.389 228.89 114.576 224.815 108.064 222.032 100.437 216 95.408 206.033 87.437 193.867 82.579 181.561 88.085 183.176 100.48 183.146 116.077 172.01 124.074 163.35 129.745 151.246 133.051 141.764 127.577 128.079 119.812 135.772 102.963 145.009 94.868 152.029 87.184 162.706 86.536 171.865 83.023 162.768 67.562 144.742 75.664 131.761 80.452 114.936 86.685 101.933 99.702 93.063 115.163 84.794 128.24 78.795 142.617 74.23 157.4 76.56 161.192 70.588 166.82 66.999 164.169ZM153.628 122.553C173.016 120.442 176.148 107.871 174.079 90.53 167.398 93.397 159.684 93.659 153.58 97.799 143.532 104.923 133.873 122.435 153.628 122.553Z",
      },
    ],
  },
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

export default function CaseStudyPage() {
  return (
    <div className="flex flex-1 flex-col overflow-x-clip">
      <CaseStudyHeader />

      <main className={cn(container, "flex-1")}>
        <Stagger
          onMount
          delay={0.15}
          step={0.12}
          className="mt-7 flex flex-col items-center gap-[11px] text-center lg:mt-[38px]"
        >
          <StaggerItem>
            <FloatingParallax>
              <Image
                src={img("hero")}
                alt="Illustration of Yara's fertilizer supply chain, from warehouse and trucks to dealers"
                width={678}
                height={452}
                sizes="(min-width: 768px) 678px, 90vw"
                preload
                className="block h-auto w-[min(678px,90vw)]"
              />
            </FloatingParallax>
          </StaggerItem>
          <div className="flex flex-col items-center gap-10">
            <StaggerItem>
              <p className="font-mono text-lg/[22px] text-neutral-700 lg:text-2xl/[30px]">
                All markets
              </p>
            </StaggerItem>
            <h1 className="font-display text-[clamp(2rem,3.47vw,3.75rem)] leading-[1.15] font-medium tracking-[-0.03em] text-neutral-700">
              <WordReveal
                lines={[
                  "Architecting a self-serve",
                  "B2B ordering ecosystem around",
                  "an asynchronous ERP",
                ]}
              />
            </h1>
            <StaggerItem>
              <p className={cn("max-w-[1108px]", bodyText)}>
                I designed Yara&rsquo;s Dealer Ordering System, which moves fertilizer orders
                out of Repsly, a field-sales tool, and into the YaraConnect app dealers
                already use, and keeps them honest about an order&rsquo;s status when the
                SunSystems ERP stays silent.
              </p>
            </StaggerItem>
          </div>
        </Stagger>

        <DrawRule className="mt-14 lg:mt-[79px]" />

        <Stagger
          step={0.08}
          className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 text-sm/5 sm:grid-cols-3 lg:mt-[46px] lg:text-base/5 xl:flex xl:h-[113px] xl:justify-center xl:gap-x-[89px]"
        >
          {overview.map((item) => (
            <StaggerItem key={item.label}>
              <dl className="flex flex-col gap-[13px]">
                <dt className="font-mono text-neutral-400">{item.label}</dt>
                <dd className="font-mono whitespace-pre-line text-neutral-600">{item.value}</dd>
              </dl>
            </StaggerItem>
          ))}
        </Stagger>

        <DrawRule className="mt-10 lg:mt-[46px]" />

        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-[87px] lg:grid-cols-[repeat(2,minmax(0,685px))] lg:justify-center lg:gap-x-[110px]">
          <Reveal>
            <h2 className={sectionTitle}>The business challenge</h2>
            <div className={cn("mt-[29px] flex flex-col gap-[22px]", bodyText)}>
              <p>
                Yara&rsquo;s customer support and finance teams were overwhelmed by a highly
                manual, disconnected ordering process. Dealers in Thailand and Kenya were
                placing orders through Repsly, a field-sales application not designed for
                self-serve e-commerce.
              </p>
              <p>
                Because the backend ERP (SunSystems) could not push real-time status updates
                back to Repsly, order visibility was a black hole. Customer support had to
                chase down missing details via WhatsApp, manually verify stock, and
                communicate order IDs back to drivers. This resulted in five manual handoffs
                across four teams for a single order.
              </p>
              <p>
                The business mandate was to migrate 125 dealers in Thailand to a custom-built
                Dealer Ordering System (DOS) inside the existing YaraConnect (YC) app,
                eliminating the $21,300 annual Repsly licensing cost while improving dealer
                satisfaction and platform engagement.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className={sectionTitle}>The technical constraint</h2>
            <div className={cn("mt-[29px] flex flex-col gap-[22px]", bodyText)}>
              <p>
                The most significant design constraint was the architecture of the ERP,
                SunSystems. It acted as a &ldquo;one-way street&rdquo;. Orders could be
                pushed to the ERP in near real-time via an API middleware layer (YAPIE), but
                the ERP could not send status updates back. The only source of truth was a
                static PMQA (Post-Manual Quality Assurance) sales report generated once a day
                at 6:00 PM.
              </p>
              <p>
                As a Lead Product Designer, my challenge was to create a seamless, real-time
                e-commerce experience on the front end by building on the existing YaraConnect
                app, while masking a heavily delayed, asynchronous, and fragile backend.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal
          className={cn(
            "mx-auto mt-20 flex w-full max-w-[1518px] items-center px-6 py-10 lg:mt-[128px] lg:min-h-[394px] lg:px-[43px] lg:py-[34px]",
            yellow
          )}
        >
          <Stagger
            delay={0.2}
            step={0.08}
            className="grid w-full grid-cols-2 gap-x-6 gap-y-6 text-neutral-950 lg:gap-x-[65px] lg:gap-y-[34px]"
          >
            <StaggerItem className="col-span-2 grid grid-cols-subgrid text-xl/[26px] lg:mb-2.5 lg:text-3xl/9">
              <p>Goal</p>
              <p>Measure</p>
            </StaggerItem>
            {goals.map((row) => (
              <StaggerItem
                key={row.goal}
                className="col-span-2 grid grid-cols-subgrid text-sm/5 lg:text-lg/[22px]"
              >
                <p>{row.goal}</p>
                <CountUp value={row.measure} />
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>

        <div className="mx-auto mt-24 flex max-w-[1500px] flex-col gap-24 lg:mt-[200px] lg:gap-[168px]">
          <section aria-labelledby="roles-title">
            <Reveal>
              <h2 id="roles-title" className={cn(sectionTitle, "lg:text-neutral-500")}>
                Understanding current users and roles
              </h2>
            </Reveal>
            <ClipReveal className="group mt-8 lg:mt-[128px] lg:ml-[15.87%] lg:w-[59.53%]">
              <ScrollParallax distance={20}>
                <Image
                  src={img("roles-map")}
                  alt="Role map: YaraConnect connects the new Distributor role to six dealer routes, from Direct Retailer to Non Yara Retailer"
                  width={1786}
                  height={954}
                  sizes="(min-width: 1729px) 893px, (min-width: 1024px) 52vw, 100vw"
                  className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                />
              </ScrollParallax>
            </ClipReveal>
          </section>

          <section aria-labelledby="operation-title">
            <Reveal>
              <h2 id="operation-title" className={cn(sectionTitle, "lg:text-neutral-500")}>
                Understanding the new operating model
              </h2>
            </Reveal>
            <ClipReveal className="group mt-8 overflow-hidden rounded-[10px] lg:mt-[93px] lg:ml-[7.53%] lg:w-[82%]">
              <Image
                src={img("operation-model")}
                alt="YaraConnect system flow between the dealer app, Admin Portal, YAPIE middleware, SunSystems ERP and the daily PMQA report"
                width={2460}
                height={971}
                sizes="(min-width: 1729px) 1230px, (min-width: 1024px) 71vw, 100vw"
                className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
              />
            </ClipReveal>
          </section>
        </div>

        <section aria-labelledby="insights-title" className="mx-auto mt-28 max-w-[1455px] lg:mt-[248px]">
          <Reveal>
            <h2 id="insights-title" className={cn(sectionTitle, "lg:text-neutral-500")}>
              Insights &amp; design decisions
            </h2>
          </Reveal>
          <Reveal
            delay={0.1}
            className={cn("mt-8 max-w-[643px] p-3.5 lg:mt-[39px] lg:pb-px", yellow)}
          >
            <p className="text-lg/[24px] text-neutral-950 lg:text-2xl/[30px]">
              Realigning the UI with Physical Logistics:
              <br />
              Dealers do not think in standard digital &ldquo;shopping carts&rdquo;; they
              think in physical truckloads, metric tonnes (MT), and sling carriers.
            </p>
          </Reveal>
          <AnnotatedScreens
            width={1455}
            height={701}
            groups={catalogGroups}
            arrows={catalogArrows}
            className="mt-14 xl:mt-[102px]"
          />
        </section>

        <AnnotatedScreens
          width={1266}
          height={897}
          groups={cartGroups}
          className="mt-24 xl:mt-[229px]"
        />
        <AnnotatedScreens
          width={1065}
          height={763}
          groups={statusGroups}
          arrows={statusArrows}
          className="mt-24 xl:mt-[188px]"
        />
        <AnnotatedScreens
          width={1219}
          height={933}
          groups={messagingGroups}
          arrows={messagingArrows}
          className="mt-24 xl:mt-[188px]"
        />

        <Reveal className="mt-20 flex flex-wrap justify-center gap-7 lg:mt-[167px]">
          <OutlineButton>See the full flow</OutlineButton>
          <OutlineButton>Download app</OutlineButton>
        </Reveal>
      </main>

      <div className="mt-20 lg:mt-[132px]">
        <SiteFooter />
      </div>
    </div>
  );
}
