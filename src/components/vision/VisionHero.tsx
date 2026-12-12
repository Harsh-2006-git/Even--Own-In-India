"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function VisionHero() {
  const [mounted, setMounted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    let ticking = false;
    const handleScroll = () => {
      if (mq.matches) return;
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollProgress(Math.min(Math.max(window.scrollY / 420, 0), 1));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      aria-labelledby="vision-hero-heading"
      className="relative w-full overflow-hidden bg-[#F8F7F2] border-b border-[#E6E4DA] flex flex-col lg:block"
    >
      {/* Subtle Top-Right Tricolour Ribbon Accent */}
      <svg
        className="hidden lg:block absolute top-0 right-0 w-[340px] h-[160px] pointer-events-none select-none z-10 opacity-70"
        viewBox="0 0 340 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M340 0 C250 18 190 70 135 160 L160 160 C210 82 262 34 340 18 Z" fill="#F47721" fillOpacity="0.28" />
        <path d="M340 20 C262 38 205 88 158 160 L180 160 C222 98 272 54 340 38 Z" fill="#FFFFFF" fillOpacity="0.65" />
        <path d="M340 40 C272 58 220 105 178 160 L198 160 C236 112 282 72 340 58 Z" fill="#21834E" fillOpacity="0.26" />
      </svg>

      {/* Right-Side Golden-Hour India Gate Photograph */}
      <div className="relative order-2 lg:order-none lg:absolute lg:inset-y-0 lg:right-0 w-full lg:w-[55%] xl:w-[53%] aspect-[16/10] sm:aspect-[16/8.5] lg:aspect-auto lg:h-full pointer-events-none select-none overflow-hidden">
        <img
          src="/about/india-gate-hero.jpg"
          alt="India Gate at golden hour surrounded by lush trees and Indian citizens walking together"
          className="w-full h-full object-cover object-[center_20%] will-change-transform transition-transform duration-75 ease-out"
          style={{
            transform: reducedMotion
              ? undefined
              : `translate3d(0, ${scrollProgress * 22}px, 0) scale(${1 + scrollProgress * 0.05})`,
          }}
        />
        {/* Left-to-Right Editorial Gradient Blend into #F8F7F2 */}
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #F8F7F2 0%, #F8F7F2 6%, rgba(248,247,242,0.92) 18%, rgba(248,247,242,0.48) 33%, rgba(248,247,242,0.08) 48%, rgba(248,247,242,0) 62%)",
          }}
        />
        {/* Mobile/Tablet Top Blend */}
        <div
          className="lg:hidden absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #F8F7F2 0%, rgba(248,247,242,0.22) 22%, rgba(248,247,242,0) 50%)",
          }}
        />
      </div>

      {/* Left-Side Content */}
      <div className="relative z-10 order-1 lg:order-none max-w-[1400px] w-full mx-auto px-[4%] lg:px-[5%] pt-9 pb-6 sm:py-12 lg:py-16 lg:min-h-[430px] flex items-center">
        <div
          className={`w-full lg:max-w-[52%] space-y-3.5 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="w-11 h-[3px] bg-[#F47721] rounded-full" aria-hidden="true" />
          <p className="text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.12em] text-[#103D29]">
            VISION 2047 // STRATEGIC HORIZON
          </p>

          <h1
            id="vision-hero-heading"
            className="font-display font-extrabold text-[clamp(2.1rem,3.4vw,3.2rem)] text-[#103D29] leading-[1.06] tracking-[-0.03em]"
          >
            <span
              className="block will-change-transform transition-transform duration-75 ease-out"
              style={{
                transform: reducedMotion ? undefined : `translate3d(${-scrollProgress * 42}px, 0, 0)`,
                opacity: reducedMotion ? 1 : Math.max(1 - scrollProgress * 0.45, 0.55),
              }}
            >
              Viksit Bharat begins with
            </span>
            <span
              className="block text-[#F47721] will-change-transform transition-transform duration-75 ease-out"
              style={{
                transform: reducedMotion ? undefined : `translate3d(${scrollProgress * 42}px, 0, 0)`,
                opacity: reducedMotion ? 1 : Math.max(1 - scrollProgress * 0.45, 0.55),
              }}
            >
              Viksit Nagrik.
            </span>
          </h1>

          <div
            className="space-y-3 will-change-transform transition-all duration-75 ease-out"
            style={{
              transform: reducedMotion ? undefined : `translate3d(0, ${scrollProgress * 22}px, 0)`,
              opacity: reducedMotion ? 1 : Math.max(1 - scrollProgress * 0.5, 0.5),
            }}
          >
            <p className="text-[16px] sm:text-[18px] font-bold text-[#172720] leading-snug pt-0.5 max-w-[560px]">
              Our ambition is to contribute to an India where responsible citizenship is an everyday practice.
            </p>

            <p className="text-[14px] sm:text-[15px] text-[#59615C] leading-[1.6] max-w-[540px]">
              A developed nation is built not only through infrastructure and economic progress, but through responsible citizens, strong communities and shared values.
            </p>
          </div>

          {/* Two CTA Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <a
              href="#vision-intro"
              className="group inline-flex items-center justify-center gap-2 bg-[#F47721] hover:bg-[#dc6414] text-white font-bold text-sm px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Explore Our Vision</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#proposed-roadmap"
              className="inline-flex items-center justify-center bg-white/85 hover:bg-[#103D29] text-[#103D29] hover:text-white border border-[#103D29]/30 hover:border-[#103D29] font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200"
            >
              Discover the Roadmap
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
