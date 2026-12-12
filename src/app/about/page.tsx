import type { Metadata } from "next";
import Header from "@/components/Header";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import AboutHero from "@/components/about/AboutHero";
import IdentitySection from "@/components/about/IdentitySection";
import MissionVisionSection from "@/components/about/MissionVisionSection";
import FoundationalValues from "@/components/about/FoundationalValues";
import GetInvolvedBanner from "@/components/about/GetInvolvedBanner";
import CivicMarquee from "@/components/about/CivicMarquee";
import AboutFooter from "@/components/AboutFooter";

export const metadata: Metadata = {
  title: "About Us | OWN IT INDIA",
  description:
    "Citizenship is not just what we are. It is what we do. Learn about Own It India's identity, mission, vision, and foundational civic values.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen w-full bg-[#FAF9F5] text-[#172820] flex flex-col relative">
      <ScrollProgressBar />
      <Header />
      <main className="flex-1">
        <AboutHero />
        <IdentitySection />
        <MissionVisionSection />
        <FoundationalValues />
        <GetInvolvedBanner />
        <CivicMarquee />
      </main>
      <AboutFooter />
    </div>
  );
}
