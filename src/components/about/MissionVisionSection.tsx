"use client";

import { Target, Eye, Zap, ShieldCheck } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";
import { useInView } from "@/hooks/useInView";

export default function MissionVisionSection() {
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true });

  return (
    <section
      ref={ref}
      aria-label="Mission and Vision"
      className="w-full bg-[#FAF9F5] py-8 md:py-10 border-b border-[#E5E4DA] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch">
          {/* CARD 01 — OUR MISSION */}
          <article
            className={`relative overflow-hidden bg-[#F9F7F1] border border-[#E6E3D8] rounded-[18px] px-6 py-6 sm:px-7 sm:py-7 shadow-[0_4px_20px_rgba(20,40,32,0.03)] hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(20,40,32,0.07)] transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:hover:translate-y-0 flex flex-col justify-between ${
              inView ? "opacity-100 translate-x-0 translate-y-0" : "opacity-0 -translate-x-6 translate-y-6"
            }`}
          >
            <div className="relative z-10 flex items-start gap-4 sm:gap-5 h-full">
              {/* Circular Light-Green Icon Container */}
              <div className="w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full bg-[#DCEBDD] flex items-center justify-center text-[#143B27] shrink-0 mt-1">
                <Target className="w-7 h-7" strokeWidth={2.2} />
              </div>

              <div className="flex flex-col justify-between flex-1 h-full space-y-3.5">
                <div>
                  <div className="w-9 h-[2px] bg-[#F36C16] rounded-full mb-2" aria-hidden="true" />
                  <span className="block text-[13px] font-bold text-[#164B32] leading-none mb-1.5">
                    Mandate
                  </span>
                  <h2 className="font-display font-extrabold text-[clamp(1.5rem,2vw,1.85rem)] text-[#172820] leading-tight mb-2.5">
                    Our <span className="text-[#F36C16]">Mission</span>
                  </h2>
                  <p className="text-[14px] sm:text-[14.5px] text-[#3E4842] leading-[1.58] max-w-[490px]">
                    {SITE_INFO.mission}
                  </p>
                </div>

                {/* Two Pill Badges */}
                <div className="pt-1 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 bg-[#DDECE0] text-[#172820] text-[12px] font-semibold px-3.5 py-1.5 rounded-full">
                    <Zap className="w-3.5 h-3.5 text-[#143B27] fill-[#143B27]" />
                    <span>Focus: Action-Driven Impact</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-[#DDECE0] text-[#172820] text-[12px] font-semibold px-3.5 py-1.5 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#143B27] fill-[#143B27] stroke-[#DDECE0]" />
                    <span>Non-Partisan</span>
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* CARD 02 — OUR VISION */}
          <article
            className={`relative overflow-hidden bg-[#F9F7F1] border border-[#E6E3D8] rounded-[18px] px-6 py-6 sm:px-7 sm:py-7 shadow-[0_4px_20px_rgba(20,40,32,0.03)] hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(20,40,32,0.07)] transition-all duration-700 delay-150 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:hover:translate-y-0 flex flex-col justify-between ${
              inView ? "opacity-100 translate-x-0 translate-y-0" : "opacity-0 translate-x-6 translate-y-6"
            }`}
          >
            {/* Soft Feathered Curved Tricolour Bands in Top-Right Background */}
            <svg
              className="absolute right-0 top-0 h-full w-[62%] pointer-events-none select-none"
              viewBox="0 0 360 260"
              preserveAspectRatio="xMaxYMid slice"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="tricolourFade" x1="0%" y1="100%" x2="85%" y2="10%">
                  <stop offset="0%" stopColor="white" stopOpacity="0" />
                  <stop offset="38%" stopColor="white" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="white" stopOpacity="1" />
                </linearGradient>
                <mask id="tricolourMask">
                  <rect width="360" height="260" fill="url(#tricolourFade)" />
                </mask>
              </defs>
              <g mask="url(#tricolourMask)">
                <path
                  d="M360 -8 C240 10 155 76 55 268 L108 268 C195 106 262 52 360 30 Z"
                  fill="#F36C16"
                  fillOpacity="0.28"
                />
                <path
                  d="M360 30 C262 52 195 106 108 268 L150 268 C226 132 280 82 360 64 Z"
                  fill="#FFFFFF"
                  fillOpacity="0.82"
                />
                <path
                  d="M360 64 C280 82 226 132 150 268 L198 268 C260 158 302 114 360 98 Z"
                  fill="#21834E"
                  fillOpacity="0.25"
                />
              </g>
            </svg>

            {/* Ultra-Subtle Indian Landmark Silhouettes Flush at Bottom-Right */}
            <svg
              className="absolute right-0 bottom-0 w-[230px] sm:w-[260px] h-[86px] pointer-events-none select-none"
              viewBox="0 0 320 110"
              preserveAspectRatio="xMaxYMax meet"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="monumentFade" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#7A6C58" stopOpacity="0" />
                  <stop offset="35%" stopColor="#7A6C58" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#7A6C58" stopOpacity="0.22" />
                </linearGradient>
              </defs>
              <g fill="url(#monumentFade)">
                <path d="M40 110 L40 88 C40 80 48 76 54 76 C60 76 68 80 68 88 L68 110 Z" />
                <path d="M88 110 L88 68 L92 58 L96 68 L96 110 Z" />
                <path d="M102 110 L102 76 L116 76 L116 62 C116 46 128 38 138 38 C148 38 160 46 160 62 L160 76 L174 76 L174 110 Z" />
                <rect x="136" y="28" width="4" height="11" />
                <path d="M180 110 L180 68 L184 58 L188 68 L188 110 Z" />
                <path d="M200 110 L200 84 C200 76 208 72 216 72 C224 72 232 76 232 84 L232 110 Z" />
                <path d="M250 110 L255 20 L264 20 L269 110 Z" />
                <rect x="254" y="13" width="11" height="7" />
                <path d="M280 110 L280 82 L294 72 L308 82 L308 110 Z" />
                <rect x="24" y="107" width="296" height="3" />
              </g>
            </svg>

            <div className="relative z-10 flex items-start gap-4 sm:gap-5 h-full">
              {/* Circular Light-Green Icon Container */}
              <div className="w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full bg-[#DCEBDD] flex items-center justify-center text-[#143B27] shrink-0 mt-1">
                <Eye className="w-7 h-7" strokeWidth={2.2} />
              </div>

              <div className="flex flex-col justify-between flex-1 h-full space-y-3.5">
                <div>
                  <div className="w-9 h-[2px] bg-[#F36C16] rounded-full mb-2" aria-hidden="true" />
                  <span className="block text-[13px] font-bold text-[#164B32] leading-none mb-1.5">
                    Aspiration
                  </span>
                  <h2 className="font-display font-extrabold text-[clamp(1.5rem,2vw,1.85rem)] text-[#172820] leading-tight mb-2.5">
                    Our <span className="text-[#F36C16]">Vision</span>
                  </h2>
                  <p className="text-[14px] sm:text-[14.5px] text-[#3E4842] leading-[1.58] max-w-[445px]">
                    {SITE_INFO.vision}
                  </p>
                </div>

                {/* Connected Pill Badge */}
                <div className="pt-1 flex flex-wrap items-center">
                  <span className="inline-flex items-center gap-3 bg-[#DDECE0]/95 text-[#172820] text-[12px] font-semibold px-4 py-1.5 rounded-full">
                    <span>Viksit Bharat 2047</span>
                    <span className="text-[#164B32]/40" aria-hidden="true">|</span>
                    <span className="text-[#164B32] font-bold">Viksit Nagrik</span>
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
