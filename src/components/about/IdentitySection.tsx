"use client";

import { Armchair, Car, Users, Sprout } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const DAILY_QUESTIONS = [
  {
    text: "How we treat public spaces.",
    icon: Armchair,
  },
  {
    text: "How we follow traffic rules.",
    icon: Car,
  },
  {
    text: "How we respect others.",
    icon: Users,
  },
  {
    text: "How we care for our surroundings and contribute to our communities.",
    icon: Sprout,
  },
];

export default function IdentitySection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      ref={ref}
      aria-labelledby="who-we-are-heading"
      className="w-full bg-white py-9 md:py-12 border-b border-[#E5E4DA] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%]">
        {/* Three-Part Composition: Photo (Left) | Identity Copy (Middle) | Daily Questions Panel (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* LEFT: Citizen Holding Indian National Flag Photo */}
          <div
            className={`lg:col-span-5 flex flex-col justify-between gap-3.5 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="group overflow-hidden rounded-[16px] border border-[#E5E4DA] shadow-[0_8px_22px_rgba(20,40,32,0.08)] bg-[#FAF9F5]">
              <img
                src="/about/citizen-flag-identity.jpg"
                alt="An Indian citizen holding the national tricolour flag amidst a civic gathering near India Gate"
                className="w-full aspect-[16/10] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>

            {/* Mobile/Tablet Light-Green Info Bar */}
            <div className="lg:hidden flex items-center gap-3 bg-[#EAF3ED] border border-[#CFE2D5] rounded-xl px-4 py-2.5">
              <div className="w-8 h-8 rounded-full bg-white border border-[#CFE2D5] flex items-center justify-center text-[#164B32] shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <p className="text-[13.5px] font-medium text-[#172820] leading-snug">
                These seemingly small actions collectively shape the society we live in.
              </p>
            </div>
          </div>

          {/* MIDDLE: Our Identity / Who We Are */}
          <div
            className={`lg:col-span-4 flex flex-col justify-between gap-4 transition-all duration-700 delay-150 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="space-y-2.5">
              <div className="w-9 h-[2.5px] bg-[#F36C16] rounded-full" aria-hidden="true" />
              <span className="block text-[13px] font-bold text-[#164B32] tracking-wide uppercase">
                Our Identity
              </span>
              <h2
                id="who-we-are-heading"
                className="font-display font-extrabold text-[clamp(1.75rem,2.4vw,2.2rem)] text-[#172820] leading-[1.1] tracking-[-0.025em]"
              >
                Who We Are
              </h2>
              <div className="pt-1 space-y-3 text-[14.5px] text-[#59615C] leading-[1.6]">
                <p>
                  Own It India is an independent, citizen-led initiative working to promote responsible citizenship and inspire positive behavioural change.
                </p>
                <p>
                  We believe that the country we experience is shaped not only by large decisions and national ambitions, but also by the everyday choices of its people.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Vertically Aligned Civic Questions Panel */}
          <aside
            aria-label="Daily civic responsibility questions"
            className={`lg:col-span-3 lg:row-span-2 bg-[#FAF9F5] border border-[#E5E4DA] rounded-[16px] p-5 flex flex-col justify-center transition-all duration-700 delay-200 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <h3 className="font-display font-bold text-[15px] text-[#172820] leading-snug mb-3.5 pb-2.5 border-b border-[#E5E4DA]">
              The questions we ask every day:
            </h3>

            <ul className="space-y-3">
              {DAILY_QUESTIONS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.text}
                    className={`flex items-start gap-2.5 transition-all duration-500 motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                      inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                    }`}
                    style={{ transitionDelay: `${220 + idx * 90}ms` }}
                  >
                    <div className="w-8 h-8 rounded-full bg-[#E6F1EA] border border-[#CFE2D5] flex items-center justify-center text-[#164B32] shrink-0 mt-0.5">
                      <Icon className="w-[15px] h-[15px]" strokeWidth={1.9} />
                    </div>
                    <span className="text-[13.5px] text-[#172820] leading-[1.45] pt-0.5">
                      {item.text}
                    </span>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Desktop Horizontal Light-Green Info Bar spanning columns 1–9 beneath Photo + Copy */}
          <div
            className={`hidden lg:flex lg:col-span-9 items-center gap-3.5 bg-[#EAF3ED] border border-[#CFE2D5] rounded-xl px-4 py-2.5 transition-all duration-700 delay-300 motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            <div className="w-9 h-9 rounded-full bg-white border border-[#CFE2D5] flex items-center justify-center text-[#164B32] shrink-0">
              <Users className="w-[18px] h-[18px]" strokeWidth={1.85} />
            </div>
            <p className="text-[14px] font-medium text-[#172820]">
              These seemingly small actions collectively shape the society we live in.
            </p>
          </div>
        </div>

        {/* Clean Section Divider after the Identity Grid & Info Bar */}
        <div
          className={`my-7 sm:my-8 flex items-center gap-4 transition-all duration-700 delay-300 motion-reduce:transition-none motion-reduce:opacity-100 ${
            inView ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden="true"
        >
          <div className="flex-1 h-px bg-[#E5E4DA]" />
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#F36C16]" />
            <span className="w-2 h-2 rounded-full bg-white border border-[#D8D5CC]" />
            <span className="w-2 h-2 rounded-full bg-[#21834E]" />
          </div>
          <div className="flex-1 h-px bg-[#E5E4DA]" />
        </div>

        {/* Centered Editorial Paragraph & Prominent Statement */}
        <div
          className={`max-w-[1220px] mx-auto text-center space-y-3.5 transition-all duration-700 delay-400 motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <p className="text-[14.5px] sm:text-[15.5px] text-[#59615C] leading-[1.6] mx-auto">
            Through communication, storytelling, public campaigns, civic education, research and community engagement, Own It India
            <br className="hidden lg:block" />{" "}
            <span className="text-[#172820] font-medium">
              seeks to make responsible citizenship more visible, relatable and achievable.
            </span>
          </p>

          {/* Statement Flanked by Tricolour-Inspired Decorative Lines */}
          <div className="flex items-center justify-center gap-4 sm:gap-5 pt-0.5">
            <div className="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-8 h-[2px] rounded-full bg-[#21834E]" />
              <span className="w-8 h-[2px] rounded-full bg-[#F36C16]" />
            </div>

            <p className="font-display font-bold text-[15.5px] sm:text-[17px] lg:text-[18px] xl:text-[19px] text-[#172820] leading-snug lg:whitespace-nowrap">
              We believe that a better India begins when each of us takes ownership of our role in building it.
            </p>

            <div className="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-8 h-[2px] rounded-full bg-[#F36C16]" />
              <span className="w-8 h-[2px] rounded-full bg-[#21834E]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
