"use client";

import { Handshake, Users, TrendingUp, Leaf } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const FOUNDATIONAL_PILLARS = [
  {
    title: "Ownership",
    description:
      "Begin with what each of us can do. Take responsibility for our actions and their consequences.",
    icon: Handshake,
  },
  {
    title: "Respect",
    description:
      "Recognise that shared spaces and shared lives require consideration, empathy and respect.",
    icon: Users,
  },
  {
    title: "Participation",
    description:
      "Move beyond awareness towards meaningful individual and collective contribution.",
    icon: TrendingUp,
  },
  {
    title: "Positive Change",
    description:
      "Encourage change through knowledge, stories and practical action rather than blame.",
    icon: Leaf,
  },
];

export default function FoundationalValues() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      ref={ref}
      aria-labelledby="foundational-values-heading"
      className="w-full bg-[#FAF9F5] py-9 md:py-12 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-6 items-center">
          {/* LEFT INTRODUCTION COLUMN */}
          <div
            className={`lg:col-span-3 space-y-2 lg:pr-2 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="w-9 h-[2.5px] bg-[#F36C16] rounded-full mb-2.5" aria-hidden="true" />
            <span className="block text-[13px] font-bold text-[#164B32] tracking-wide">
              Foundational Values
            </span>
            <h2
              id="foundational-values-heading"
              className="font-display font-extrabold text-[clamp(1.75rem,2.3vw,2.2rem)] text-[#172820] leading-[1.12] tracking-[-0.025em]"
            >
              What <span className="text-[#F36C16]">Guides Us</span>
            </h2>
            <p className="text-[14px] sm:text-[14.5px] text-[#59615C] leading-[1.58] pt-1 max-w-[320px]">
              Constructive, empowering principles rather than blame or moral policing.
            </p>
          </div>

          {/* RIGHT FOUR VALUE CARDS (Staggered Entrance like Homepage) */}
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-5 items-stretch">
            {FOUNDATIONAL_PILLARS.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <article
                  key={principle.title}
                  className={`group bg-white border border-[#E5E4DA] rounded-[18px] px-4 py-5 sm:px-5 sm:py-6 shadow-[0_4px_18px_rgba(20,40,32,0.04)] hover:-translate-y-2 hover:shadow-[0_14px_28px_rgba(20,40,32,0.09)] hover:border-[#21834E]/45 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:hover:translate-y-0 flex flex-col items-center text-center h-full ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${index * 120 + 120}ms` }}
                >
                  {/* Top Small Light-Green Badge */}
                  <span className="inline-flex items-center justify-center bg-[#E4EFE6] text-[#164B32] text-[11px] font-bold px-3 py-0.5 rounded-full mb-3.5">
                    Pillar 0{index + 1}
                  </span>

                  {/* Dark-Green Circular Icon Container with White Line Icon */}
                  <div className="w-[52px] h-[52px] rounded-full bg-[#143B27] group-hover:bg-[#164B32] group-hover:scale-110 transition-all duration-300 motion-reduce:transition-none motion-reduce:group-hover:scale-100 flex items-center justify-center text-white mb-3.5 shadow-xs">
                    <Icon className="w-[22px] h-[22px]" strokeWidth={1.9} />
                  </div>

                  {/* Bold Centered Heading */}
                  <h3 className="font-display font-bold text-[15.5px] sm:text-[16px] text-[#172820] leading-[1.25] mb-2">
                    {principle.title}
                  </h3>

                  {/* Compact Readable Description */}
                  <p className="text-[12.5px] sm:text-[13px] text-[#59615C] leading-[1.52]">
                    {principle.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
