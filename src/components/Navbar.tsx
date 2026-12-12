"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "The Reality", href: "/reality" },
  { name: "Campaigns", href: "/campaigns" },
  { name: "Vision 2047", href: "/vision-2047" },
  { name: "Get Involved", href: "/get-involved" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#192722]/10 transition-all">
      {/* Top micro-announcement banner */}
      <div className="bg-[#192722] text-[#F5F2EB] text-xs py-1.5 px-4 text-center font-medium tracking-wide">
        <span className="opacity-75">Tagline:</span>{" "}
        <span className="font-semibold text-white">Viksit Bharat begins with Viksit Nagrik.</span>
        <span className="hidden md:inline text-[#CF4935] mx-2">•</span>
        <span className="hidden md:inline opacity-80">An independent, citizen-led initiative</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Masthead */}
          <Link href="/" className="flex flex-col group">
            <span className="text-2xl font-black tracking-tight text-[#192722] font-display flex items-center gap-1.5">
              OWN IT INDIA
              <span className="inline-block w-2 h-2 rounded-full bg-[#CF4935] group-hover:scale-125 transition-transform" />
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#68736D] font-bold">
              Citizen-Led Movement
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#192722] font-semibold bg-[#F5F2EB]"
                      : "text-[#68736D] hover:text-[#192722] hover:bg-[#F5F2EB]/50"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/get-involved"
              className="inline-flex items-center gap-1.5 bg-[#CF4935] hover:bg-[#B83A27] text-white text-xs uppercase tracking-wider font-bold px-4 py-2.5 rounded-none shadow-sm transition-all hover:-translate-y-0.5"
            >
              Take Ownership
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#192722] hover:bg-[#F5F2EB] rounded-md transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#192722]/10 bg-white px-4 pt-3 pb-6 space-y-2">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 text-base font-medium rounded-md transition-colors ${
                  isActive
                    ? "bg-[#F5F2EB] text-[#192722] font-semibold"
                    : "text-[#68736D] hover:bg-[#F5F2EB]/50 hover:text-[#192722]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-[#192722]/10">
            <Link
              href="/get-involved"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full text-center bg-[#CF4935] text-white font-bold text-sm uppercase tracking-wider py-3"
            >
              Take Ownership
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
