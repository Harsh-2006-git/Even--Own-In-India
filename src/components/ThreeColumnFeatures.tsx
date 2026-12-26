"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function ThreeColumnFeatures() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const pillars = [
    {
      pillar: "PILLAR 01",
      tag: "Videos & Explainers",
      title: "Content & Storytelling",
      description:
        "Stories, films and digital content that challenge everyday habits, mirror our public behaviour, and encourage individual reflection.",
      imageUrl: "/why/pillar-student.jpg",
      imageAlt: "Indian student with backpack sitting on lawn reading a book and reflecting",
      link: "/campaigns",
      bgClass: "bg-[#FBF3E8]",
      borderClass: "border-[#EADCC8]",
      accentText: "text-[#C05C28]",
    },
    {
      pillar: "PILLAR 02",
      tag: "Roads • Rails • Streets",
      title: "Public Campaigns",
      description:
        "Creative campaigns that encourage responsible behaviour in public spaces and everyday life — from road discipline to clean railway travel.",
      imageUrl: "/why/pillar-traffic.jpg",
      imageAlt: "Bustling Indian urban road with buses, autos, cars and moving traffic",
      link: "/campaigns",
      bgClass: "bg-[#E5F2F2]",
      borderClass: "border-[#C9E1E3]",
      accentText: "text-[#2C7585]",
    },
    {
      pillar: "PILLAR 03",
      tag: "Fellowships & Action",
      title: "Community Engagement",
      description:
        "Opportunities for people to participate, collaborate and improve their communities through local chapters, schools and civic fellowships.",
      imageUrl: "/why/pillar-community.jpg",
      imageAlt: "Indian youth and students sitting in circle on park grass collaborating with papers",
      link: "/get-involved",
      bgClass: "bg-[#F5F2E6]",
      borderClass: "border-[#E5DEC7]",
      accentText: "text-[#947833]",
    },
  ];

  return (
    <section ref={ref} className="w-full bg-[#FAF8F5] py-8 sm:py-12 lg:py-16 border-b border-[#E5E0D5] overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* ========================================================
            CENTERED HEADER WITH SCROLL REVEAL
            ======================================================== */}
        <div 
          className={`text-center max-w-2xl mx-auto mb-6 lg:mb-9 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Main Title */}
          <h2 className="text-[#0F1E28] font-display font-extrabold text-[26px] sm:text-4xl lg:text-[44px] leading-tight tracking-tight">
            From Awareness to Action
          </h2>

          {/* Subtitle */}
          <h3 className="text-[#111827] text-base sm:text-xl font-bold mt-1.5 lg:mt-2">
            From awareness to action.
          </h3>

          {/* Lead Paragraph */}
          <p className="text-[#4B5563] text-[13.5px] sm:text-base leading-relaxed mt-1.5 max-w-lg mx-auto">
            Moving beyond passive complaints to constructive cultural interventions across three interconnected pillars.
          </p>

          {/* CTA Button */}
          <div className="mt-3.5 lg:mt-4">
            <Link
              href="/campaigns"
              className="group inline-flex items-center gap-2 bg-[#D05C2B] hover:bg-[#B84E20] text-white text-xs sm:text-sm font-bold px-6 py-2.5 rounded-full shadow-xs hover:shadow-md transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* ========================================================
            THREE PILLAR CARDS GRID (Staggered Animation + Photo Zoom)
            ======================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {pillars.map((item, idx) => (
            <div
              key={item.pillar}
              className={`${item.bgClass} ${item.borderClass} border rounded-[18px] lg:rounded-[22px] overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${idx * 160 + 150}ms` }}
            >
              {/* Card Upper Content */}
              <div className="p-4 sm:p-6 pb-3.5 lg:pb-4 flex flex-col flex-grow">
                {/* Eyebrow Pillar Tag */}
                <div className="space-y-0.5">
                  <div className={`text-[10.5px] lg:text-[11px] font-bold uppercase tracking-wider ${item.accentText}`}>
                    {item.pillar}
                  </div>
                  <div className={`text-[12.5px] lg:text-[13px] font-semibold ${item.accentText}`}>
                    {item.tag}
                  </div>
                </div>

                {/* Card Title */}
                <h3 className="text-[#0F1E28] font-bold text-lg sm:text-[22px] mt-2 lg:mt-2.5 leading-snug">
                  {item.title}
                </h3>

                {/* Description Text */}
                <p className="text-[#374151] text-[12.5px] sm:text-[13.5px] leading-relaxed mt-1.5 lg:mt-2 flex-grow">
                  {item.description}
                </p>

                {/* Explore Work Link */}
                <div className="pt-3 lg:pt-4 mt-auto">
                  <Link
                    href={item.link}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#0F1E28] hover:text-[#D05C2B] transition-colors"
                  >
                    <span>Explore Work</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Card Bottom Photo: 100% Crisp Authentic Source Photography */}
              <div className="relative w-full h-[160px] sm:h-[200px] lg:h-[220px] overflow-hidden bg-slate-100 border-t border-black/5">
                <img
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
