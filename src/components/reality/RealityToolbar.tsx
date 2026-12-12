"use client";

import { CarFront, TrainFront, Users, Megaphone, Search, X } from "lucide-react";
import type { RealityCategory } from "@/data/realityStories";
import { useInView } from "@/hooks/useInView";

export type CategoryFilter = "All" | RealityCategory;

const CATEGORIES: {
  label: CategoryFilter;
  icon?: typeof CarFront;
}[] = [
  { label: "All" },
  { label: "On the Road", icon: CarFront },
  { label: "On the Rails", icon: TrainFront },
  { label: "Shared Spaces", icon: Users },
  { label: "Noise and Consideration", icon: Megaphone },
];

interface RealityToolbarProps {
  selectedCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export default function RealityToolbar({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: RealityToolbarProps) {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      ref={ref}
      aria-label="Filter and search civic stories"
      className="w-full bg-[#FBFAF6] pt-3 pb-6 sm:pb-7 overflow-hidden"
    >
      <div
        className={`max-w-[1400px] mx-auto px-[4%] lg:px-[5%] transition-all duration-700 delay-100 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E6E4DA]">
          {/* Category Pills — horizontally scrollable on smaller screens without page overflow */}
          <div
            role="tablist"
            aria-label="Filter stories by category"
            className="flex items-center gap-2.5 overflow-x-auto pb-1 lg:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CATEGORIES.map(({ label, icon: Icon }) => {
              const isActive = selectedCategory === label;
              return (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(label)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${
                    isActive
                      ? "bg-[#123F2B] text-white shadow-sm"
                      : "bg-white border border-[#E6E4DA] text-[#172820] hover:border-[#21834E]/45 hover:bg-[#F7F4EC]"
                  }`}
                >
                  {Icon && (
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? "text-white" : "text-[#21834E]"
                      }`}
                      strokeWidth={1.9}
                    />
                  )}
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-[290px] xl:w-[320px] shrink-0">
            <Search
              className="w-4 h-4 text-[#59615C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search stories, statistics, sources..."
              aria-label="Search stories, statistics, sources"
              className="w-full pl-10 pr-9 py-2.5 text-[13px] text-[#172820] placeholder:text-[#59615C]/80 bg-white border border-[#E6E4DA] rounded-full focus:outline-none focus:border-[#123F2B] focus:ring-2 focus:ring-[#123F2B]/10 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#59615C] hover:text-[#172820] rounded-full"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
