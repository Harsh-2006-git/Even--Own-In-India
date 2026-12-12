import type { Metadata } from "next";
import Header from "@/components/Header";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import AboutFooter from "@/components/AboutFooter";
import CivicMarquee from "@/components/about/CivicMarquee";
import CampaignsHero from "@/components/campaigns/CampaignsHero";
import CampaignThemesSection from "@/components/campaigns/CampaignThemesSection";
import SignatureSeriesSection from "@/components/campaigns/SignatureSeriesSection";
import CampaignsCTA from "@/components/campaigns/CampaignsCTA";

export const metadata: Metadata = {
  title: "Campaigns & Media | OWN IT INDIA",
  description:
    "Small changes. Shared responsibility. Explore Own It India's six core civic campaign themes and signature digital storytelling series.",
};

export default function CampaignsPage() {
  return (
    <div className="min-h-screen w-full bg-[#F8F7F2] text-[#172720] flex flex-col relative">
      <ScrollProgressBar />
      <Header />
      <main className="flex-1">
        <CampaignsHero />
        <CampaignThemesSection />
        <SignatureSeriesSection />
        <CampaignsCTA />
        <CivicMarquee />
      </main>
      <AboutFooter />
    </div>
  );
}
