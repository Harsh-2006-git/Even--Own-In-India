"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "The Reality", href: "/reality" },
  { label: "Campaigns", href: "/campaigns" },
  { label: "Vision 2047", href: "/vision-2047" },
  { label: "Get Involved", href: "/get-involved" },
];

interface SiteHeaderProps {
  isHeroPage?: boolean;
}

export default function SiteHeader({ isHeroPage = false }: SiteHeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileOpen]);

  // Determine appearance
  const isTransparent = isHeroPage && !scrolled && !mobileOpen;

  return (
    <>
      {/* Top Tagline micro-bar */}
      <div className="bg-[#192722] text-[#F5F2EB] text-[11px] py-1.5 px-4 text-center font-medium tracking-wide border-b border-white/5 relative z-50">
        <span className="opacity-70">Tagline:</span>{" "}
        <span className="font-semibold text-white">Viksit Bharat begins with Viksit Nagrik.</span>
        <span className="hidden sm:inline text-[#E96832] mx-2.5">•</span>
        <span className="hidden sm:inline opacity-80">An independent, citizen-led movement</span>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          isTransparent
            ? "bg-transparent text-white border-b border-white/10"
            : "bg-white/95 backdrop-blur-md text-[#202824] shadow-[0_2px_12px_rgba(25,39,34,0.06)] border-b border-[#D8D5CC]"
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-20 md:h-[92px]">
            {/* Brand Logo with subtle tricolour detail */}
            <Link href="/" className="flex flex-col group py-2">
              <div className="flex items-center gap-2">
                <span
                  className={`text-2xl md:text-[26px] font-extrabold tracking-tight font-display transition-colors ${
                    isTransparent ? "text-white" : "text-[#192722]"
                  }`}
                >
                  OWN IT INDIA
                </span>
                {/* Tricolour Accent Dots */}
                <div className="flex items-center gap-0.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F28C28]" title="Saffron" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white border border-gray-300" title="White" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16834A]" title="India Green" />
                </div>
              </div>
              <span
                className={`text-[9.5px] uppercase tracking-[0.18em] font-bold transition-colors ${
                  isTransparent ? "text-white/70" : "text-[#68736D]"
                }`}
              >
                Citizen-Led Initiative
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`relative px-3.5 py-2 text-[15px] font-medium transition-colors ${
                      isActive
                        ? isTransparent
                          ? "text-white font-bold"
                          : "text-[#CF4935] font-bold"
                        : isTransparent
                        ? "text-white/85 hover:text-white"
                        : "text-[#3F4943] hover:text-[#192722]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className={`absolute bottom-0 left-3.5 right-3.5 h-[2px] transition-all ${
                          isTransparent ? "bg-[#E96832]" : "bg-[#CF4935]"
                        }`}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Button */}
            <div className="hidden lg:flex items-center space-x-4">
              <Link
                href="/get-involved"
                className="btn-primary-pill text-xs tracking-wider uppercase font-bold !py-3 !px-6 !min-h-[44px]"
              >
                Take Action
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`p-2 transition-colors ${
                  isTransparent ? "text-white" : "text-[#192722]"
                }`}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Full-Screen Overlay Navigation */}
        {mobileOpen && (
          <div className="fixed inset-x-0 top-[116px] bottom-0 bg-[#192722] text-[#F5F2EB] z-50 flex flex-col justify-between p-8 overflow-y-auto animate-in fade-in duration-200">
            <div className="space-y-6 pt-4">
              <span className="eyebrow-label text-[#E96832] block">Navigation Menu</span>
              <nav className="flex flex-col space-y-4">
                {NAV_ITEMS.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`text-2xl font-bold font-display transition-colors flex items-center justify-between border-b border-white/10 pb-3 ${
                        isActive ? "text-[#E96832]" : "text-white hover:text-[#E96832]"
                      }`}
                    >
                      {item.label}
                      <ArrowUpRight className="w-5 h-5 opacity-60" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-8 border-t border-white/15 space-y-4">
              <Link
                href="/get-involved"
                onClick={() => setMobileOpen(false)}
                className="w-full btn-primary-pill justify-center text-center text-sm uppercase tracking-wider py-4"
              >
                Get Involved Now
              </Link>
              <p className="text-xs text-white/60 text-center">
                Viksit Bharat begins with Viksit Nagrik.
              </p>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
