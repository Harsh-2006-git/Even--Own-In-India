"use client";

import { useState } from "react";
import Header from "@/components/Header";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import AboutFooter from "@/components/AboutFooter";
import CivicMarquee from "@/components/about/CivicMarquee";
import GetInvolvedHero from "@/components/get-involved/GetInvolvedHero";
import WaysToParticipate from "@/components/get-involved/WaysToParticipate";
import ExpressionOfInterest from "@/components/get-involved/ExpressionOfInterest";
import GetInvolvedCTA from "@/components/get-involved/GetInvolvedCTA";
import type { ParticipationOption } from "@/lib/submitInterest";

export default function GetInvolvedPage() {
  const [selectedOption, setSelectedOption] =
    useState<ParticipationOption>("Volunteer");

  const handleSelectPathway = (option: ParticipationOption) => {
    setSelectedOption(option);
    const formSection = document.getElementById("expression-of-interest");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F8F7F2] text-[#172720] flex flex-col relative">
      <ScrollProgressBar />
      <Header />

      <main className="flex-1">
        <GetInvolvedHero />
        <WaysToParticipate
          selectedOption={selectedOption}
          onSelectOption={handleSelectPathway}
        />
        <ExpressionOfInterest
          selectedOption={selectedOption}
          onOptionChange={setSelectedOption}
        />
        <GetInvolvedCTA />
        <CivicMarquee />
      </main>

      <AboutFooter />
    </div>
  );
}
