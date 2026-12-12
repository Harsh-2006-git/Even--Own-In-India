"use client";

import { ROADMAP_MILESTONES } from "@/data/visionData";
import { useInView } from "@/hooks/useInView";

export default function RoadmapTimeline() {
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true });

  return (
    <section
      id="proposed-roadmap"
      ref={ref}
      aria-labelledby="roadmap-heading"
      className="w-full bg-white py-12 md:py-16 border-b border-[#E6E4DA] scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%]">
        {/* Section Header */}
        <div
          className={`max-w-2xl mb-10 md:mb-12 space-y-2.5 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="w-10 h-[3px] bg-[#F47721] rounded-full mb-3" aria-hidden="true" />
          <span className="block text-[12px] font-bold uppercase tracking-[0.14em] text-[#21834E]">
            STRATEGIC TIMELINE
          </span>
          <h2
            id="roadmap-heading"
            className="font-display font-extrabold text-[clamp(1.9rem,2.9vw,2.65rem)] text-[#103D29] leading-[1.1] tracking-[-0.03em]"
          >
            Proposed <span className="text-[#F47721]">Roadmap</span>
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#59615C] leading-relaxed">
            A generational, milestone-driven pathway towards 2047.
          </p>
        </div>

        {/* DESKTOP: Connected Horizontal 5-Stage Timeline */}
        <div className="hidden lg:block relative">
          {/* Thin Green Timeline Connector Line with Animated Sweep */}
          <div
            className="absolute top-[22px] left-[10%] right-[10%] h-[2.5px] bg-[#E6E4DA]"
            aria-hidden="true"
          >
            <div
              className={`h-full bg-gradient-to-r from-[#F47721] via-[#21834E] to-[#103D29] origin-left transition-transform duration-1000 ease-out motion-reduce:transition-none motion-reduce:scale-x-100 ${
                inView ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </div>

          <div className="grid grid-cols-5 gap-4 xl:gap-5 relative z-10">
            {ROADMAP_MILESTONES.map((milestone, idx) => {
              const isCurrent = milestone.status === "Current Phase";
              const isSaffron = idx % 2 === 0;
              return (
                <div
                  key={milestone.period}
                  className={`flex flex-col transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${idx * 120 + 120}ms` }}
                >
                  {/* Milestone Marker Node */}
                  <div className="flex justify-center mb-5">
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center font-display font-black text-xs shadow-sm border-4 border-white transition-transform duration-500 motion-reduce:transition-none motion-reduce:scale-100 ${
                        inView ? "scale-100" : "scale-75"
                      } ${
                        isCurrent
                          ? "bg-[#F47721] text-white ring-2 ring-[#F47721]/30"
                          : isSaffron
                          ? "bg-[#F47721] text-white"
                          : "bg-[#21834E] text-white"
                      }`}
                      style={{ transitionDelay: `${idx * 120 + 180}ms` }}
                    >
                      {milestone.stageNumber}
                    </div>
                  </div>

                  {/* Connected Milestone Card */}
                  <article
                    className={`rounded-[18px] p-5 flex flex-col justify-between flex-1 border transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                      isCurrent
                        ? "bg-[#E7F0E8] border-[#103D29]/45 shadow-[0_6px_22px_rgba(16,61,41,0.08)]"
                        : "bg-[#F8F7F2] border-[#E6E4DA] shadow-[0_4px_14px_rgba(16,61,41,0.03)]"
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#F47721]">
                          Stage {milestone.stageNumber}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            isCurrent
                              ? "bg-[#103D29] text-white"
                              : "bg-white border border-[#D4DFD7] text-[#59615C]"
                          }`}
                        >
                          {milestone.status}
                        </span>
                      </div>

                      <div className="font-display font-black text-[22px] xl:text-[24px] text-[#103D29] leading-none">
                        {milestone.period}
                      </div>

                      <h3 className="font-display font-extrabold text-[17px] text-[#172720] pt-0.5">
                        {milestone.stage}
                      </h3>

                      <p className="text-[12.5px] xl:text-[13px] text-[#59615C] leading-[1.58]">
                        {milestone.description}
                      </p>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* MOBILE & TABLET: Vertical Connected Timeline Progression */}
        <div className="lg:hidden relative pl-8 sm:pl-10 space-y-5 before:content-[''] before:absolute before:left-[15px] sm:before:left-[19px] before:top-4 before:bottom-4 before:w-[2.5px] before:bg-gradient-to-b before:from-[#F47721] before:via-[#21834E] before:to-[#103D29]">
          {ROADMAP_MILESTONES.map((milestone, idx) => {
            const isCurrent = milestone.status === "Current Phase";
            const isSaffron = idx % 2 === 0;
            return (
              <div
                key={milestone.period}
                className={`relative transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${idx * 90 + 80}ms` }}
              >
                {/* Marker Node */}
                <div
                  className={`absolute -left-8 sm:-left-10 top-5 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-display font-black text-[11px] sm:text-xs text-white border-4 border-white shadow-sm ${
                    isSaffron ? "bg-[#F47721]" : "bg-[#21834E]"
                  }`}
                >
                  {milestone.stageNumber}
                </div>

                {/* Milestone Card */}
                <article
                  className={`rounded-[16px] p-5 border ${
                    isCurrent
                      ? "bg-[#E7F0E8] border-[#103D29]/40 shadow-sm"
                      : "bg-[#F8F7F2] border-[#E6E4DA]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-display font-black text-xl text-[#103D29]">
                        {milestone.period}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#F47721]">
                        Stage {milestone.stageNumber}
                      </span>
                    </div>
                    <span
                      className={`text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        isCurrent
                          ? "bg-[#103D29] text-white"
                          : "bg-white border border-[#D4DFD7] text-[#59615C]"
                      }`}
                    >
                      {milestone.status}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-lg text-[#172720] mb-1">
                    {milestone.stage}
                  </h3>
                  <p className="text-[13.5px] text-[#59615C] leading-relaxed">
                    {milestone.description}
                  </p>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
