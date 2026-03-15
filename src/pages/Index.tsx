import { useReveal } from "@/hooks/useReveal";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import PricingSection from "@/components/PricingSection";
import WebDevSection from "@/components/WebDevSection";
import AboutSection from "@/components/AboutSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import DiscordFloat from "@/components/DiscordFloat";

export default function Index() {
  useReveal();

  return (
    <>
      <Loader />
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <PricingSection />
      <WebDevSection />
      <AboutSection />
      <CTASection />
      <Footer />
      <DiscordFloat />
    </>
  );
}
