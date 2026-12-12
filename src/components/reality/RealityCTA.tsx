"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function RealityCTA() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      ref={ref}
      aria-label="Call to action"
      className="w-full bg-[#FBFAF6] pb-8 md:pb-10 pt-4 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%]">
        <div
          className={`relative overflow-hidden bg-[#123F2B] rounded-[16px] px-6 sm:px-10 lg:px-12 py-6 sm:py-7 flex flex-col md:flex-row items-center justify-between gap-5 shadow-[0_10px_28px_rgba(18,63,43,0.16)] transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Subtle Indian Monument / India Gate Silhouette on the Left */}
          <svg
            className="absolute left-0 bottom-0 h-full w-[250px] sm:w-[300px] pointer-events-none select-none opacity-25"
            viewBox="0 0 320 90"
            fill="#8DA485"
            preserveAspectRatio="xMinYMax slice"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M0 90 L0 64 Q12 52 24 64 L24 90 Z" />
            <path d="M30 90 L30 56 L34 46 L38 56 L38 90 Z" />
            {/* India Gate arch silhouette */}
            <path d="M58 90 L58 26 L65 22 L119 22 L126 26 L126 90 L106 90 L106 54 C106 43 99 38 92 38 C85 38 78 43 78 54 L78 90 Z" />
            <path d="M138 90 L138 66 Q150 56 162 66 L162 90 Z" />
            <path d="M174 90 L174 58 L194 48 L214 58 L214 90 Z" />
            <rect x="0" y="85" width="320" height="5" />
          </svg>

          {/* Left Spacer on Desktop */}
          <div className="hidden lg:block w-32 shrink-0" aria-hidden="true" />

          {/* Centered Bold White Headline */}
          <h2 className="relative z-10 font-display font-bold text-[18px] sm:text-[21px] lg:text-[23px] text-white text-center leading-snug tracking-tight">
            Together, let&apos;s build a responsible, progressive and developed India.
          </h2>

          {/* Right Orange Pill CTA */}
          <div className="relative z-10 shrink-0">
            <Link
              href="/get-involved"
              className="group inline-flex items-center gap-2 bg-[#F36C16] hover:bg-[#de5c0a] text-white text-xs sm:text-[13px] uppercase tracking-wider font-bold px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>GET INVOLVED</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
