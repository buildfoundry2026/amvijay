export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://vijay.konduru.workers.dev";

export const site = {
  name: "Vijay Kumar",
  greeting: "Hi, I'm Vijay.",
  role: "Lead Product Designer · Enterprise B2B and complex workflows",
  availability: "15 years · Open to senior and lead product design roles",
  description:
    "Lead Product Designer for enterprise B2B and complex workflows. 15 years of experience, open to senior and lead product design roles.",
  email: "amvijaykonduru@gmail.com",
  phone: "+91 7204715510",
  linkedin: "https://www.linkedin.com/in/vijay-kumar-7050a7a4/",
  cv: {
    href: "/files/vijay-kumar-cv.pdf",
    fileName: "Vijay-Kumar-CV.pdf",
  },
} as const;

// A page's `openGraph` replaces the layout's instead of merging, so spread this into each.
export const sharedOpenGraph = {
  siteName: site.name,
  locale: "en_IN",
  images: [
    {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: "Vijay Kumar — Lead Product Designer",
    },
  ],
};

export const pagePadding = "px-[clamp(1.5rem,5.44vw,5.875rem)]";

export const easeOutExpo = [0.22, 1, 0.36, 1] as const;
