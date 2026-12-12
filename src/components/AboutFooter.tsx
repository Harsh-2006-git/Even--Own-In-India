"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function AboutFooter() {
  return (
    <footer className="w-full bg-[#0D1713] text-[#E5E7EB] border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%] pt-12 lg:pt-14 pb-8">
        {/* MAIN 3-COLUMN FOOTER */}
        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14">
          {/* COLUMN 1: BRAND */}
          <div className="md:col-span-5 space-y-3.5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="flex flex-col leading-[0.88]">
                <span className="text-[22px] font-black tracking-tight font-display text-white">
                  OWN IT
                </span>
                <span className="text-[22px] font-black tracking-tight font-display text-white">
                  INDIA
                </span>
              </div>
              {/* Indian Tricolour Wave Mark */}
              <svg
                className="w-14 h-7 -mt-0.5 ml-0.5"
                viewBox="0 0 68 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M1 18C15 18 28 5 66 5C44 8.5 30 16 12 18Z"
                  fill="#F36C16"
                />
                <path
                  d="M5 20C19 20 32 8 66 6C44 11 30 18 14 20Z"
                  fill="#FFFFFF"
                />
                <path
                  d="M9 22C23 22 35 11 66 7C42 14.5 26 22 15 24Z"
                  fill="#21834E"
                />
              </svg>
            </Link>

            <p className="text-sm font-semibold text-white/95 pt-1">
              Viksit Bharat begins with Viksit Nagrik.
            </p>

            <p className="text-[13.5px] text-[#A4B0AA] leading-relaxed max-w-sm">
              An independent, citizen-led initiative working to promote responsible citizenship and inspire positive behavioural change. Because the choices we make every day shape the country we share.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#A4B0AA]">
              <ShieldCheck className="w-4 h-4 text-[#F36C16] shrink-0" />
              <span>Evidence-led, verified data, politically non-partisan.</span>
            </div>

            {/* Social Media Icons: YouTube, X, Instagram, LinkedIn */}
            <div className="pt-2 flex items-center gap-3" aria-label="Social Media">
              <Link
                href="/get-involved"
                aria-label="YouTube"
                className="w-8 h-8 rounded-lg border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-[#F36C16] hover:bg-[#F36C16]/15 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                </svg>
              </Link>
              <Link
                href="/get-involved"
                aria-label="X"
                className="w-8 h-8 rounded-lg border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-[#F36C16] hover:bg-[#F36C16]/15 transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </Link>
              <Link
                href="/get-involved"
                aria-label="Instagram"
                className="w-8 h-8 rounded-lg border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-[#F36C16] hover:bg-[#F36C16]/15 transition-colors"
              >
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="1.9" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                </svg>
              </Link>
              <Link
                href="/get-involved"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-lg border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-[#F36C16] hover:bg-[#F36C16]/15 transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-4V9Z" />
                </svg>
              </Link>
            </div>
          </div>

          {/* COLUMN 2: NAVIGATION */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#A4B0AA]">
              NAVIGATION
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D5DDD8]">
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
                  The Reality (Data &amp; Stories)
                </Link>
              </li>
              <li>
                <Link href="/campaigns" className="hover:text-white transition-colors">
                  Campaigns &amp; Media
                </Link>
              </li>
              <li>
                <Link href="/vision-2047" className="hover:text-white transition-colors">
                  Vision 2047 &amp; Roadmap
                </Link>
              </li>
              <li>
                <Link href="/get-involved" className="hover:text-white transition-colors">
                  Get Involved
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: CORE CIVIC THEMES */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#A4B0AA]">
              CORE CIVIC THEMES
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#D5DDD8]">
              <li className="flex items-start gap-2">
                <span className="text-[#F36C16] font-bold font-mono shrink-0">01.</span>
                <span>On the Road: Less Horn. More Sense.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#F36C16] font-bold font-mono shrink-0">02.</span>
                <span>On the Rails: Your Train, Your Responsibility.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#F36C16] font-bold font-mono shrink-0">03.</span>
                <span>Shared Spaces: My Street, My Responsibility.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#F36C16] font-bold font-mono shrink-0">04.</span>
                <span>Noise &amp; Consideration: Let Others Live in Peace.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#F36C16] font-bold font-mono shrink-0">05.</span>
                <span>Cleanliness: Your Waste, Your Responsibility.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#F36C16] font-bold font-mono shrink-0">06.</span>
                <span>Public Empathy: Respect Every Person.</span>
              </li>
            </ul>
          </div>

          {/* Decorative 4-Point Star on Bottom Right */}
          <div className="absolute right-0 -bottom-2 pointer-events-none opacity-25 hidden sm:block" aria-hidden="true">
            <svg className="w-8 h-8 text-white fill-white" viewBox="0 0 24 24">
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#9AA6A0]">
          <p>© Own It India. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="w-1.5 h-1.5 rounded-full bg-[#F36C16]" aria-hidden="true" />
            <span>Independent Citizen-Led Movement</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
