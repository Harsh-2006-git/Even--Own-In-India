"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function GetInvolvedBanner() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section ref={ref} aria-label="Call to action" className="w-full bg-[#FAF9F5] pb-10 md:pb-14 pt-2 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%]">
        <div
          className={`relative overflow-hidden bg-[#142820] rounded-[18px] px-6 sm:px-10 lg:px-12 py-6 sm:py-7 flex flex-col md:flex-row items-center justify-between gap-5 shadow-[0_10px_28px_rgba(20,40,32,0.14)] transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Subtle Indian Monument Silhouette on the Left */}
          <svg
            className="absolute left-0 bottom-0 h-full w-[260px] sm:w-[320px] pointer-events-none select-none opacity-30"
            viewBox="0 0 320 90"
            fill="#6A774A"
            preserveAspectRatio="xMinYMax slice"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Trees & side domes */}
            <path d="M0 90 L0 64 Q10 54 20 64 L20 90 Z" />
            <path d="M26 90 L26 56 L30 46 L34 56 L34 90 Z" />
            <path d="M44 90 L44 68 L62 68 L62 90 Z" />
            {/* Central Taj-inspired dome and minarets */}
            <path d="M74 90 L74 44 L78 34 L82 44 L82 90 Z" />
            <path d="M90 90 L90 52 C90 34 108 24 122 24 C136 24 154 34 154 52 L154 90 Z" />
            <rect x="120" y="13" width="4" height="12" />
            <path d="M162 90 L162 44 L166 34 L170 44 L170 90 Z" />
            {/* Right-side India Gate & trees */}
            <path d="M188 90 L188 54 L220 54 L220 90 L210 90 L210 68 C210 63 207 60 204 60 C201 60 198 63 198 68 L198 90 Z" />
            <path d="M234 90 L234 68 Q246 58 258 68 L258 90 Z" />
            <rect x="0" y="85" width="320" height="5" />
          </svg>

          {/* Left Spacer to balance silhouette on desktop */}
          <div className="hidden lg:block w-36 shrink-0" aria-hidden="true" />

          {/* Centered Bold White Statement */}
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
