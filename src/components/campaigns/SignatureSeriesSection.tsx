"use client";

import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import { CONTENT_SERIES_DATA } from "@/data/campaignsData";
import { useInView } from "@/hooks/useInView";

export default function SignatureSeriesSection() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });
  const [s1, s2, s3, s4, s5, s6] = CONTENT_SERIES_DATA;

  return (
    <section
      id="signature-series"
      ref={ref}
      aria-labelledby="signature-series-heading"
      className="w-full bg-[#F2EEE2]/65 py-12 md:py-16 border-b border-[#E6E4DA] scroll-mt-20"
    >
      <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%]">
        {/* Section Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="max-w-2xl space-y-2.5">
            <div className="w-10 h-[3px] bg-[#F47721] rounded-full mb-3" aria-hidden="true" />
            <span className="block text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#21834E]">
              Media &amp; Digital Formats
            </span>
            <h2
              id="signature-series-heading"
              className="font-display font-extrabold text-[clamp(1.9rem,2.9vw,2.65rem)] text-[#103D29] leading-[1.1] tracking-[-0.03em]"
            >
              Signature Content <span className="text-[#F47721]">Series</span>
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#59615C] leading-relaxed">
              Compelling storytelling formats crafted to reach citizens across digital platforms.
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
          {/* SERIES 01 — Featured Wide Editorial Split Card (7 cols) */}
          <article
            className={`lg:col-span-7 group bg-white border border-[#E6E4DA] rounded-[20px] overflow-hidden shadow-[0_4px_18px_rgba(16,61,41,0.04)] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(16,61,41,0.08)] transition-all duration-500 motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 flex flex-col sm:flex-row ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="relative sm:w-[48%] h-[210px] sm:h-auto overflow-hidden bg-[#EAE6DC] shrink-0">
              <img
                src={s1.imageUrl}
                alt={s1.imageAlt}
                loading="lazy"
                className={`w-full h-full object-cover ${s1.imagePosition} transition-transform duration-700 group-hover:scale-[1.05] motion-reduce:transition-none`}
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-[#0B2119]/85 backdrop-blur-xs text-white text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                <PlayCircle className="w-3.5 h-3.5 text-[#F47721]" />
                <span>SERIES {s1.number}</span>
              </span>
            </div>

            <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 gap-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-[#E7F0E8] text-[#103D29] px-2.5 py-1 rounded-full">
                    {s1.categoryTag}
                  </span>
                  <span className="text-[12px] font-medium text-[#59615C]">
                    {s1.format}
                  </span>
                </div>
                <h3 className="font-display font-extrabold text-[22px] sm:text-[24px] text-[#172720] leading-tight">
                  {s1.title}
                </h3>
                <p className="text-[14px] text-[#59615C] leading-[1.6]">
                  {s1.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E6E4DA] flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#103D29]">
                  SERIES
                </span>
                <Link
                  href="/get-involved"
                  className="group/link inline-flex items-center gap-1.5 text-[13px] font-bold text-[#F47721] hover:text-[#dc6414] transition-colors"
                >
                  <span>Pitch a Story</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          </article>

          {/* SERIES 02 — Civic Explainer (5 cols) */}
          <article
            className={`lg:col-span-5 group bg-white border border-[#E6E4DA] rounded-[20px] overflow-hidden shadow-[0_4px_18px_rgba(16,61,41,0.04)] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(16,61,41,0.08)] transition-all duration-500 delay-100 motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 flex flex-col ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="relative w-full h-[185px] overflow-hidden bg-[#EAE6DC]">
              <img
                src={s2.imageUrl}
                alt={s2.imageAlt}
                loading="lazy"
                className={`w-full h-full object-cover ${s2.imagePosition} transition-transform duration-700 group-hover:scale-[1.05] motion-reduce:transition-none`}
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-[#0B2119]/85 backdrop-blur-xs text-white text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                SERIES {s2.number}
              </span>
            </div>

            <div className="p-6 flex flex-col justify-between flex-1 gap-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-[#E7F0E8] text-[#103D29] px-2.5 py-1 rounded-full">
                    {s2.categoryTag}
                  </span>
                  <span className="text-[12px] font-medium text-[#59615C]">
                    {s2.format}
                  </span>
                </div>
                <h3 className="font-display font-extrabold text-[20px] text-[#172720] leading-tight">
                  {s2.title}
                </h3>
                <p className="text-[13.5px] text-[#59615C] leading-[1.58]">
                  {s2.description}
                </p>
              </div>

              <div className="pt-3.5 border-t border-[#E6E4DA] flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#103D29]">
                  SERIES
                </span>
                <Link
                  href="/get-involved"
                  className="group/link inline-flex items-center gap-1.5 text-[13px] font-bold text-[#F47721] hover:text-[#dc6414] transition-colors"
                >
                  <span>Pitch a Story</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          </article>

          {/* SERIES 03 — Image Top (4 cols) */}
          <article
            className={`lg:col-span-4 group bg-white border border-[#E6E4DA] rounded-[20px] overflow-hidden shadow-[0_4px_18px_rgba(16,61,41,0.04)] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(16,61,41,0.08)] transition-all duration-500 delay-150 motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 flex flex-col ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="relative w-full h-[175px] overflow-hidden bg-[#EAE6DC]">
              <img
                src={s3.imageUrl}
                alt={s3.imageAlt}
                loading="lazy"
                className={`w-full h-full object-cover ${s3.imagePosition} transition-transform duration-700 group-hover:scale-[1.05] motion-reduce:transition-none`}
              />
              <span className="absolute top-3 left-3 inline-flex items-center bg-[#0B2119]/85 text-white text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                SERIES {s3.number}
              </span>
            </div>

            <div className="p-6 flex flex-col justify-between flex-1 gap-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-[#E7F0E8] text-[#103D29] px-2.5 py-1 rounded-full">
                    {s3.categoryTag}
                  </span>
                  <span className="text-[12px] font-medium text-[#59615C]">
                    {s3.format}
                  </span>
                </div>
                <h3 className="font-display font-extrabold text-[19px] text-[#172720] leading-tight">
                  {s3.title}
                </h3>
                <p className="text-[13.5px] text-[#59615C] leading-[1.58]">
                  {s3.description}
                </p>
              </div>

              <div className="pt-3.5 border-t border-[#E6E4DA] flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#103D29]">
                  SERIES
                </span>
                <Link
                  href="/get-involved"
                  className="group/link inline-flex items-center gap-1.5 text-[13px] font-bold text-[#F47721] hover:text-[#dc6414] transition-colors"
                >
                  <span>Pitch a Story</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          </article>

          {/* SERIES 04 — Alternating Editorial Card (Text Top, Image Bottom, 4 cols) */}
          <article
            className={`lg:col-span-4 group bg-[#F8F7F2] border border-[#E6E4DA] rounded-[20px] overflow-hidden shadow-[0_4px_18px_rgba(16,61,41,0.04)] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(16,61,41,0.08)] transition-all duration-500 delay-200 motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 flex flex-col justify-between ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="p-6 flex flex-col justify-between flex-1 gap-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-[#E7F0E8] text-[#103D29] px-2.5 py-1 rounded-full">
                    {s4.categoryTag}
                  </span>
                  <span className="text-[12px] font-medium text-[#59615C]">
                    {s4.format}
                  </span>
                </div>
                <h3 className="font-display font-extrabold text-[19px] text-[#172720] leading-tight">
                  {s4.title}
                </h3>
                <p className="text-[13.5px] text-[#59615C] leading-[1.58]">
                  {s4.description}
                </p>
              </div>

              <div className="pt-3.5 border-t border-[#E6E4DA] flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#103D29]">
                  SERIES {s4.number}
                </span>
                <Link
                  href="/get-involved"
                  className="group/link inline-flex items-center gap-1.5 text-[13px] font-bold text-[#F47721] hover:text-[#dc6414] transition-colors"
                >
                  <span>Pitch a Story</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="relative w-full h-[175px] overflow-hidden bg-[#E7F0E8] border-t border-[#E6E4DA] flex items-center justify-center p-5">
              {/* Editorial Data-Journalism Visual Artwork */}
              <div className="relative w-full h-full bg-white border border-[#D4DFD7] rounded-xl p-4 shadow-xs flex flex-col justify-between transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none">
                <div className="flex items-center justify-between border-b border-[#E6E4DA] pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#F47721]" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#103D29]">
                      RTI &amp; Public Data Brief
                    </span>
                  </div>
                  <span className="text-[9.5px] font-mono font-semibold text-[#21834E] bg-[#E7F0E8] px-2 py-0.5 rounded-full">
                    Verified
                  </span>
                </div>

                {/* Abstract Bar Chart & Trend Line */}
                <div className="flex items-end gap-2.5 h-[62px] pt-2 px-1" aria-hidden="true">
                  <div className="flex-1 bg-[#E7F0E8] rounded-t h-[38%]" />
                  <div className="flex-1 bg-[#21834E]/60 rounded-t h-[64%]" />
                  <div className="flex-1 bg-[#103D29] rounded-t h-[92%]" />
                  <div className="flex-1 bg-[#F47721] rounded-t h-[74%]" />
                  <div className="flex-1 bg-[#21834E]/45 rounded-t h-[52%]" />
                  <div className="flex-1 bg-[#103D29]/80 rounded-t h-[84%]" />
                </div>

                <div className="flex items-center justify-between pt-1.5 text-[10px] text-[#59615C] font-medium">
                  <span>Source: Official Records</span>
                  <span className="text-[#103D29] font-bold">Evidence Index</span>
                </div>
              </div>
            </div>
          </article>

          {/* SERIES 05 — Image Top (4 cols) */}
          <article
            className={`lg:col-span-4 group bg-white border border-[#E6E4DA] rounded-[20px] overflow-hidden shadow-[0_4px_18px_rgba(16,61,41,0.04)] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(16,61,41,0.08)] transition-all duration-500 delay-250 motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 flex flex-col ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="relative w-full h-[175px] overflow-hidden bg-[#EAE6DC]">
              <img
                src={s5.imageUrl}
                alt={s5.imageAlt}
                loading="lazy"
                className={`w-full h-full object-cover ${s5.imagePosition} transition-transform duration-700 group-hover:scale-[1.05] motion-reduce:transition-none`}
              />
              <span className="absolute top-3 left-3 inline-flex items-center bg-[#0B2119]/85 text-white text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                SERIES {s5.number}
              </span>
            </div>

            <div className="p-6 flex flex-col justify-between flex-1 gap-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-[#E7F0E8] text-[#103D29] px-2.5 py-1 rounded-full">
                    {s5.categoryTag}
                  </span>
                  <span className="text-[12px] font-medium text-[#59615C]">
                    {s5.format}
                  </span>
                </div>
                <h3 className="font-display font-extrabold text-[19px] text-[#172720] leading-tight">
                  {s5.title}
                </h3>
                <p className="text-[13.5px] text-[#59615C] leading-[1.58]">
                  {s5.description}
                </p>
              </div>

              <div className="pt-3.5 border-t border-[#E6E4DA] flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#103D29]">
                  SERIES
                </span>
                <Link
                  href="/get-involved"
                  className="group/link inline-flex items-center gap-1.5 text-[13px] font-bold text-[#F47721] hover:text-[#dc6414] transition-colors"
                >
                  <span>Pitch a Story</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          </article>

          {/* SERIES 06 — Full-Width Documentary Spotlight (12 cols) */}
          <article
            className={`md:col-span-2 lg:col-span-12 group bg-white border border-[#E6E4DA] rounded-[20px] overflow-hidden shadow-[0_4px_18px_rgba(16,61,41,0.04)] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(16,61,41,0.08)] transition-all duration-500 delay-300 motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 grid grid-cols-1 lg:grid-cols-12 items-stretch ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="lg:col-span-7 p-6 sm:p-7 lg:px-9 lg:py-7 flex flex-col justify-between gap-4 order-2 lg:order-1">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-[#103D29] text-white px-3 py-1 rounded-full">
                    SERIES {s6.number}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-[#E7F0E8] text-[#103D29] px-3 py-1 rounded-full">
                    {s6.categoryTag}
                  </span>
                  <span className="text-[12.5px] font-medium text-[#59615C]">
                    {s6.format}
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-[22px] sm:text-[25px] text-[#172720] leading-tight">
                  {s6.title}
                </h3>

                <p className="text-[14.5px] sm:text-[15px] text-[#59615C] leading-[1.6] max-w-2xl">
                  {s6.description}
                </p>
              </div>

              <div className="pt-3.5 border-t border-[#E6E4DA] flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#103D29]">
                  SERIES
                </span>
                <Link
                  href="/get-involved"
                  className="group/link inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#F47721] hover:text-[#dc6414] transition-colors"
                >
                  <span>Pitch a Story</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-[210px] sm:h-[240px] lg:h-[250px] overflow-hidden bg-[#EAE6DC] order-1 lg:order-2">
              <img
                src={s6.imageUrl}
                alt={s6.imageAlt}
                loading="lazy"
                className={`w-full h-full object-cover ${s6.imagePosition} transition-transform duration-700 group-hover:scale-[1.05] motion-reduce:transition-none`}
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
