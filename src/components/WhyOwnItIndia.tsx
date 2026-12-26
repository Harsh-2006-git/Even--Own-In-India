"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { civicValues } from "./CivicValuesGrid";
import { useInView } from "@/hooks/useInView";

export default function WhyOwnItIndia() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section ref={ref} className="relative w-full bg-[#F9F8F4] py-8 sm:py-10 lg:py-16 px-4 sm:px-10 lg:px-14 overflow-hidden border-b border-[#E8E4DB]">
      {/* 
        ============================================================
        DECORATIVE BACKGROUND ELEMENTS (Tricolour & Bottom Skyline)
        ============================================================
      */}
      {/* Top-Right Tricolour Ribbon Swirl */}
      <div className="absolute top-0 right-0 w-[420px] h-[220px] pointer-events-none z-0 overflow-hidden">
        <svg
          viewBox="0 0 420 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full opacity-60"
        >
          <path
            d="M420 0 C300 25 200 95 130 220 L170 220 C230 115 310 55 420 30 Z"
            fill="#F28C28"
            fillOpacity="0.4"
          />
          <path
            d="M420 35 C320 65 230 130 175 220 L205 220 C255 140 330 85 420 65 Z"
            fill="#16834A"
            fillOpacity="0.35"
          />
        </svg>
      </div>

      {/* Bottom-Right Tricolour Ribbon Curves */}
      <div className="absolute bottom-0 right-0 w-[360px] h-[100px] pointer-events-none z-0 overflow-hidden">
        <svg
          viewBox="0 0 360 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full opacity-60"
        >
          <path
            d="M0 100 C120 75 220 50 360 70 L360 85 C220 65 120 85 0 100 Z"
            fill="#F28C28"
            fillOpacity="0.4"
          />
          <path
            d="M20 100 C130 80 230 70 360 85 L360 100 C230 85 130 95 20 100 Z"
            fill="#16834A"
            fillOpacity="0.35"
          />
        </svg>
      </div>

      {/* Bottom Panoramic India Gate & Rajpath Skyline (Made More Visible & Prominent) */}
      <div className="absolute bottom-0 inset-x-0 h-[200px] sm:h-[240px] md:h-[280px] pointer-events-none z-0 overflow-hidden flex items-end">
        <img
          src="/why/delhi-skyline.jpg"
          alt="New Delhi Rajpath and India Gate panoramic skyline"
          className="w-full h-full object-cover object-bottom opacity-55 mix-blend-multiply select-none"
        />
        {/* Soft top gradient to smoothly blend into cream background while keeping India Gate clearly visible */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgba(249,248,244,0) 0%, rgba(249,248,244,0.15) 45%, rgba(249,248,244,0.75) 85%, #F9F8F4 100%)"
          }}
        />
      </div>

      {/* 
        ============================================================
        MAIN TWO-COLUMN CONTAINER (Balanced & Proportional)
        ============================================================
      */}
      <div className="relative z-10 max-w-[1380px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-7 lg:gap-10 xl:gap-14">
        
        {/* ========================================================
            LEFT SIDE — TEXT AND FOUR ICONS (52% width)
            ======================================================== */}
        <div className="w-full lg:w-[52%] flex flex-col items-start text-left">
          
          {/* Top Eyebrow Short Orange Horizontal Line */}
          <div className="w-[48px] lg:w-[60px] h-[3px] lg:h-[3.5px] bg-[#E96832] mb-2.5 lg:mb-3.5 rounded-full" />

          {/* Heading */}
          <h3 className="font-display font-[750] text-[19px] sm:text-[23px] lg:text-[26px] text-[#192722] leading-tight mb-1.5 lg:mb-2">
            Why Own It India
          </h3>

          {/* Main Heading: Scaled to compact 46px on desktop */}
          <h2 className="font-display font-extrabold text-[26px] sm:text-[36px] lg:text-[46px] text-[#192722] leading-[1.1] lg:leading-[1.08] tracking-tight">
            A better country is built<br />
            through <span className="text-[#E96832]">everyday actions.</span>
          </h2>

          {/* Subheading: Compact 18px */}
          <p className="font-sans text-[15px] sm:text-[17px] lg:text-[18.5px] font-normal text-[#202824] mt-2 lg:mt-3 leading-snug">
            Citizenship is more than a status. It is a daily practice.
          </p>

          {/* 
            ========================================================
            FOUR CIVIC VALUES GRID
            ======================================================== 
          */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5 mt-4 lg:mt-5">
            {civicValues.map((item, idx) => (
              <div
                key={idx}
                className={`group relative flex flex-col items-center justify-center text-center bg-white rounded-xl lg:rounded-2xl px-2 py-3 lg:px-2.5 lg:py-4 border border-[#E6E4DF] shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#2E7D32] hover:shadow-[0_12px_28px_rgba(46,125,50,0.12)] cursor-pointer min-h-[106px] lg:min-h-[136px] ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${120 * idx + 100}ms` }}
              >
                {/* Soft Icon Badge */}
                <div className="mb-2 lg:mb-3.5 flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 rounded-xl lg:rounded-2xl bg-[#EEF6F0] text-[#1B6B3A] transition-all duration-300 group-hover:bg-[#1B6B3A] group-hover:text-white group-hover:scale-110 group-hover:rotate-2">
                  {item.icon}
                </div>

                {/* Label */}
                <h3 className="text-[11.5px] sm:text-[12.5px] lg:text-[13px] font-semibold leading-snug text-[#1C1D20] text-center max-w-[150px]">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>

          {/* Description Paragraphs */}
          <p className="font-sans text-[13.5px] sm:text-[15px] lg:text-[15.5px] font-normal text-[#3F4943] leading-[1.55] lg:leading-[1.6] mt-4 lg:mt-5 max-w-[620px]">
            We believe that the country we experience is shaped not only by large decisions and national ambitions, but also by the everyday choices of its people.
          </p>

          <p className="font-sans text-[13.5px] sm:text-[15px] lg:text-[15.5px] font-normal text-[#3F4943] leading-[1.55] lg:leading-[1.6] mt-2.5 lg:mt-3 max-w-[620px]">
            Own It India uses content, storytelling, campaigns, education and community engagement to encourage people to take ownership of their actions and contribute to a better India.
          </p>

          {/* CTA Button */}
          <Link
            href="/about"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#E96832] hover:bg-[#CF4935] text-white font-sans text-sm lg:text-[15px] font-bold px-6 py-3 lg:px-[28px] lg:py-[13px] rounded-full mt-4 lg:mt-5 transition-all duration-200 shadow-sm"
          >
            <span>Discover Our Purpose</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

        </div>


        {/* ========================================================
            RIGHT SIDE — FULL-VIEW 4-PHOTO EDITORIAL COLLAGE (48% width)
            - Using wide aspect-[16/10.5] so the complete photos are shown
              (including full green dustbin on left, India Gate & traffic,
              walking pair, and full tree planting volunteer group)
            ======================================================== */}
        <div className="w-full lg:w-[48%] relative flex items-center justify-center pt-2 lg:pt-0">
          
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 w-full max-w-[530px] xl:max-w-[560px] p-1">

            {/* CARD 1 — Top Left: Full view of green dustbin + young woman */}
            <div className="transform -rotate-1.5 hover:rotate-0 hover:scale-[1.02] transition-all duration-300 rounded-[18px] bg-white p-2 border-[4px] border-white shadow-[0_12px_28px_rgba(25,39,34,0.12)]">
              <div className="w-full aspect-[16/11] rounded-[12px] overflow-hidden bg-slate-100">
                <img
                  src="/why/dustbin.jpg"
                  alt="Young Indian woman responsibly disposing of waste in a green public dustbin in a park"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                />
              </div>
            </div>

            {/* CARD 2 — Top Right: Full view of road traffic and India Gate */}
            <div className="transform rotate-1.5 hover:rotate-0 hover:scale-[1.02] transition-all duration-300 rounded-[18px] bg-white p-2 border-[4px] border-white shadow-[0_12px_28px_rgba(25,39,34,0.12)] translate-y-2">
              <div className="w-full aspect-[16/11] rounded-[12px] overflow-hidden bg-slate-100">
                <img
                  src="/why/traffic.jpg"
                  alt="Realistic Indian city road with cars, motorcycles and traffic past India Gate during daylight"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                />
              </div>
            </div>

            {/* CARD 3 — Bottom Left: Full view of young man and elderly woman */}
            <div className="transform rotate-1.5 hover:rotate-0 hover:scale-[1.02] transition-all duration-300 rounded-[18px] bg-white p-2 border-[4px] border-white shadow-[0_12px_28px_rgba(25,39,34,0.12)] -translate-y-1">
              <div className="w-full aspect-[16/11] rounded-[12px] overflow-hidden bg-slate-100">
                <img
                  src="/why/elderly.jpg"
                  alt="Young Indian man gently assisting an elderly Indian woman walk along a city footpath"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                />
              </div>
            </div>

            {/* CARD 4 — Bottom Right: Full view of volunteers planting sapling */}
            <div className="transform -rotate-1.5 hover:rotate-0 hover:scale-[1.02] transition-all duration-300 rounded-[18px] bg-white p-2 border-[4px] border-white shadow-[0_12px_28px_rgba(25,39,34,0.12)] translate-y-1">
              <div className="w-full aspect-[16/11] rounded-[12px] overflow-hidden bg-slate-100">
                <img
                  src="/why/planting.jpg"
                  alt="Group of young Indian volunteers planting a tree together in a public park"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
