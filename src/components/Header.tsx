"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "The Reality", href: "/reality" },
  { label: "Campaigns", href: "/campaigns" },
  { label: "Vision 2047", href: "/vision-2047" },
  { label: "Get Involved", href: "/get-involved" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 inset-x-0 z-50 bg-white border-b border-[#D8D5CC] transition-shadow duration-200 ${
          scrolled ? "shadow-[0_2px_12px_rgba(25,39,34,0.08)]" : ""
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-[4%] lg:px-[5%] h-16 md:h-[76px] lg:h-[80px] flex items-center justify-between gap-2">
          {/* Logo on Left: Single-line on Mobile, Stacked on Desktop + Tricolour Wave */}
          <Link href="/" className="flex items-center gap-2 lg:gap-3 group py-1 shrink-0">
            <div className="flex flex-row items-center gap-1 lg:flex-col lg:items-start lg:gap-0 leading-none lg:leading-[0.88]">
              <span className="text-[15.5px] sm:text-[18px] lg:text-[22px] font-black tracking-tight font-display text-[#142820] whitespace-nowrap">
                OWN IT
              </span>
              <span className="text-[15.5px] sm:text-[18px] lg:text-[22px] font-black tracking-tight font-display text-[#142820] whitespace-nowrap">
                INDIA
              </span>
            </div>

            {/* Indian Tricolour Wave Mark */}
            <svg
              className="w-9 h-5 sm:w-11 sm:h-5 lg:w-14 lg:h-7 -mt-0.5"
              viewBox="0 0 68 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M1 18C15 18 28 5 66 5C44 8.5 30 16 12 18Z"
                fill="#F36C16"
              />
              <path
                d="M5 20C19 20 32 8 66 6C44 11 30 18 14 20Z"
                fill="#FFFFFF"
                stroke="#D8D5CC"
                strokeWidth="0.7"
              />
              <path
                d="M9 22C23 22 35 11 66 7C42 14.5 26 22 15 24Z"
                fill="#21834E"
              />
            </svg>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative px-4 py-2 text-[14px] font-semibold transition-colors duration-150 rounded-full ${
                    isActive
                      ? "text-[#F36C16] font-bold bg-[#FDF4EE]"
                      : "text-[#59615C] hover:text-[#142820] hover:bg-[#F5F1E7]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-5 h-[2px] bg-[#F36C16] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right-Side Orange Pill CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href="/get-involved"
              className="inline-flex items-center gap-1.5 bg-[#F36C16] hover:bg-[#de5c0a] text-white text-xs uppercase tracking-wider font-bold px-5 py-2.5 rounded-full transition-all shadow-sm hover:shadow"
            >
              <span>GET INVOLVED</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Right Controls: Compact CTA + Hamburger Sidebar Trigger */}
          <div className="lg:hidden flex items-center gap-2 shrink-0">
            <Link
              href="/get-involved"
              className="inline-flex items-center gap-1 bg-[#F36C16] hover:bg-[#de5c0a] text-white text-[10.5px] sm:text-xs uppercase tracking-wider font-bold px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full shadow-xs transition-colors whitespace-nowrap"
            >
              <span>GET INVOLVED</span>
              <ArrowRight className="w-3 h-3" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-1.5 text-[#142820] hover:text-[#F36C16] transition-colors rounded-md"
              aria-label="Open navigation sidebar"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Hamburger Sidebar */}
      <div
        className={`lg:hidden fixed inset-0 z-[60] transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className="absolute inset-0 bg-[#0D1713]/50 backdrop-blur-[2px]"
          onClick={() => setMobileMenuOpen(false)}
        />

        <aside
          aria-label="Mobile Navigation"
          className={`absolute top-0 right-0 bottom-0 w-[290px] sm:w-[320px] max-w-[85vw] bg-white shadow-2xl border-l border-[#E5E4DA] flex flex-col justify-between transition-transform duration-300 ease-out ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="h-16 px-5 border-b border-[#E5E4DA] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[16px] font-black tracking-tight font-display text-[#142820]">
                  OWN IT INDIA
                </span>
                <svg className="w-9 h-4.5" viewBox="0 0 68 28" fill="none" aria-hidden="true">
                  <path d="M1 18C15 18 28 5 66 5C44 8.5 30 16 12 18Z" fill="#F36C16" />
                  <path d="M5 20C19 20 32 8 66 6C44 11 30 18 14 20Z" fill="#FFFFFF" stroke="#D8D5CC" strokeWidth="0.7" />
                  <path d="M9 22C23 22 35 11 66 7C42 14.5 26 22 15 24Z" fill="#21834E" />
                </svg>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 text-[#142820] hover:text-[#F36C16] rounded-md transition-colors"
                aria-label="Close navigation sidebar"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="px-4 py-5 space-y-1.5" aria-label="Mobile Primary Navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 text-[15px] font-semibold rounded-xl transition-colors ${
                      isActive
                        ? "text-[#F36C16] bg-[#FDF4EE] font-bold"
                        : "text-[#172820] hover:bg-[#F5F1E7]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-[#F36C16]" />}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="p-5 border-t border-[#E5E4DA] bg-[#FAF9F5] space-y-3">
            <Link
              href="/get-involved"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-[#F36C16] hover:bg-[#de5c0a] text-white text-xs uppercase tracking-wider font-bold px-5 py-3.5 rounded-full shadow-sm transition-colors"
            >
              <span>GET INVOLVED</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-[11.5px] text-center text-[#59615C] font-medium">
              Viksit Bharat begins with <span className="text-[#F36C16] font-semibold">Viksit Nagrik</span>.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
