"use client";

import { useMemo, useState } from "react";
import Header from "@/components/Header";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import AboutFooter from "@/components/AboutFooter";
import CivicMarquee from "@/components/about/CivicMarquee";
import RealityHero from "@/components/reality/RealityHero";
import PublishingStandards from "@/components/reality/PublishingStandards";
import RealityToolbar, { type CategoryFilter } from "@/components/reality/RealityToolbar";
import StoryCard from "@/components/reality/StoryCard";
import StoryDetailModal from "@/components/reality/StoryDetailModal";
import RealityCTA from "@/components/reality/RealityCTA";
import { REALITY_STORIES, type RealityStory } from "@/data/realityStories";
import { SearchX } from "lucide-react";

export default function RealityPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeStory, setActiveStory] = useState<RealityStory | null>(null);

  const filteredStories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return REALITY_STORIES.filter((story) => {
      const matchesCategory =
        selectedCategory === "All" || story.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        story.title.toLowerCase().includes(q) ||
        story.statistic.toLowerCase().includes(q) ||
        story.unit.toLowerCase().includes(q) ||
        (story.subStat?.toLowerCase().includes(q) ?? false) ||
        story.category.toLowerCase().includes(q) ||
        story.geography.toLowerCase().includes(q) ||
        story.reflection.toLowerCase().includes(q) ||
        story.fullReflection.toLowerCase().includes(q) ||
        story.sourceOrg.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen w-full bg-[#FBFAF6] text-[#172820] flex flex-col relative">
      <ScrollProgressBar />
      <Header />

      <main className="flex-1">
        <RealityHero />
        <PublishingStandards />
        <RealityToolbar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Stories 3-Column Grid */}
        <section
          aria-label="Evidence and civic stories"
          className="w-full bg-[#FBFAF6] pt-2 sm:pt-3 pb-14 md:pb-16"
        >
          <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%]">
            {filteredStories.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                {filteredStories.map((story, idx) => (
                  <StoryCard
                    key={story.id}
                    story={story}
                    index={idx}
                    onReadMore={setActiveStory}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-[#E6E4DA] rounded-[18px] py-14 px-6 text-center max-w-lg mx-auto my-6 space-y-3 shadow-xs">
                <div className="w-12 h-12 rounded-full bg-[#EAF3ED] text-[#123F2B] flex items-center justify-center mx-auto">
                  <SearchX className="w-6 h-6" />
                </div>
                <h2 className="font-display font-bold text-lg text-[#172820]">
                  No matching stories found
                </h2>
                <p className="text-sm text-[#59615C]">
                  Try clearing your search query or switching back to all civic categories.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-2 inline-flex items-center justify-center bg-[#123F2B] hover:bg-[#0e3222] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>

        <RealityCTA />
        <CivicMarquee />
      </main>

      <AboutFooter />

      <StoryDetailModal
        story={activeStory}
        onClose={() => setActiveStory(null)}
      />
    </div>
  );
}
