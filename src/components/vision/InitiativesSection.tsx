"use client";

import { LONG_TERM_INITIATIVES } from "@/data/visionData";
import { useInView } from "@/hooks/useInView";

export default function InitiativesSection() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section
      id="vision-initiatives"
      ref={ref}
      aria-labelledby="initiatives-heading"
      className="w-full bg-[#F8F7F2] py-12 md:py-16 border-b border-[#E6E4DA] scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%]">
        {/* Section Header */}
        <div
          className={`max-w-2xl mb-10 md:mb-12 space-y-2.5 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="w-10 h-[3px] bg-[#F47721] rounded-full mb-3" aria-hidden="true" />
          <span className="block text-[12px] font-bold uppercase tracking-[0.14em] text-[#21834E]">
            PROPOSED PILLARS
          </span>
          <h2
            id="initiatives-heading"
            className="font-display font-extrabold text-[clamp(1.9rem,2.9vw,2.65rem)] text-[#103D29] leading-[1.1] tracking-[-0.03em]"
          >
            Five Long-Term <span className="text-[#F47721]">Initiatives</span>
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#59615C] leading-relaxed">
            Building blocks designed to anchor civic responsibility into Indian life.
          </p>
        </div>

        {/* 5 Initiative Cards:
            - xl (1280px+): 5-column horizontal row
            - lg (1024px-1279px): balanced 3 + 2 arrangement via 6-col grid
            - md (768px-1023px): 2-column layout
            - mobile: 1-column stacked */}
        <div className="relative">
          {/* Subtle Background Connecting Tricolour Ribbon on Desktop */}
          <div
            className={`hidden xl:flex flex-col justify-between absolute left-4 right-4 top-1/2 -translate-y-1/2 h-[4px] pointer-events-none z-0 origin-left transition-transform duration-1000 ease-out motion-reduce:transition-none motion-reduce:scale-x-100 ${
              inView ? "scale-x-100 opacity-55" : "scale-x-0 opacity-0"
            }`}
            aria-hidden="true"
          >
            <span className="w-full h-[1.5px] bg-[#F47721]" />
            <span className="w-full h-[1px] bg-white" />
            <span className="w-full h-[1.5px] bg-[#21834E]" />
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 xl:grid-cols-5 gap-5 items-stretch">
            {LONG_TERM_INITIATIVES.map((item, idx) => {
              const Icon = item.icon;
              const isSaffron = idx % 2 === 0;
              // Balanced 3+2 on lg (1024-1279px) and clean 5-col on xl (1280px+)
              const lgSpanClass =
                idx < 3 ? "lg:col-span-2 xl:col-span-1" : "lg:col-span-3 xl:col-span-1";
              const mdLastClass = idx === 4 ? "md:col-span-2 lg:col-span-3 xl:col-span-1" : "";

              return (
                <article
                  key={item.number}
                  className={`${lgSpanClass} ${mdLastClass} group bg-white border border-[#E6E4DA] rounded-[20px] overflow-hidden shadow-[0_4px_18px_rgba(16,61,41,0.04)] hover:-translate-y-1.5 hover:shadow-[0_14px_30px_rgba(16,61,41,0.09)] hover:border-[#21834E]/45 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:hover:translate-y-0 flex flex-col justify-between h-full ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${idx * 100 + 100}ms` }}
                >
                  <div>
                    {/* Thematic Photo Strip */}
                    <div className="relative w-full h-[135px] overflow-hidden bg-[#EAE6DC]">
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        loading="lazy"
                        className={`w-full h-full object-cover ${
                          item.imagePosition ?? "object-center"
                        } transition-transform duration-700 group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                      />
                      {/* Top-Left Number Pill */}
                      <span
                        className={`absolute top-3 left-3 font-display font-black text-sm px-2.5 py-0.5 rounded-full bg-white/95 shadow-xs ${
                          isSaffron ? "text-[#F47721]" : "text-[#21834E]"
                        }`}
                      >
                        {item.number}
                      </span>
                      {/* Top-Right Outlined Proposed Badge */}
                      <span className="absolute top-3 right-3 text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/95 border border-[#F47721]/45 text-[#F47721] shadow-xs">
                        {item.status}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#E7F0E8] flex items-center justify-center text-[#103D29] shrink-0 group-hover:bg-[#103D29] group-hover:text-white transition-colors duration-300">
                          <Icon className="w-4 h-4" strokeWidth={2} />
                        </div>
                        <h3 className="font-display font-extrabold text-[17px] text-[#172720] leading-snug">
                          {item.name}
                        </h3>
                      </div>

                      <p className="text-[13px] text-[#59615C] leading-[1.58]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Domain Footer in Tinted Sage-Green */}
                  <div className="px-5 pb-5 pt-1">
                    <div className="bg-[#E7F0E8] border border-[#CFE0D4] rounded-xl px-3.5 py-2.5">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#21834E] mb-0.5">
                        Domain
                      </span>
                      <span className="block text-[12px] font-bold text-[#103D29] leading-snug">
                        {item.domain}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
