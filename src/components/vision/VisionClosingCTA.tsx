"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function VisionClosingCTA() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      ref={ref}
      aria-label="Vision 2047 call to action"
      className="relative w-full bg-[#103D29] text-white overflow-hidden"
    >
      {/* Top Tricolour Accent */}
      <div className="w-full h-[3px] flex" aria-hidden="true">
        <span className="w-1/3 h-full bg-[#F47721]" />
        <span className="w-1/3 h-full bg-white/85" />
        <span className="w-1/3 h-full bg-[#21834E]" />
      </div>

      {/* Subtle Indian Landmark Silhouettes in Background */}
      <svg
        className="absolute left-0 bottom-0 h-full w-[340px] sm:w-[420px] pointer-events-none select-none opacity-15"
        viewBox="0 0 380 120"
        fill="#A4B8A8"
        preserveAspectRatio="xMinYMax slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M0 120 L0 88 Q16 74 32 88 L32 120 Z" />
        <path d="M44 120 L44 72 L50 60 L56 72 L56 120 Z" />
        <path d="M78 120 L78 34 L86 28 L150 28 L158 34 L158 120 L134 120 L134 72 C134 58 126 52 118 52 C110 52 102 58 102 72 L102 120 Z" />
        <path d="M178 120 L178 76 L190 66 L202 76 L202 120 Z" />
        <path d="M220 120 L225 30 L234 30 L239 120 Z" />
        <rect x="0" y="114" width="380" height="6" />
      </svg>

      <div
        className={`relative z-10 max-w-[1400px] mx-auto px-[4%] lg:px-[5%] py-11 md:py-14 text-center flex flex-col items-center transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#F47721]/20 border border-[#F47721]/40 text-[11px] font-bold uppercase tracking-wider text-[#FFAE75] mb-3.5">
          Vision 2047
        </span>

        <h2 className="font-display font-extrabold text-[clamp(1.65rem,2.8vw,2.35rem)] text-white leading-tight tracking-tight max-w-3xl">
          Viksit Bharat begins with{" "}
          <span className="text-[#F47721]">Viksit Nagrik.</span>
        </h2>

        <p className="mt-3 text-[14.5px] sm:text-[16px] text-white/85 max-w-2xl leading-relaxed">
          The India we want is shaped by the choices we make today. Responsible citizenship is not a distant ambition. It begins with everyday action.
        </p>

        <div className="mt-6">
          <Link
            href="/get-involved"
            className="group inline-flex items-center gap-2 bg-[#F47721] hover:bg-[#dc6414] text-white text-xs sm:text-[13.5px] font-bold uppercase tracking-wider px-7 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
          >
            <span>Be Part of the Movement</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
