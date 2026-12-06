import type { Metadata } from "next";
import { DM_Mono } from "next/font/google";

import { MotionProvider } from "@/components/portfolio/motion-provider";
import "./globals.css";

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Vijay Kumar — Product Designer",
  description:
    "Lead Product Designer for enterprise B2B and complex workflows. 15 years of experience, open to senior and lead product design roles.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmMono.variable} h-full antialiased`}>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white font-mono text-neutral-950"
      >
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
