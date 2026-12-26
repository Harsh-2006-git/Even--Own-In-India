"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function Vision2047Section() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const initiatives = [
    {
      number: "01",
      numberColor: "text-[#E96832]",
      title: "Own It Fellowship",
      description: "Developing young Indians who want to lead community change.",
    },
    {
      number: "02",
      numberColor: "text-[#16834A]",
      title: "Own It Academy",
      description: "Integrating civic duties and constitutional values into learning.",
    },
    {
      number: "03",
      numberColor: "text-[#E96832]",
      title: "Own It Civic Lab",
      description: "Researching civic behaviour and discovering positive social nudges.",
    },
    {
      number: "04",
      numberColor: "text-[#16834A]",
      title: "Own Community Action",
      description: "Translating awareness into localized neighbourhood impact.",
    },
    {
      number: "05",
      numberColor: "text-[#E96832]",
      title: "Own It India Network",
      description: "A national coalition committed to responsible citizenship.",
    },
  ];

  return (
    <section ref={ref} className="relative w-full bg-[#F3EDE2] py-8 sm:py-10 lg:py-14 px-4 sm:px-10 lg:px-14 overflow-hidden border-b border-[#E2D5C3]">
      <div className="max-w-[1380px] mx-auto">
        
        {/* ========================================================
            TOP HEADER BLOCK WITH SCROLL REVEAL
            ======================================================== */}
        <div 
          className={`flex flex-col items-center text-center max-w-4xl mx-auto mb-6 lg:mb-8 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          
          {/* Eyebrow Pill Badge */}
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#FAECE2] border border-[#F0D5C3] text-[11px] sm:text-xs font-semibold text-[#C05C28]">
            Vision 2047 // Long-Term Ambition
          </div>

          {/* Main Headline: Forced Single Line on Desktop/Tablet */}
          <h2 className="text-[23px] sm:text-3xl md:text-4xl lg:text-[42px] font-black text-[#111827] mt-2 leading-tight font-display tracking-tight md:whitespace-nowrap">
            Viksit Bharat begins with <span className="text-[#E96832]">Viksit Nagrik.</span>
          </h2>

          {/* Centered Underline Accent Line */}
          <div className="w-full max-w-[260px] sm:max-w-[540px] h-[3px] mt-2 rounded-full flex overflow-hidden mx-auto">
            <span className="w-[50%] h-full bg-[#E96832]" />
            <span className="w-[20%] h-full bg-[#F3EDE2]" />
            <span className="w-[30%] h-full bg-[#16834A]" />
          </div>

          {/* Paragraph Description */}
          <p className="text-[#374151] text-[13.5px] sm:text-base leading-relaxed mt-2.5 max-w-2xl mx-auto">
            Our long-term ambition is an India where responsible citizenship is an everyday practice, individuals take ownership of their actions and communities actively participate in building a better society.
          </p>

          {/* Centered Explore Vision 2047 CTA Button */}
          <div className="mt-3.5 lg:mt-4">
            <Link
              href="/vision-2047"
              className="group inline-flex items-center gap-2 bg-[#E96832] hover:bg-[#CF4935] text-white text-xs sm:text-sm font-bold px-5 sm:px-6 py-2.5 rounded-full shadow-xs hover:shadow-md transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>Explore Vision 2047</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* ========================================================
            FIVE LONG-TERM INITIATIVES (Staggered Entrance + 3D Hover)
            ======================================================== */}
        <div>
          {/* Header Row */}
          <div className="flex items-center justify-between mb-4 lg:mb-6">
            <h3 className="text-lg sm:text-[26px] font-bold text-[#111827] tracking-tight">
              Five Long-Term Initiatives
            </h3>
            <span className="px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#FCEEE6] text-[#C05C28] text-[11px] sm:text-xs font-semibold">
              Proposed
            </span>
          </div>

          {/* Grid of 5 Cards with Background Connecting Tricolour Line */}
          <div className="relative">
            {/* Connecting Horizontal Tricolour Line (Visible between cards) */}
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[5px] pointer-events-none z-0 hidden lg:flex flex-col justify-between">
              <span className="w-full h-[2px] bg-[#E96832]" />
              <span className="w-full h-[1px] bg-white opacity-80" />
              <span className="w-full h-[2px] bg-[#16834A]" />
            </div>

            {/* 5 Initiative Cards: Compact horizontal on mobile (< sm), vertical cards on sm+ & desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-4 relative z-10">
              {initiatives.map((item, idx) => (
                <div
                  key={item.number}
                  className={`bg-white rounded-[14px] sm:rounded-[20px] p-3.5 sm:p-6 border border-[#E5E0D5] shadow-[0_6px_18px_rgba(0,0,0,0.05)] hover:shadow-xl transition-all duration-500 hover:-translate-y-2.5 hover:border-[#E96832]/60 flex flex-row sm:flex-col items-start gap-3.5 sm:gap-0 justify-start sm:min-h-[190px] group cursor-pointer ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${idx * 110 + 100}ms` }}
                >
                  {/* Number */}
                  <span className={`text-2xl sm:text-5xl font-black font-display tracking-tight transition-transform duration-300 group-hover:scale-110 inline-block shrink-0 leading-none pt-0.5 sm:pt-0 ${item.numberColor}`}>
                    {item.number}
                  </span>

                  <div className="flex-1">
                    {/* Title */}
                    <h4 className="font-bold text-[15px] sm:text-[18px] text-[#111827] sm:mt-3 leading-snug group-hover:text-[#E96832] transition-colors duration-200">
                      {item.title}
                    </h4>

                    {/* Description */}
                    <p className="text-[12px] sm:text-[13px] text-[#4B5563] mt-1 sm:mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
