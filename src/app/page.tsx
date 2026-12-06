import { About } from "@/components/portfolio/about";
import { Hero } from "@/components/portfolio/hero";
import { SelectedWorks } from "@/components/portfolio/selected-works";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col overflow-x-clip">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <SelectedWorks />
        <About />
      </main>
      <SiteFooter />
    </div>
  );
}
