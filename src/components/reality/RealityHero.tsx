"use client";

import { useEffect, useState } from "react";

export default function RealityHero() {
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
      aria-labelledby="reality-hero-heading"
      className="relative w-full overflow-hidden bg-[#FBFAF6] border-b border-[#E6E4DA] flex flex-col lg:block"
    >
      {/* Right-Side Documentary India Gate Photograph */}
      <div className="relative order-2 lg:order-none lg:absolute lg:inset-y-0 lg:right-0 w-full lg:w-[58%] xl:w-[56%] aspect-[16/10] sm:aspect-[16/8.5] lg:aspect-auto lg:h-full pointer-events-none select-none overflow-hidden">
        <img
          src="/reality/hero-india-gate.jpg"
          alt="India Gate at golden hour with urban gathering and foreground litter in a public area"
          className="w-full h-full object-cover object-[center_42%] will-change-transform transition-transform duration-75 ease-out origin-center"
          style={{
            transform: reducedMotion
              ? undefined
              : `translate3d(0, ${scrollProgress * 24}px, 0) scale(${1 + scrollProgress * 0.06})`,
          }}
        />
        {/* Smooth Left-to-Right Editorial Gradient Blend into #FBFAF6 */}
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #FBFAF6 0%, #FBFAF6 5%, rgba(251,250,246,0.9) 14%, rgba(251,250,246,0.42) 25%, rgba(251,250,246,0.06) 36%, rgba(251,250,246,0) 46%)",
          }}
        />
        {/* Mobile/Tablet Top Gradient Blend */}
        <div
          className="lg:hidden absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #FBFAF6 0%, rgba(251,250,246,0.22) 22%, rgba(251,250,246,0) 50%)",
          }}
        />
      </div>

      {/* Left-Side Text Content */}
      <div className="relative z-10 order-1 lg:order-none max-w-[1400px] w-full mx-auto px-[4%] lg:px-[5%] pt-7 pb-5 sm:py-9 lg:py-10 lg:min-h-[385px] xl:min-h-[410px] flex items-center">
        <div
          className={`w-full lg:max-w-[48%] space-y-2.5 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Short Saffron Orange Horizontal Line */}
          <div className="w-10 h-[3px] bg-[#F36C16] rounded-full mb-2.5" aria-hidden="true" />

          {/* Section Label */}
          <p className="text-[13px] sm:text-[14px] font-bold text-[#123F2B] tracking-tight">
            The Reality // Evidence &amp; Sourced Research
          </p>

          {/* Main Heading with Kinetic Split on Scroll */}
          <h1
            id="reality-hero-heading"
            className="font-display font-extrabold text-[clamp(2rem,3.1vw,2.85rem)] text-[#123F2B] leading-[1.07] tracking-[-0.03em]"
          >
            <span
              className="block will-change-transform transition-transform duration-75 ease-out"
              style={{
                transform: reducedMotion ? undefined : `translate3d(${-scrollProgress * 36}px, 0, 0)`,
                opacity: reducedMotion ? 1 : Math.max(1 - scrollProgress * 0.45, 0.55),
              }}
            >
              The cost of our
            </span>
            <span
              className="block will-change-transform transition-transform duration-75 ease-out"
              style={{
                transform: reducedMotion ? undefined : `translate3d(${scrollProgress * 36}px, 0, 0)`,
                opacity: reducedMotion ? 1 : Math.max(1 - scrollProgress * 0.45, 0.55),
              }}
            >
              everyday <span className="text-[#F36C16]">choices.</span>
            </span>
          </h1>

          {/* Supporting Content */}
          <div
            className="pt-1 space-y-2 text-[13.5px] sm:text-[14px] text-[#59615C] leading-[1.52] max-w-[540px] will-change-transform transition-all duration-75 ease-out"
            style={{
              transform: reducedMotion ? undefined : `translate3d(0, ${scrollProgress * 18}px, 0)`,
              opacity: reducedMotion ? 1 : Math.max(1 - scrollProgress * 0.5, 0.5),
            }}
          >
            <p>
              What happens when public property is damaged, rules are ignored, or shared spaces are treated as somebody else&apos;s responsibility?
            </p>
            <p>
              The consequences are visible all around us: damaged infrastructure, unsafe roads, polluted surroundings, unnecessary public expenditure and a diminished quality of life.
            </p>
            <p>
              This section brings together evidence, research and real-world examples of everyday civic behaviour.
            </p>
            <p>
              The intention is not to blame or stereotype citizens. It is to encourage reflection and ask an important question:{" "}
              <strong className="font-bold text-[#172820]">
                What can each of us do differently?
              </strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
