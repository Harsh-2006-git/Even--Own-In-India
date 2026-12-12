"use client";

import {
  Users,
  Handshake,
  Building2,
  BookOpen,
  ArrowDown,
  CheckCircle2,
} from "lucide-react";
import type { ParticipationOption } from "@/lib/submitInterest";
import { useInView } from "@/hooks/useInView";

interface PathwayItem {
  option: ParticipationOption;
  description: string;
  icon: typeof Users;
}

const PATHWAYS: PathwayItem[] = [
  {
    option: "Volunteer",
    description:
      "Bring your time, skills and energy to campaigns and community initiatives.",
    icon: Users,
  },
  {
    option: "Collaborate",
    description:
      "Work with us on research, communication, education and public campaigns.",
    icon: Handshake,
  },
  {
    option: "Partner",
    description:
      "Opportunities for schools, colleges, civil society organisations, and institutions.",
    icon: Building2,
  },
  {
    option: "Share Story",
    description:
      "Tell us about an individual or community making a positive difference.",
    icon: BookOpen,
  },
];

interface WaysToParticipateProps {
  selectedOption: ParticipationOption;
  onSelectOption: (option: ParticipationOption) => void;
}

export default function WaysToParticipate({
  selectedOption,
  onSelectOption,
}: WaysToParticipateProps) {
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true });

  return (
    <section
      id="ways-to-participate"
      ref={ref}
      aria-labelledby="ways-to-participate-heading"
      className="w-full bg-white py-9 md:py-12 border-b border-[#E6E4DA] scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%]">
        {/* Section Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7 md:mb-9 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="max-w-2xl space-y-1.5">
            <div className="w-9 h-[3px] bg-[#F26B21] rounded-full mb-2.5" aria-hidden="true" />
            <span className="block text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#21834E]">
              Pathways
            </span>
            <h2
              id="ways-to-participate-heading"
              className="font-display font-extrabold text-[clamp(1.75rem,2.6vw,2.35rem)] text-[#103D28] leading-[1.1] tracking-[-0.03em]"
            >
              Ways to <span className="text-[#F26B21]">Participate</span>
            </h2>
          </div>

          <p className="text-[14px] sm:text-[15px] text-[#59615C] md:text-right max-w-sm">
            Choose how you wish to lend your voice, time, and agency.
          </p>
        </div>

        {/* Four Compact Interactive Participation Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 items-stretch">
          {PATHWAYS.map((pathway, idx) => {
            const Icon = pathway.icon;
            const isSelected = selectedOption === pathway.option;

            return (
              <article
                key={pathway.option}
                onClick={() => onSelectOption(pathway.option)}
                className={`group cursor-pointer rounded-[16px] p-5 border transition-all duration-300 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:hover:translate-y-0 flex flex-col justify-between h-full relative overflow-hidden ${
                  isSelected
                    ? "bg-[#E7F0E8]/75 border-[#103D28] ring-1 ring-[#103D28]/20 shadow-[0_10px_24px_rgba(16,61,40,0.1)] -translate-y-0.5"
                    : "bg-[#F8F7F2] border-[#E6E4DA] shadow-[0_2px_10px_rgba(16,61,40,0.03)] hover:-translate-y-1 hover:shadow-[0_10px_22px_rgba(16,61,40,0.07)] hover:border-[#21834E]/45"
                } ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${idx * 90 + 80}ms` }}
              >
                {/* Top Active Saffron Accent Line when Selected */}
                {isSelected && (
                  <div className="absolute top-0 inset-x-0 h-[3px] bg-[#F26B21]" aria-hidden="true" />
                )}

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                        isSelected
                          ? "bg-[#103D28] text-white"
                          : "bg-white border border-[#E6E4DA] text-[#103D28] group-hover:bg-[#103D28] group-hover:text-white"
                      }`}
                    >
                      <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
                    </div>

                    <span
                      className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                        isSelected
                          ? "bg-white text-[#103D28] border border-[#CFE0D4]"
                          : "text-[#59615C]/70"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-[18px] text-[#172720] leading-snug pt-0.5">
                    {pathway.option}
                  </h3>

                  <p className="text-[13px] text-[#59615C] leading-[1.52]">
                    {pathway.description}
                  </p>
                </div>

                <div className="pt-3.5 mt-4 border-t border-[#E6E4DA] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectOption(pathway.option);
                    }}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full transition-all duration-200 ${
                      isSelected
                        ? "bg-[#103D28] text-white"
                        : "bg-white border border-[#E6E4DA] text-[#F26B21] group-hover:bg-[#F26B21] group-hover:text-white group-hover:border-[#F26B21]"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FFAE75]" />
                        <span>Selected</span>
                      </>
                    ) : (
                      <>
                        <span>Select</span>
                        <ArrowDown className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
