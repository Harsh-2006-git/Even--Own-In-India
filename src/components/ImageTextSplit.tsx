import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface ImageTextSplitProps {
  eyebrow: string;
  heading: string;
  lead: string;
  paragraphs: string[];
  points?: string[];
  ctaText: string;
  ctaHref: string;
  imageUrl: string;
  imageAlt: string;
  imageCaption?: string;
  reverse?: boolean;
}

export default function ImageTextSplit({
  eyebrow,
  heading,
  lead,
  paragraphs,
  points,
  ctaText,
  ctaHref,
  imageUrl,
  imageAlt,
  imageCaption,
  reverse = false,
}: ImageTextSplitProps) {
  return (
    <section className="py-20 lg:py-28 bg-[#F5F2EB] border-b border-[#D8D5CC]">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
            reverse ? "lg:grid-flow-dense" : ""
          }`}
        >
          {/* Text Column */}
          <div className={`lg:col-span-6 space-y-6 ${reverse ? "lg:col-start-7" : ""}`}>
            <div className="space-y-3">
              <span className="eyebrow-label block">{eyebrow}</span>
              <h2 className="section-h2 text-[#202824] leading-tight font-bold">
                {heading}
              </h2>
            </div>

            <p className="text-xl text-[#202824] font-medium leading-relaxed">
              {lead}
            </p>

            {points && points.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-2">
                {points.map((point, index) => (
                  <div
                    key={index}
                    className="p-3.5 bg-white border border-[#D8D5CC] rounded-[4px] flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#CF4935] shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-[#202824]">{point}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-4 text-base text-[#3F4943] leading-relaxed">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 text-sm font-bold tracking-wider uppercase text-[#192722] border-b-2 border-[#192722] pb-1 hover:text-[#CF4935] hover:border-[#CF4935] transition-colors"
              >
                {ctaText}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Authentic Documentary Photography Column */}
          <div className={`lg:col-span-6 ${reverse ? "lg:col-start-1" : ""}`}>
            <div className="relative group">
              <div className="aspect-[4/3] overflow-hidden rounded-[6px] border border-[#D8D5CC] bg-white shadow-sm">
                <img
                  src={imageUrl}
                  alt={imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                />
              </div>
              {imageCaption && (
                <p className="text-xs text-[#68736D] mt-2 italic px-1">
                  {imageCaption}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
