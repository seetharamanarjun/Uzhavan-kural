import { Header } from "@/components/header";
import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { InnovationSection } from "@/components/sections/innovation";
import { HowItWorksSection } from "@/components/sections/how-it-works";
import { USPSection } from "@/components/sections/usp";
import { ImpactSection } from "@/components/sections/impact";
import { TechnologySection } from "@/components/sections/technology";
import { ContactSection } from "@/components/sections/contact";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <InnovationSection />
      <HowItWorksSection />
      <USPSection />
      <ImpactSection />
      <TechnologySection />
      <ContactSection />
      <Footer />
    </main>
  );
}
