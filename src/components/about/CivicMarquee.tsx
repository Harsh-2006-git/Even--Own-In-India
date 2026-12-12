"use client";

const MARQUEE_PHRASES = [
  { text: "MY STREET, MY RESPONSIBILITY", highlight: false },
  { text: "YOUR TRAIN, YOUR RESPONSIBILITY", highlight: false },
  { text: "YOUR WASTE, YOUR RESPONSIBILITY", highlight: false },
  { text: "RESPECT EVERY PERSON", highlight: false },
  { text: "EVERYDAY CIVIC ACTION", highlight: true },
  { text: "OWN IT INDIA", highlight: true },
  { text: "VIKSIT BHARAT BEGINS WITH VIKSIT NAGRIK", highlight: false },
];

export default function CivicMarquee() {
  return (
    <div
      className="w-full bg-[#FAF9F5] border-t border-[#E5E4DA] py-3 sm:py-3.5 overflow-hidden select-none"
      aria-label="Civic Affirmations Carousel"
    >
      <div className="animate-ticker flex items-center whitespace-nowrap">
        {[0, 1].map((copyIdx) => (
          <div key={copyIdx} className="flex items-center shrink-0">
            {MARQUEE_PHRASES.map((item, idx) => (
              <div key={idx} className="flex items-center">
                <span
                  className={`text-xs sm:text-[13px] tracking-wider uppercase font-extrabold ${
                    item.highlight ? "text-[#F36C16]" : "text-[#142820]"
                  }`}
                >
                  {item.text}
                </span>
                <span className="inline-flex items-center mx-5 sm:mx-6" aria-hidden="true">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F36C16]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white border border-[#CBD5E1] mx-1" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#21834E]" />
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
