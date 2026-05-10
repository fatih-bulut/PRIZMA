import Navbar from "@/components/marketing/navbar";
import HeroSection from "@/components/marketing/hero-section";
import {
  ValueSection,
  ModulesSection,
  RolesSection,
  AdaptiveShowcase,
  SocraticSection,
  PrivacySection,
  AccessibilitySection,
  TestimonialsSection,
} from "@/components/marketing/sections";
import Footer from "@/components/marketing/footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ValueSection />
      <ModulesSection />
      <RolesSection />
      <AdaptiveShowcase />
      <SocraticSection />
      <PrivacySection />
      <AccessibilitySection />
      <TestimonialsSection />
      <Footer />
    </main>
  );
}
