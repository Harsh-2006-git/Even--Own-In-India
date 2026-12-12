"use client";

import { useEffect } from "react";
import {
  X,
  CheckCircle2,
  MapPin,
  Calendar,
  ExternalLink,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";
import type { RealityStory } from "@/data/realityStories";

interface StoryDetailModalProps {
  story: RealityStory | null;
  onClose: () => void;
}

export default function StoryDetailModal({ story, onClose }: StoryDetailModalProps) {
  useEffect(() => {
    if (!story) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [story, onClose]);

  if (!story) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0D1713]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[680px] max-h-[90vh] overflow-y-auto bg-[#FBFAF6] border border-[#E6E4DA] rounded-[20px] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close story details"
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/95 border border-[#E6E4DA] flex items-center justify-center text-[#172820] hover:text-[#F36C16] hover:border-[#F36C16] shadow-sm transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Top Image Banner */}
        <div className="relative w-full h-[200px] sm:h-[230px] overflow-hidden bg-[#EAE6DC]">
          <img
            src={story.imageUrl}
            alt={story.imageAlt}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute bottom-3 left-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center bg-[#123F2B] text-white text-[11px] font-bold px-3 py-1 rounded-full">
              {story.category}
            </span>
            {story.verified && (
              <span className="inline-flex items-center gap-1 bg-[#EAF3ED]/95 text-[#123F2B] text-[11px] font-semibold px-3 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#21834E]" />
                <span>Verified Sourced</span>
              </span>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-5">
          {/* Story Title & Stat */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#F36C16] mb-1">
              {story.title}
            </p>
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-display font-extrabold text-[34px] sm:text-[40px] text-[#123F2B] leading-none">
                {story.statistic}
              </span>
              <span className="text-sm sm:text-base font-semibold text-[#172820]">
                {story.unit}
              </span>
            </div>
            {story.subStat && (
              <p className="mt-2 inline-block text-xs sm:text-[13px] font-bold text-[#123F2B] bg-[#E7F0EA] border border-[#CFE0D4] px-3 py-1 rounded-full">
                {story.subStat}
              </p>
            )}
          </div>

          {/* Geography & Time Period */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F7F4EC] border border-[#E6E4DA] rounded-xl p-4 text-xs sm:text-[13px]">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#21834E] shrink-0 mt-0.5" />
              <div>
                <span className="block font-bold text-[#172820]">Geography</span>
                <span className="text-[#59615C]">{story.geography}</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Calendar className="w-4 h-4 text-[#21834E] shrink-0 mt-0.5" />
              <div>
                <span className="block font-bold text-[#172820]">Time Period</span>
                <span className="text-[#59615C]">{story.period}</span>
              </div>
            </div>
          </div>

          {/* Reflection */}
          <div className="space-y-1.5">
            <h3
              id="story-modal-title"
              className="font-display font-bold text-lg text-[#172820]"
            >
              {story.reflection}
            </h3>
            <p className="text-[14.5px] text-[#59615C] leading-[1.65]">
              {story.fullReflection}
            </p>
          </div>

          {/* Scope & Limitations */}
          {story.context && (
            <div className="bg-white border-l-4 border-[#123F2B] border-y border-r border-y-[#E6E4DA] border-r-[#E6E4DA] rounded-r-xl p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#123F2B]">
                <AlertCircle className="w-3.5 h-3.5 text-[#F36C16]" />
                <span>Scope &amp; Limitations</span>
              </div>
              <p className="text-[13px] text-[#59615C] leading-relaxed">
                {story.context}
              </p>
            </div>
          )}

          {/* Citizen Action */}
          <div className="bg-[#EAF3ED] border border-[#CFE0D4] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#123F2B]">
                Citizen Action
              </span>
              <p className="text-[14.5px] font-bold text-[#172820]">
                {story.callToAction}
              </p>
            </div>
            <ShieldCheck className="w-6 h-6 text-[#21834E] shrink-0 hidden sm:block" />
          </div>

          {/* Source & Reference Link */}
          <div className="pt-3 border-t border-[#E6E4DA] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="text-[#59615C]">
              <span className="font-bold text-[#172820]">Source: </span>
              {story.sourceOrg}
            </div>
            {story.sourceUrl ? (
              <a
                href={story.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#F36C16] hover:bg-[#de5c0a] text-white font-bold px-4 py-2 rounded-full transition-colors shrink-0 self-start sm:self-auto"
              >
                <span>Open Official Source</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center text-[11.5px] font-medium text-[#59615C] bg-[#F7F4EC] border border-[#E6E4DA] px-3 py-1.5 rounded-full">
                {story.archivedNote ?? "Source record archived."}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
