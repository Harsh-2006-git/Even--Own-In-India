"use client";

import { useEffect, useState } from "react";

export default function AboutHero() {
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
          const progress = Math.min(Math.max(window.scrollY / 420, 0), 1);
          setScrollProgress(progress);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const photoTransform = reducedMotion
    ? undefined
    : `translate3d(0, ${scrollProgress * 22}px, 0) scale(${1 + scrollProgress * 0.06})`;

  const headingLine1Transform = reducedMotion
    ? undefined
    : `translate3d(${-scrollProgress * 28}px, 0, 0)`;

  const headingLine2Transform = reducedMotion
    ? undefined
    : `translate3d(${scrollProgress * 28}px, 0, 0)`;

  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative w-full overflow-hidden bg-[#FAF9F5] border-b border-[#E5E4DA] flex flex-col lg:block"
    >
      {/* Right-Side Golden Hour India Gate Photograph */}
      <div className="relative order-2 lg:order-none lg:absolute lg:inset-y-0 lg:right-0 w-full lg:w-[50%] xl:w-[47%] aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-full pointer-events-none select-none overflow-hidden">
        <img
          src="/about/india-gate-hero.jpg"
          alt="India Gate at golden hour sunset with citizens walking along the boulevard"
          className="w-full h-full object-cover object-top will-change-transform transition-transform duration-75 ease-out origin-top"
          style={{ transform: photoTransform }}
        />
        {/* Smooth Left-to-Right Editorial Gradient Blend into #FAF9F5 */}
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #FAF9F5 0%, #FAF9F5 6%, rgba(250,249,245,0.9) 18%, rgba(250,249,245,0.48) 33%, rgba(250,249,245,0.1) 48%, rgba(250,249,245,0) 62%)",
          }}
        />
        {/* Top gradient blend on mobile/tablet so text transitions smoothly */}
        <div
          className="lg:hidden absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #FAF9F5 0%, rgba(250,249,245,0.18) 18%, rgba(250,249,245,0) 44%)",
          }}
        />
      </div>

      {/* Left-Side Text Content */}
      <div className="relative z-10 order-1 lg:order-none max-w-[1400px] w-full mx-auto px-[4%] lg:px-[5%] pt-8 pb-5 sm:py-11 lg:py-14 lg:min-h-[385px] xl:min-h-[415px] flex items-center">
        <div
          className={`max-w-[780px] transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Small Saffron Orange Decorative Line */}
          <div className="w-11 h-[3px] bg-[#F36C16] rounded-full mb-3.5" aria-hidden="true" />

          {/* Section Label */}
          <p className="text-[16px] sm:text-[17px] font-bold text-[#164B32] tracking-tight mb-2">
            About Us
          </p>

          {/* Main Dominant Heading with Subtle Homepage-Style Kinetic Split on Scroll */}
          <h1
            id="about-hero-heading"
            className="font-display font-extrabold text-[clamp(2rem,3.35vw,3.15rem)] text-[#172820] leading-[1.1] tracking-[-0.03em]"
          >
            <span
              className="block will-change-transform transition-transform duration-75 ease-out"
              style={{
                transform: headingLine1Transform,
                opacity: reducedMotion ? 1 : Math.max(1 - scrollProgress * 0.45, 0.55),
              }}
            >
              Citizenship is not just
            </span>
            <span
              className="block sm:whitespace-nowrap will-change-transform transition-transform duration-75 ease-out"
              style={{
                transform: headingLine2Transform,
                opacity: reducedMotion ? 1 : Math.max(1 - scrollProgress * 0.45, 0.55),
              }}
            >
              what we are. It is <span className="text-[#F36C16]">what we do.</span>
            </span>
          </h1>

          {/* Supporting Description */}
          <p
            className="mt-3.5 text-[16px] sm:text-[17.5px] text-[#59615C] leading-[1.55] max-w-[590px] transition-opacity duration-75"
            style={{
              opacity: reducedMotion ? 1 : Math.max(1 - scrollProgress * 0.55, 0.45),
            }}
          >
            An independent, citizen-led initiative working to promote responsible citizenship and inspire positive behavioural change.
          </p>
        </div>
      </div>
    </section>
  );
}
