"use client";

import { CheckCircle2 } from "lucide-react";
import { CAMPAIGN_THEMES_DATA } from "@/data/campaignsData";
import { useInView } from "@/hooks/useInView";

export default function CampaignThemesSection() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section
      id="campaign-themes"
      ref={ref}
      aria-labelledby="campaign-themes-heading"
      className="w-full bg-white py-12 md:py-16 border-b border-[#E6E4DA] scroll-mt-20"
    >
      <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%]">
        {/* Section Header */}
        <div
          className={`max-w-2xl mb-10 md:mb-12 space-y-2.5 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="w-10 h-[3px] bg-[#F47721] rounded-full mb-3" aria-hidden="true" />
          <span className="block text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#21834E]">
            Core Focus Areas
          </span>
          <h2
            id="campaign-themes-heading"
            className="font-display font-extrabold text-[clamp(1.9rem,2.9vw,2.65rem)] text-[#103D29] leading-[1.1] tracking-[-0.03em]"
          >
            Campaign <span className="text-[#F47721]">Themes</span>
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#59615C] leading-relaxed">
            Targeted public campaigns tackling the most widespread civic pressure points.
          </p>
        </div>

        {/* 6 Campaign Cards: 3-Column Desktop | 2-Column Tablet | 1-Column Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {CAMPAIGN_THEMES_DATA.map((item, idx) => {
            const Icon = item.icon;
            const isOrangeNumber = idx % 2 === 0;
            return (
              <article
                key={item.number}
                className={`group bg-[#F8F7F2] border border-[#E6E4DA] rounded-[20px] overflow-hidden shadow-[0_4px_18px_rgba(16,61,41,0.04)] hover:-translate-y-1.5 hover:shadow-[0_14px_30px_rgba(16,61,41,0.09)] hover:border-[#21834E]/35 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:hover:translate-y-0 flex flex-col h-full ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${(idx % 3) * 110 + 100}ms` }}
              >
                {/* Top Card Header Bar: Number + Category + Icon */}
                <div className="px-5 pt-4 pb-3 flex items-center justify-between gap-2 bg-white border-b border-[#E6E4DA]">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`font-display font-black text-base tracking-tight ${
                        isOrangeNumber ? "text-[#F47721]" : "text-[#21834E]"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-[#D5D3C8]" aria-hidden="true" />
                    <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#103D29]">
                      {item.category}
                    </span>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-[#E7F0E8] flex items-center justify-center text-[#103D29] shrink-0 group-hover:bg-[#103D29] group-hover:text-white transition-colors duration-300">
                    <Icon className="w-4 h-4" strokeWidth={2} />
                  </div>
                </div>

                {/* Large Rectangular Photograph (~40% of card) */}
                <div className="relative w-full h-[200px] sm:h-[210px] overflow-hidden bg-[#EAE6DC]">
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    loading={idx < 3 ? "eager" : "lazy"}
                    className={`w-full h-full object-cover ${
                      item.imagePosition ?? "object-center"
                    } transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                  />
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-2.5">
                    <div>
                      <h3 className="font-display font-extrabold text-[19px] sm:text-[20px] text-[#172720] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[13px] italic font-medium text-[#21834E] mt-1">
                        &ldquo;{item.tagline}&rdquo;
                      </p>
                    </div>

                    <p className="text-[13.5px] sm:text-[14px] text-[#59615C] leading-[1.58]">
                      {item.description}
                    </p>
                  </div>

                  {/* Citizen Commitment in Soft Sage-Green Container */}
                  <div className="bg-[#E7F0E8] border border-[#CFE0D4] rounded-xl p-3.5 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#103D29]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#21834E] shrink-0" strokeWidth={2.2} />
                      <span>Citizen Commitment</span>
                    </div>
                    <p className="text-[12.5px] sm:text-[13px] font-semibold text-[#172720] leading-snug">
                      {item.commitment}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
