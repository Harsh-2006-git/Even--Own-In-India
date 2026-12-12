"use client";

import { ShieldCheck } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function GovernanceDisclaimer() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      ref={ref}
      aria-label="Governance and Transparency"
      className="w-full bg-[#F8F7F2] py-8 md:py-10 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%]">
        <div
          className={`bg-[#E7F0E8]/85 border border-[#CFE0D4] rounded-[16px] px-6 py-5 sm:px-8 sm:py-6 flex items-start gap-4 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="w-10 h-10 rounded-full bg-[#103D29] text-white flex items-center justify-center shrink-0 mt-0.5">
            <ShieldCheck className="w-5 h-5" strokeWidth={2} />
          </div>
          <div className="space-y-1">
            <h2 className="font-display font-bold text-[15px] sm:text-base text-[#103D29]">
              Governance &amp; Transparency
            </h2>
            <p className="text-[13.5px] sm:text-[14.5px] text-[#3F4D45] leading-relaxed">
              The five initiatives and roadmap describe long-term ambitions and should not be presented as fully operational programmes unless and until they are launched.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
