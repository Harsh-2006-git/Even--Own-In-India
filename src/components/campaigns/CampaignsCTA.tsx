"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function CampaignsCTA() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      ref={ref}
      aria-label="Civic action call to action"
      className="relative w-full bg-[#103D29] text-white overflow-hidden"
    >
      {/* Subtle Tricolour Top Hairline Accent */}
      <div className="w-full h-[3px] flex" aria-hidden="true">
        <span className="w-1/3 h-full bg-[#F47721]" />
        <span className="w-1/3 h-full bg-white/85" />
        <span className="w-1/3 h-full bg-[#21834E]" />
      </div>

      {/* Subtle Indian Public Landmark Silhouette in Background */}
      <svg
        className="absolute left-0 bottom-0 h-full w-[320px] sm:w-[400px] pointer-events-none select-none opacity-15"
        viewBox="0 0 360 120"
        fill="#A4B8A8"
        preserveAspectRatio="xMinYMax slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M0 120 L0 88 Q16 74 32 88 L32 120 Z" />
        <path d="M44 120 L44 72 L50 60 L56 72 L56 120 Z" />
        {/* India Gate silhouette */}
        <path d="M78 120 L78 34 L86 28 L150 28 L158 34 L158 120 L134 120 L134 72 C134 58 126 52 118 52 C110 52 102 58 102 72 L102 120 Z" />
        <path d="M174 120 L174 84 Q190 70 206 84 L206 120 Z" />
        <path d="M220 120 L220 74 L244 62 L268 74 L268 120 Z" />
        <rect x="0" y="114" width="360" height="6" />
      </svg>

      <div
        className={`relative z-10 max-w-[1400px] mx-auto px-[4%] lg:px-[5%] py-10 md:py-12 text-center flex flex-col items-center transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#F47721]/20 border border-[#F47721]/40 text-[11px] font-bold uppercase tracking-wider text-[#FFAE75] mb-3">
          Get Involved
        </span>

        <h2 className="font-display font-extrabold text-[clamp(1.5rem,2.6vw,2.15rem)] text-white leading-tight tracking-tight max-w-3xl">
          The change we seek begins with the choices we make.
        </h2>

        <p className="mt-2.5 text-[14px] sm:text-[15.5px] text-white/80 max-w-xl">
          Start with one action. Bring others along. Help build the India we want.
        </p>

        <div className="mt-5">
          <Link
            href="/get-involved"
            className="group inline-flex items-center gap-2 bg-[#F47721] hover:bg-[#dc6414] text-white text-xs sm:text-[13px] font-bold uppercase tracking-wider px-7 py-3 rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
          >
            <span>BE PART OF IT</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
