"use client";

import { useInView } from "@/hooks/useInView";

export default function VisionIntro() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="vision-intro"
      ref={ref}
      aria-labelledby="vision-intro-heading"
      className="w-full bg-white py-12 md:py-16 border-b border-[#E6E4DA] scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT: Editorial Copy */}
          <div
            className={`lg:col-span-6 space-y-4 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="space-y-2">
              <span className="block text-[12px] font-bold uppercase tracking-[0.14em] text-[#21834E]">
                OUR LONG-TERM AMBITION
              </span>
              <h2
                id="vision-intro-heading"
                className="font-display font-extrabold text-[clamp(1.85rem,2.7vw,2.55rem)] text-[#103D29] leading-[1.1] tracking-[-0.03em]"
              >
                A better India is built by{" "}
                <span className="text-[#F47721]">responsible citizens.</span>
              </h2>
              {/* Tricolour Accent Bar */}
              <div className="w-28 h-[3px] rounded-full flex overflow-hidden pt-0.5" aria-hidden="true">
                <span className="w-1/3 h-full bg-[#F47721]" />
                <span className="w-1/3 h-full bg-[#E6E4DA]" />
                <span className="w-1/3 h-full bg-[#21834E]" />
              </div>
            </div>

            <div className="space-y-3.5 text-[15px] sm:text-[15.5px] text-[#59615C] leading-[1.68] pt-1">
              <p className="font-bold text-[17px] text-[#103D29]">
                Viksit Bharat begins with Viksit Nagrik.
              </p>
              <p>
                India&apos;s journey towards 2047 presents an opportunity to strengthen not just institutions and infrastructure, but also the everyday civic values that shape our society.
              </p>
              <p>
                Our ambition is to contribute to an India where individuals take ownership of their actions, communities participate actively, and responsible citizenship becomes an everyday practice.
              </p>
            </div>
          </div>

          {/* RIGHT: Diverse Citizens Community Initiative Photo */}
          <div
            className={`lg:col-span-6 transition-all duration-700 delay-150 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="relative overflow-hidden rounded-[22px] border border-[#E6E4DA] shadow-[0_12px_32px_rgba(16,61,41,0.09)] bg-[#F8F7F2]">
              <img
                src="/campaigns/hero-campaigns.jpg"
                alt="Diverse Indian citizens collaborating together in a community civic initiative"
                loading="lazy"
                className="w-full aspect-[16/10] object-cover object-[center_35%]"
              />
              {/* Subtle Tricolour Bottom Strip */}
              <div className="w-full h-1 flex" aria-hidden="true">
                <span className="w-1/3 h-full bg-[#F47721]" />
                <span className="w-1/3 h-full bg-white" />
                <span className="w-1/3 h-full bg-[#21834E]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
