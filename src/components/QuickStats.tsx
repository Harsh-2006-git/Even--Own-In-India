"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, MapPin } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import { useInView } from "@/hooks/useInView";

export default function QuickStats() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section ref={ref} className="w-full bg-[#FFFFFF] py-8 sm:py-10 lg:py-14 border-b border-[#E5E7EB] overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* 2-Column Split Layout with Vertical Centering */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-14">
          
          {/* ========================================================
              LEFT COLUMN — CENTERED VERTICALLY WITH CONTENT
              ======================================================== */}
          <div 
            className={`w-full lg:w-[44%] xl:w-[42%] flex flex-col items-start text-left shrink-0 my-auto transition-all duration-700 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            {/* Heading */}
            <h2 className="text-[#112A1A] text-[26px] sm:text-4xl lg:text-[46px] font-extrabold leading-[1.1] tracking-tight font-display">
              A Glimpse of the Reality
            </h2>

            {/* Subheading */}
            <p className="text-[#4B5563] text-[15px] sm:text-xl mt-2 lg:mt-3 font-normal leading-snug">
              Our everyday choices have a cost. Sometimes, a very visible one.
            </p>

            {/* Divider Accent Line */}
            <div className="w-12 lg:w-14 h-1 bg-[#4C8C5D] my-3 lg:my-4 rounded-full" />

            {/* Description */}
            <p className="text-[#1F2937] text-[13.5px] sm:text-[15.5px] leading-relaxed max-w-md">
              Concrete figures reflecting public transport safety, civic infrastructure care, and road compliance across India.
            </p>

            {/* CTA Button */}
            <Link
              href="/reality"
              className="group w-full sm:w-auto justify-center bg-[#144726] hover:bg-[#0E351C] text-white font-semibold text-sm px-6 py-2.5 lg:py-3 mt-4 lg:mt-6 rounded-full shadow-sm hover:shadow-md inline-flex items-center gap-2 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>Explore the Evidence</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* ========================================================
              RIGHT COLUMN — 3 COMPACT STAT CARDS WITH STAGGER
              ======================================================== */}
          <div className="w-full lg:w-[54%] xl:w-[52%] flex flex-col gap-3 lg:gap-3.5 lg:ml-auto">
            
            {/* --------------------------------------------------------
                CARD 1: On the Rails / Linen missing
                -------------------------------------------------------- */}
            <div 
              className={`w-full bg-[#E3F1E8] border border-[#2A6F43] rounded-xl p-3.5 sm:p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-md hover:border-[#165B31] cursor-default ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: "150ms" }}
            >
              {/* Top Meta Line */}
              <div className="text-[11px] sm:text-[11.5px] text-[#1F2937]">
                <span className="font-bold text-[#165B31]">On the Rails</span>
                <span className="mx-1.5 text-gray-400">|</span>
                <span>Jan 2022 – May 2026</span>
              </div>

              {/* Main Stat Row */}
              <div className="flex flex-wrap sm:flex-nowrap items-baseline gap-2 sm:gap-3.5 mt-1">
                <span className="text-[22px] sm:text-3xl lg:text-[34px] font-extrabold text-[#165B31] font-display whitespace-nowrap tracking-tight">
                  1.27 crore
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#111827] leading-tight">
                  Railway linen items reported missing across Indian Railways.
                </span>
              </div>

              {/* Body Text */}
              <p className="text-[11.5px] text-[#1F2937] mt-2 leading-relaxed">
                Bedsheets, towels, blankets & pillows stolen from AC coaches. Estimated ₹104.51 crore financial loss compiled from RTI responses from 54 railway divisions.
              </p>

              {/* Source Footer */}
              <div className="text-[11px] mt-2 flex items-center gap-1.5 text-[#1F2937]">
                <span>Source: Railway RTIs / Media</span>
                <span className="text-gray-400">|</span>
                <span className="text-[#165B31] font-semibold flex items-center gap-1">
                  Verified
                  <CheckCircle2 className="w-3.5 h-3.5 fill-[#165B31] text-white inline-block" />
                </span>
              </div>
            </div>

            {/* --------------------------------------------------------
                CARD 2: Public Safety / Stone pelting (Animated Counter)
                -------------------------------------------------------- */}
            <div 
              className={`w-full bg-[#E3F1E8] border border-[#2A6F43] rounded-xl p-3.5 sm:p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-md hover:border-[#165B31] cursor-default ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              {/* Top Meta Line */}
              <div className="text-[11px] sm:text-[11.5px] text-[#1F2937]">
                <span className="font-bold text-[#165B31]">Public Safety</span>
                <span className="mx-1.5 text-gray-400">|</span>
                <span>2023 – Feb 2025</span>
              </div>

              {/* Main Stat Row */}
              <div className="flex flex-wrap sm:flex-nowrap items-baseline gap-2 sm:gap-3.5 mt-1">
                <span className="text-[22px] sm:text-3xl lg:text-[34px] font-extrabold text-[#165B31] font-display tracking-tight tabular-nums">
                  <AnimatedCounter value={7971} duration={1600} />
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#111827] leading-tight">
                  Stone-pelting incidents reported on passenger trains.
                </span>
              </div>

              {/* Body Text */}
              <p className="text-[11.5px] text-[#1F2937] mt-2 leading-relaxed">
                Reckless acts that endanger passenger lives (including Vande Bharat). Resulted in <strong className="font-bold text-[#111827]">4,549 arrests</strong> and <strong className="font-bold text-[#111827]">₹5.79 crore</strong> in reported coach repair costs.
              </p>

              {/* Source Footer */}
              <div className="text-[11px] mt-2 flex items-center gap-1.5 text-[#1F2937]">
                <span>Source: Ministry of Railways</span>
                <span className="text-gray-400">|</span>
                <span className="text-[#165B31] font-semibold flex items-center gap-1">
                  Official Data
                  <ShieldCheck className="w-3.5 h-3.5 text-[#165B31] inline-block" />
                </span>
              </div>
            </div>

            {/* --------------------------------------------------------
                CARD 3: On the Road / Wrong-side driving (Animated Counter)
                -------------------------------------------------------- */}
            <div 
              className={`w-full bg-[#E3F1E8] border border-[#2A6F43] rounded-xl p-3.5 sm:p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-md hover:border-[#165B31] cursor-default ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: "450ms" }}
            >
              {/* Top Meta Line */}
              <div className="text-[11px] sm:text-[11.5px] text-[#1F2937]">
                <span className="font-bold text-[#165B31]">On the Road</span>
                <span className="mx-1.5 text-gray-400">|</span>
                <span>Sep 20–26, 2026</span>
              </div>

              {/* Main Stat Row */}
              <div className="flex flex-wrap sm:flex-nowrap items-baseline gap-2 sm:gap-3.5 mt-1">
                <span className="text-[22px] sm:text-3xl lg:text-[34px] font-extrabold text-[#165B31] font-display tracking-tight tabular-nums">
                  <AnimatedCounter value={10434} duration={1800} />
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#111827] leading-tight">
                  Wrong-side driving challans <strong className="font-bold text-[#111827]">issued</strong> during a seven-day drive.
                </span>
              </div>

              {/* Body Text + Source */}
              <p className="text-[11.5px] text-[#1F2937] mt-2 leading-relaxed">
                Saving a few minutes at the risk of putting another life in peril. <strong className="font-bold text-[#111827]">Targeted city-level enforcement drive in Delhi.</strong> Source: Delhi Traffic Police <span className="text-gray-400">|</span> <span className="text-[#165B31] font-semibold inline-flex items-center gap-1">City Drive <MapPin className="w-3 h-3 text-[#165B31] inline-block" /></span>
              </p>
            </div>

          </div>

        </div>

        {/* Bottom Footer Note (Centered with reduced margin) */}
        <div className="mt-5 lg:mt-8 text-center text-[10.5px] sm:text-xs text-[#4B5563]">
          Publishing Transparency Standard: Every statistic on Own It India displays its unit, geography, relevant time period, and clickable reference.
        </div>
      </div>
    </section>
  );
}
