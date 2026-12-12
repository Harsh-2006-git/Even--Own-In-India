import type { Metadata } from "next";
import Header from "@/components/Header";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import AboutFooter from "@/components/AboutFooter";
import CivicMarquee from "@/components/about/CivicMarquee";
import VisionHero from "@/components/vision/VisionHero";
import VisionIntro from "@/components/vision/VisionIntro";
import InitiativesSection from "@/components/vision/InitiativesSection";
import RoadmapTimeline from "@/components/vision/RoadmapTimeline";
import GovernanceDisclaimer from "@/components/vision/GovernanceDisclaimer";
import VisionClosingCTA from "@/components/vision/VisionClosingCTA";

export const metadata: Metadata = {
  title: "Vision 2047 & Roadmap | OWN IT INDIA",
  description:
    "Viksit Bharat begins with Viksit Nagrik. Explore Own It India's five proposed long-term civic initiatives and 2026–2047 strategic roadmap.",
};

export default function VisionPage() {
  return (
    <div className="min-h-screen w-full bg-[#F8F7F2] text-[#172720] flex flex-col relative">
      <ScrollProgressBar />
      <Header />
      <main className="flex-1">
        <VisionHero />
        <VisionIntro />
        <InitiativesSection />
        <RoadmapTimeline />
        <GovernanceDisclaimer />
        <VisionClosingCTA />
        <CivicMarquee />
      </main>
      <AboutFooter />
    </div>
  );
}
