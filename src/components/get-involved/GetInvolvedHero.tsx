"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function GetInvolvedHero() {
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
      aria-labelledby="get-involved-hero-heading"
      className="relative w-full overflow-hidden bg-[#F8F7F2] border-b border-[#E6E4DA] flex flex-col lg:block"
    >
      {/* Right-Side Documentary Volunteers Photograph */}
      <div className="relative order-2 lg:order-none lg:absolute lg:inset-y-0 lg:right-0 w-full lg:w-[55%] xl:w-[53%] aspect-[16/10] sm:aspect-[16/8.5] lg:aspect-auto lg:h-full pointer-events-none select-none overflow-hidden">
        <img
          src="/why/planting.jpg"
          alt="Group of young Indian volunteers planting a sapling together in a community park"
          className="w-full h-full object-cover object-[center_35%] will-change-transform transition-transform duration-75 ease-out"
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
          {/* Subtle Saffron-Green Decorative Accent */}
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-8 h-[3px] bg-[#F26B21] rounded-full" />
            <span className="w-4 h-[3px] bg-[#21834E] rounded-full" />
          </div>

          <p className="text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.12em] text-[#103D28]">
            GET INVOLVED // COLLECTIVE ACTION
          </p>

          <h1
            id="get-involved-hero-heading"
            className="font-display font-extrabold text-[clamp(2.1rem,3.4vw,3.2rem)] text-[#103D28] leading-[1.06] tracking-[-0.03em]"
          >
            <span
              className="block will-change-transform transition-transform duration-75 ease-out"
              style={{
                transform: reducedMotion ? undefined : `translate3d(${-scrollProgress * 36}px, 0, 0)`,
                opacity: reducedMotion ? 1 : Math.max(1 - scrollProgress * 0.45, 0.55),
              }}
            >
              There is a place for you
            </span>
            <span
              className="block text-[#F26B21] will-change-transform transition-transform duration-75 ease-out"
              style={{
                transform: reducedMotion ? undefined : `translate3d(${scrollProgress * 36}px, 0, 0)`,
                opacity: reducedMotion ? 1 : Math.max(1 - scrollProgress * 0.45, 0.55),
              }}
            >
              in this movement.
            </span>
          </h1>

          <p className="text-[15px] sm:text-[16.5px] text-[#59615C] leading-[1.6] max-w-[540px] pt-1">
            You don&apos;t need a title or a platform to make a difference. Start with one action. Bring others along. Help build the India we want.
          </p>

          {/* Two CTA Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <a
              href="#ways-to-participate"
              className="group inline-flex items-center justify-center gap-2 bg-[#F26B21] hover:bg-[#dc5b14] text-white font-bold text-sm px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Explore Ways to Participate</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#expression-of-interest"
              className="group inline-flex items-center justify-center gap-2 bg-white/85 hover:bg-[#103D28] text-[#103D28] hover:text-white border border-[#103D28]/30 hover:border-[#103D28] font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200"
            >
              <span>Express Your Interest</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
