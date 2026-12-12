"use client";

import {
  CarFront,
  TrainFront,
  Users,
  Megaphone,
  CheckCircle2,
  MapPin,
  Calendar,
  ArrowRight,
} from "lucide-react";
import type { RealityCategory, RealityStory } from "@/data/realityStories";
import { useInView } from "@/hooks/useInView";

const CATEGORY_ICON_MAP: Record<RealityCategory, typeof CarFront> = {
  "On the Road": CarFront,
  "On the Rails": TrainFront,
  "Shared Spaces": Users,
  "Noise and Consideration": Megaphone,
};

interface StoryCardProps {
  story: RealityStory;
  index: number;
  onReadMore: (story: RealityStory) => void;
}

export default function StoryCard({
  story,
  index,
  onReadMore,
}: StoryCardProps) {
  const CategoryIcon = CATEGORY_ICON_MAP[story.category];
  const { ref, inView } = useInView<HTMLElement>({
    threshold: 0.08,
    rootMargin: "0px 0px -30px 0px",
    triggerOnce: true,
  });

  return (
    <article
      ref={ref}
      className={`group bg-[#F7F4EC]/75 border border-[#E6E4DA] rounded-[18px] overflow-hidden shadow-[0_4px_18px_rgba(20,40,32,0.04)] hover:-translate-y-1.5 hover:shadow-[0_14px_30px_rgba(20,40,32,0.09)] hover:border-[#21834E]/40 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:hover:translate-y-0 flex flex-col h-full ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${(index % 3) * 110}ms` }}
    >
      {/* Card Image Area */}
      <div className="relative w-full h-[185px] sm:h-[175px] lg:h-[150px] overflow-hidden bg-[#EAE6DC]">
        <img
          src={story.imageUrl}
          alt={story.imageAlt}
          loading={index < 3 ? "eager" : "lazy"}
          className="w-full h-full object-cover object-[center_28%] transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />

        {/* Top-Left Category Badge */}
        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 bg-[#EAF3ED]/95 backdrop-blur-xs text-[#123F2B] text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs border border-white/60">
          <CategoryIcon className="w-3.5 h-3.5 text-[#123F2B]" strokeWidth={2} />
          <span>{story.category}</span>
        </span>

        {/* Top-Right Verified Sourced Badge */}
        {story.verified && (
          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 bg-[#EAF3ED]/95 backdrop-blur-xs text-[#123F2B] text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-xs border border-white/60">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#21834E]" strokeWidth={2.2} />
            <span>Verified Sourced</span>
          </span>
        )}
      </div>

      {/* Card Information Area — Exact Order */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-3">
        <div className="space-y-2.5">
          {/* 1. Large Green Statistic */}
          <div className="font-display font-extrabold text-[28px] sm:text-[31px] text-[#123F2B] leading-[1.05] tracking-[-0.03em]">
            {story.statistic}
          </div>

          {/* 2 & 3. Short Statistic Description + Supporting Figure */}
          <div className="space-y-1">
            <p className="text-[13.5px] font-bold text-[#172820] leading-snug">
              {story.unit}
              {story.id === "railway-linen-theft" && story.subStat ? (
                <span className="font-bold text-[#172820]">
                  {" "}
                  <span className="text-[#59615C]/50 font-normal mx-1">|</span>
                  {story.subStat}
                </span>
              ) : null}
            </p>
            {story.subStat && story.id !== "railway-linen-theft" && (
              <p className="text-[12.5px] font-semibold text-[#172820] leading-snug">
                {story.subStat}
              </p>
            )}
          </div>

          {/* 4 & 5. Geography & Time Period */}
          <div className="space-y-1 pt-0.5 text-[12px] text-[#59615C]">
            <div className="flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#21834E] shrink-0 mt-0.5" strokeWidth={2} />
              <span>
                <strong className="font-semibold text-[#172820]">Geography:</strong>{" "}
                {story.geography}
              </span>
            </div>
            <div className="flex items-start gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#21834E] shrink-0 mt-0.5" strokeWidth={2} />
              <span>
                <strong className="font-semibold text-[#172820]">Time Period:</strong>{" "}
                {story.period}
              </span>
            </div>
          </div>

          {/* 6 & 7. Story Title & Reflection Question */}
          <div className="pt-1 space-y-1">
            <h2 className="font-display font-bold text-[15px] text-[#172820] leading-snug">
              {story.title}
            </h2>
            <p className="text-[12.5px] sm:text-[13px] text-[#59615C] leading-[1.5]">
              {story.reflection}
            </p>
          </div>
        </div>

        {/* 8. Orange Read More Link */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => onReadMore(story)}
            className="group/btn inline-flex items-center gap-1.5 text-[13px] font-bold text-[#F36C16] hover:text-[#d95a0b] transition-colors focus:outline-none focus-visible:underline"
          >
            <span>Read More</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  );
}
