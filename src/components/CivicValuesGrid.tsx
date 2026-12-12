import React from "react";

interface ValueItem {
  title: string;
  icon: React.ReactNode;
}

export const civicValues: ValueItem[] = [
  {
    title: "How we treat public spaces",
    // Clean Public Spaces / Proper Waste Disposal Dustbin icon
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-7 h-7"
      >
        <path d="M3 6h18" />
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
        <path d="M10 11v6" />
        <path d="M14 11v6" />
      </svg>
    ),
  },
  {
    title: "How we behave on the roads",
    // Sharp Traffic Signal icon
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-7 h-7"
      >
        <rect x="7" y="2" width="10" height="20" rx="5" />
        <circle cx="12" cy="7" r="1.5" />
        <circle cx="12" cy="12" r="1.5" />
        <circle cx="12" cy="17" r="1.5" />
        <path d="M5 7h2M17 7h2M5 12h2M17 12h2M5 17h2M17 17h2" />
      </svg>
    ),
  },
  {
    title: "How we respect others",
    // Clean Handshake / Mutual Respect icon
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-7 h-7"
      >
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3 1 11h-2" />
        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
        <path d="M3 4h8" />
      </svg>
    ),
  },
  {
    title: "How we care for communities",
    // Balanced Community / People icon
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-7 h-7"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

export default function CivicValuesGrid() {
  return (
    <section className="w-full bg-[#FAF8F5] py-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {civicValues.map((item, idx) => (
          <div
            key={idx}
            className="group relative flex flex-col items-center justify-center text-center bg-white rounded-2xl px-6 py-8 border border-[#E6E4DF] shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2E7D32] hover:shadow-[0_10px_25px_rgba(46,125,50,0.09)] cursor-pointer"
          >
            {/* Soft Icon Badge */}
            <div className="mb-5 flex items-center justify-center w-14 h-14 rounded-2xl bg-[#EEF6F0] text-[#1B6B3A] transition-colors duration-300 group-hover:bg-[#1B6B3A] group-hover:text-white">
              {item.icon}
            </div>

            {/* Label */}
            <h3 className="text-[15px] font-semibold leading-snug text-[#1C1D20] max-w-[165px]">
              {item.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}
