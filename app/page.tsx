import { HeroSection } from "@/components/hero/hero-section";
import { ContactSection } from "@/components/contact/contact-section";
import { Journey } from "@/components/journey/journey";
import { SiteNavigation } from "@/components/navigation/site-navigation";
import { Projects } from "@/components/projects/projects";
import { Stats } from "@/components/stats/stats";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#07070b] text-slate-100">
      <SiteNavigation />
      <main>
        <HeroSection />
        <Journey />
        <Projects />
        <Stats />
      </main>
      <ContactSection />
    </div>
  );
}
