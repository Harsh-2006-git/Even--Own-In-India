"use client";

import { ShieldCheck } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function PublishingStandards() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      ref={ref}
      aria-label="Publishing Standards"
      className="w-full bg-[#FBFAF6] pt-8 sm:pt-10 pb-4 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%]">
        <div
          className={`bg-[#E7F0EA] border border-[#CFE0D4] rounded-[14px] px-5 sm:px-7 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4 shadow-[0_2px_10px_rgba(18,63,43,0.03)] transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-7 h-7 rounded-full bg-[#123F2B] flex items-center justify-center text-white shrink-0">
              <ShieldCheck className="w-4 h-4" strokeWidth={2.1} />
            </div>
            <span className="text-[13.5px] font-bold text-[#172820] whitespace-nowrap">
              Publishing Standards
            </span>
          </div>

          <div className="hidden sm:block w-px h-5 bg-[#BED1C4] shrink-0" aria-hidden="true" />

          <p className="text-[13px] sm:text-[13.5px] text-[#3E4C44] leading-snug">
            Every statistic strictly includes the unit, geography, relevant time period, clickable reference, and context on what the figure measures.
          </p>
        </div>
      </div>
    </section>
  );
}
