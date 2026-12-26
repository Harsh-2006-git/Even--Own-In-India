"use client";

import Link from "next/link";
import { ShieldCheck, Sparkles } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="w-full bg-[#0D1110] text-[#E5E7EB] border-t border-white/10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-10 lg:px-14 pt-10 lg:pt-16 pb-6 lg:pb-8">
        
        {/* ========================================================
            MAIN 3-COLUMN FOOTER CONTENT
            ======================================================== */}
        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-14">
          
          {/* --------------------------------------------------------
              COLUMN 1: BRAND, MISSION & VERIFICATION
              -------------------------------------------------------- */}
          <div className="md:col-span-5 space-y-3.5">
            {/* Logo + Tricolour Dots */}
            <div className="flex items-center gap-2.5">
              <span className="text-2xl font-black font-display tracking-tight text-white">
                OWN IT INDIA
              </span>
              <div className="flex items-center gap-1.5 ml-0.5">
                <span className="w-2 h-2 rounded-full bg-[#F28C28]" />
                <span className="w-2 h-2 rounded-full bg-white" />
                <span className="w-2 h-2 rounded-full bg-[#16834A]" />
              </div>
            </div>

            {/* Tagline */}
            <p className="text-xs uppercase tracking-wider text-[#E96832] font-bold">
              VIKSIT BHARAT BEGINS WITH VIKSIT NAGRIK.
            </p>

            {/* Mission Statement */}
            <p className="text-sm text-[#9CA3AF] leading-relaxed max-w-sm pt-1">
              An independent, citizen-led initiative working to promote responsible citizenship and inspire positive behavioural change. Because the choices we make every day shape the country we share.
            </p>

            {/* Verification / Non-Partisan Badge */}
            <div className="pt-2 flex items-center gap-2 text-xs text-[#9CA3AF]">
              <ShieldCheck className="w-4 h-4 text-[#E96832] shrink-0" />
              <span>Evidence-led, verified data, politically non-partisan</span>
            </div>
          </div>

          {/* --------------------------------------------------------
              COLUMN 2: NAVIGATION
              -------------------------------------------------------- */}
          <div className="md:col-span-3 space-y-2.5 lg:space-y-4">
            <h4 className="text-[11px] lg:text-xs font-bold uppercase tracking-widest text-[#9CA3AF]">
              NAVIGATION
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2 text-[13px] lg:text-sm text-[#D1D5DB]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/reality" className="hover:text-white transition-colors">
                  The Reality (Data & Stories)
                </Link>
              </li>
              <li>
                <Link href="/campaigns" className="hover:text-white transition-colors">
                  Campaigns & Media
                </Link>
              </li>
              <li>
                <Link href="/vision-2047" className="hover:text-white transition-colors">
                  Vision 2047 & Roadmap
                </Link>
              </li>
              <li>
                <Link href="/get-involved" className="hover:text-white transition-colors">
                  Get Involved
                </Link>
              </li>
            </ul>
          </div>

          {/* --------------------------------------------------------
              COLUMN 3: CORE CIVIC THEMES
              -------------------------------------------------------- */}
          <div className="md:col-span-4 space-y-2.5 lg:space-y-4">
            <h4 className="text-[11px] lg:text-xs font-bold uppercase tracking-widest text-[#9CA3AF]">
              CORE CIVIC THEMES
            </h4>
            <ul className="space-y-1.5 lg:space-y-2.5 text-xs sm:text-[13px] text-[#D1D5DB]">
              <li className="flex items-start gap-2">
                <span className="text-[#E96832] font-bold font-mono shrink-0">01.</span>
                <span>On the Road: Less Horn. More Sense.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#E96832] font-bold font-mono shrink-0">02.</span>
                <span>On the Rails: Your Train. Your Responsibility.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#E96832] font-bold font-mono shrink-0">03.</span>
                <span>Shared Spaces: My Street, My Responsibility.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#E96832] font-bold font-mono shrink-0">04.</span>
                <span>Noise & Consideration: Let Others Live in Peace.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#E96832] font-bold font-mono shrink-0">05.</span>
                <span>Cleanliness: Your Waste. Your Responsibility.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#E96832] font-bold font-mono shrink-0">06.</span>
                <span>Public Empathy: Respect Every Person.</span>
              </li>
            </ul>
          </div>

          {/* Decorative Sparkle / Star Diamond on Bottom Right */}
          <div className="absolute right-0 -bottom-2 pointer-events-none opacity-30 hidden sm:block">
            <svg
              className="w-9 h-9 text-white fill-white"
              viewBox="0 0 24 24"
            >
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>
          </div>

        </div>

        {/* ========================================================
            BOTTOM SUB-FOOTER
            ======================================================== */}
        <div className="mt-8 lg:mt-12 pt-5 lg:pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-[11.5px] lg:text-xs text-[#9CA3AF]">
          <p>© Own It India. All rights reserved.</p>
          <div className="flex flex-wrap justify-center items-center gap-3.5 sm:gap-6">
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="w-1.5 h-1.5 rounded-full bg-[#E96832]" />
            <span>Independent Citizen-Led Movement</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
