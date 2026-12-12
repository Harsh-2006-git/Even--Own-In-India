"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function CampaignsHero() {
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
      aria-labelledby="campaigns-hero-heading"
      className="relative w-full overflow-hidden bg-[#F8F7F2] border-b border-[#E6E4DA] flex flex-col lg:block"
    >
      {/* Right-Side Documentary Civic-Awareness Photograph */}
      <div className="relative order-2 lg:order-none lg:absolute lg:inset-y-0 lg:right-0 w-full lg:w-[55%] xl:w-[53%] aspect-[16/10] sm:aspect-[16/8.5] lg:aspect-auto lg:h-full pointer-events-none select-none overflow-hidden">
        <img
          src="/campaigns/hero-campaigns.jpg"
          alt="Diverse group of Indian citizens participating in a community civic-awareness initiative in a sunlit urban park"
          className="w-full h-full object-cover object-[center_35%] will-change-transform transition-transform duration-75 ease-out"
          style={{
            transform: reducedMotion
              ? undefined
              : `translate3d(0, ${scrollProgress * 22}px, 0) scale(${1 + scrollProgress * 0.05})`,
          }}
        />
        {/* Soft Left-to-Right Editorial Gradient Blend into #F8F7F2 */}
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

      {/* Left-Side Text Content */}
      <div className="relative z-10 order-1 lg:order-none max-w-[1400px] w-full mx-auto px-[4%] lg:px-[5%] pt-9 pb-6 sm:py-12 lg:py-16 lg:min-h-[430px] flex items-center">
        <div
          className={`w-full lg:max-w-[50%] space-y-3.5 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Accent Line + Eyebrow */}
          <div className="w-11 h-[3px] bg-[#F47721] rounded-full" aria-hidden="true" />
          <p className="text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.12em] text-[#103D29]">
            CAMPAIGNS // PUBLIC MOVEMENT
          </p>

          {/* Main Heading */}
          <h1
            id="campaigns-hero-heading"
            className="font-display font-extrabold text-[clamp(2.15rem,3.5vw,3.25rem)] text-[#103D29] leading-[1.06] tracking-[-0.03em]"
          >
            Small changes.
            <br />
            <span className="text-[#F47721]">Shared responsibility.</span>
          </h1>

          {/* Supporting Statement */}
          <p className="text-[16px] sm:text-[18px] font-bold text-[#172720] leading-snug pt-0.5">
            Awareness is the beginning. Behavioural change is the goal.
          </p>

          {/* Additional Description */}
          <p className="text-[14px] sm:text-[15px] text-[#59615C] leading-[1.6] max-w-[540px]">
            Everyday choices shape the country we share. Through targeted public campaigns, compelling storytelling and practical civic actions, we encourage individuals and communities to take responsibility for a better India.
          </p>

          {/* Two CTA Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <a
              href="#campaign-themes"
              className="group inline-flex items-center justify-center gap-2 bg-[#F47721] hover:bg-[#dc6414] text-white font-bold text-sm px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Explore Campaigns</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#signature-series"
              className="inline-flex items-center justify-center bg-white/85 hover:bg-[#103D29] text-[#103D29] hover:text-white border border-[#103D29]/30 hover:border-[#103D29] font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200"
            >
              Our Approach
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
