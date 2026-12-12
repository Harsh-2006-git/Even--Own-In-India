"use client";

import Link from "next/link";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";

export default function HeroVideo() {
  const [muted, setMuted] = useState(true);

  return (
    <section className="relative min-h-[760px] lg:min-h-[88svh] w-full flex items-center overflow-hidden bg-[#192722] text-white">
      {/* 
        Background Visual: Office Footbridge Road Perspective
        Authentic Indian traffic corridor viewed from above (foot overbridge), 
        with the road clearly visible on the right and dark forest-green panel on the left.
      */}
      <div className="absolute inset-0 z-0">
        <picture>
          {/* High-resolution authentic Indian road / traffic perspective from pedestrian overbridge */}
          <img
            src="https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=2160&q=85"
            alt="Authentic Indian urban road and traffic flow observed from foot overbridge"
            className="w-full h-full object-cover object-right md:object-[75%_center] opacity-90 scale-105 transform motion-safe:transition-transform motion-safe:duration-1000"
          />
        </picture>

        {/* 
          Left-to-Right Forest Green Gradient Overlay as specified in Section 6:
          linear-gradient(90deg, rgba(25,39,34,.98) 0%, rgba(25,39,34,.88) 34%, rgba(25,39,34,.35) 58%, rgba(25,39,34,.08) 100%)
        */}
        <div className="absolute inset-0 hero-gradient-overlay" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="max-w-[760px] space-y-8">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-semibold tracking-wider uppercase text-[#F5F2EB]">
            <span className="w-2 h-2 rounded-full bg-[#E96832] animate-pulse" />
            <span>Viksit Bharat begins with Viksit Nagrik.</span>
          </div>

          {/* Exact Hero Headline with "begins" in orange as specified */}
          <h1 className="hero-h1 text-white text-balance">
            The India we want <span className="text-[#E96832]">begins</span> with us.
          </h1>

          {/* Lead Copy */}
          <p className="text-lg sm:text-xl lg:text-[22px] text-white/90 leading-relaxed font-normal max-w-2xl">
            An independent, citizen-led initiative working to promote responsible citizenship and inspire positive behavioural change.
          </p>

          {/* Tagline Statement */}
          <div className="pt-1">
            <p className="text-lg sm:text-xl font-editorial italic text-[#F5F2EB] font-medium border-l-2 border-[#E96832] pl-4">
              "Because the choices we make every day shape the country we share."
            </p>
          </div>

          {/* Pill Buttons as specified in Section 4 & 6 */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link
              href="/reality"
              className="btn-primary-pill group text-sm font-bold tracking-wide shadow-lg"
            >
              Explore the Reality
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/about"
              className="btn-secondary-pill text-sm font-semibold tracking-wide"
            >
              Who We Are
            </Link>
          </div>

          {/* Road Perspective Credibility Marker */}
          <div className="pt-8 flex items-center gap-3 text-xs text-white/60">
            <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
            <span>Foot overbridge view • Real Indian public infrastructure & everyday traffic choices</span>
          </div>
        </div>
      </div>
    </section>
  );
}
