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

  return (
    <header
      className={`sticky top-0 inset-x-0 z-50 bg-white transition-shadow duration-200 ${
        scrolled
          ? "shadow-[0_2px_12px_rgba(25,39,34,0.06)] border-b border-[#E5E4DA]"
          : "border-b border-[#E5E4DA]"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%] h-[74px] md:h-[80px] flex items-center justify-between">
        {/* Logo on Left: OWN IT INDIA + Indian Tricolour Wave */}
        <Link href="/" className="flex items-center gap-3 group py-1 shrink-0">
          <div className="flex flex-col leading-[0.88]">
            <span className="text-[20px] md:text-[22px] font-black tracking-tight font-display text-[#142820]">
              OWN IT
            </span>
            <span className="text-[20px] md:text-[22px] font-black tracking-tight font-display text-[#142820]">
              INDIA
            </span>
          </div>

          {/* Indian Tricolour Wave Mark */}
          <svg
            className="w-14 h-7 -mt-0.5 ml-0.5"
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

        {/* Right-Side Orange Pill CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="/get-involved"
            className="inline-flex items-center gap-1.5 bg-[#F36C16] hover:bg-[#de5c0a] text-white text-xs uppercase tracking-wider font-bold px-5 py-2.5 rounded-full transition-all shadow-sm hover:shadow"
          >
            <span>GET INVOLVED</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden p-2 text-[#142820] hover:text-[#F36C16] transition-colors rounded-md"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E5E4DA] px-6 py-5 space-y-2 shadow-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3.5 py-2.5 text-base font-semibold rounded-lg transition-colors ${
                  isActive
                    ? "text-[#F36C16] bg-[#FDF4EE] font-bold"
                    : "text-[#172820] hover:bg-[#F5F1E7]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-[#E5E4DA]">
            <Link
              href="/get-involved"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-[#F36C16] hover:bg-[#de5c0a] text-white text-xs uppercase tracking-wider font-bold px-5 py-3 rounded-full transition-colors"
            >
              <span>GET INVOLVED</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
