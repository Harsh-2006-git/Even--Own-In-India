"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import ImageTextSplit from "@/components/ImageTextSplit";
import WhyOwnItIndia from "@/components/WhyOwnItIndia";
import QuickStats from "@/components/QuickStats";
import ThreeColumnFeatures from "@/components/ThreeColumnFeatures";
import Vision2047Section from "@/components/Vision2047Section";
import SiteFooter from "@/components/SiteFooter";
import ScrollProgressBar from "@/components/ScrollProgressBar";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "The Reality", href: "/reality" },
  { label: "Campaigns", href: "/campaigns" },
  { label: "Vision 2047", href: "/vision-2047" },
  { label: "Get Involved", href: "/get-involved" },
];

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0);
  const [windowHeight, setWindowHeight] = useState(800);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setMounted(true);
    setWindowHeight(window.innerHeight || 800);

    // If video is already cached and ready to play
    if (videoRef.current && videoRef.current.readyState >= 3) {
      setIsVideoLoaded(true);
    }

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          setScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleResize = () => setWindowHeight(window.innerHeight || 800);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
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

  // Normalized scroll progress through Hero (0 to 1)
  const heroProgress = Math.min(Math.max(scrollY / (windowHeight || 800), 0), 1);

  return (
    <div className="w-full bg-white text-[#202824] relative">
      {/* Dynamic Top Scroll-Progress Bar */}
      <ScrollProgressBar />

      {/* 
        ============================================================
        SOLID OPAQUE FIXED NAVIGATION HEADER
        ============================================================
      */}
      <header
        className={`fixed top-0 inset-x-0 z-50 bg-white border-b border-[#D8D5CC] transition-shadow duration-200 ${
          scrolled ? "shadow-[0_2px_12px_rgba(25,39,34,0.08)]" : ""
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 h-16 md:h-[72px] flex items-center justify-between gap-2">
          {/* Logo on Left: Single-line on Mobile, Stacked on Desktop + Tricolour Wave */}
          <Link href="/" className="flex items-center gap-2 lg:gap-3 group py-1 shrink-0">
            <div className="flex flex-row items-center gap-1 lg:flex-col lg:items-start lg:gap-0 leading-none lg:leading-[0.88]">
              <span className="text-[15.5px] sm:text-[18px] lg:text-[22px] font-black tracking-tight font-display text-[#192722] whitespace-nowrap">
                OWN IT
              </span>
              <span className="text-[15.5px] sm:text-[18px] lg:text-[22px] font-black tracking-tight font-display text-[#192722] whitespace-nowrap">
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
                fill="#F36B16"
              />
              <path
                d="M5 20C19 20 32 8 66 6C44 11 30 18 14 20Z"
                fill="#FFFFFF"
                stroke="#D8D5CC"
                strokeWidth="0.7"
              />
              <path
                d="M9 22C23 22 35 11 66 7C42 14.5 26 22 15 24Z"
                fill="#138808"
              />
            </svg>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {NAV_ITEMS.map((item) => {
              const isActive = item.href === "/";
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative px-4 py-2 text-[14px] font-semibold transition-colors duration-150 rounded-full ${isActive
                    ? "text-[#F36B16] font-bold bg-[#FDF5F3]"
                    : "text-[#3F4943] hover:text-[#192722] hover:bg-[#F5F2EB]"
                    }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-[#F36B16] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action CTA Button */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="/get-involved"
              className="inline-flex items-center gap-1.5 bg-[#F36B16] hover:bg-[#df5c0c] text-white text-xs uppercase tracking-wider font-bold px-4 py-2 rounded-full transition-all shadow-sm hover:scale-102"
            >
              Get Involved
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Right Controls: Compact CTA Button + Hamburger Sidebar Trigger */}
          <div className="lg:hidden flex items-center gap-2 shrink-0">
            <Link
              href="/get-involved"
              className="inline-flex items-center gap-1 bg-[#F36B16] hover:bg-[#df5c0c] text-white text-[10.5px] sm:text-xs uppercase tracking-wider font-bold px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full shadow-xs transition-colors whitespace-nowrap"
            >
              <span>Get Involved</span>
              <ArrowRight className="w-3 h-3" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-1.5 text-[#192722] hover:text-[#F36B16] transition-colors rounded-md"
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
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[#0D1713]/50 backdrop-blur-[2px]"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Right Sidebar Drawer */}
        <aside
          aria-label="Mobile Navigation"
          className={`absolute top-0 right-0 bottom-0 w-[290px] sm:w-[320px] max-w-[85vw] bg-white shadow-2xl border-l border-[#D8D5CC] flex flex-col justify-between transition-transform duration-300 ease-out ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            {/* Sidebar Header */}
            <div className="h-16 px-5 border-b border-[#D8D5CC] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[16px] font-black tracking-tight font-display text-[#192722]">
                  OWN IT INDIA
                </span>
                <svg className="w-9 h-4.5" viewBox="0 0 68 28" fill="none" aria-hidden="true">
                  <path d="M1 18C15 18 28 5 66 5C44 8.5 30 16 12 18Z" fill="#F36B16" />
                  <path d="M5 20C19 20 32 8 66 6C44 11 30 18 14 20Z" fill="#FFFFFF" stroke="#D8D5CC" strokeWidth="0.7" />
                  <path d="M9 22C23 22 35 11 66 7C42 14.5 26 22 15 24Z" fill="#138808" />
                </svg>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 text-[#192722] hover:text-[#F36B16] rounded-md transition-colors"
                aria-label="Close navigation sidebar"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Sidebar Links */}
            <nav className="px-4 py-5 space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = item.href === "/";
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 text-[15px] font-semibold rounded-xl transition-colors ${
                      isActive
                        ? "text-[#F36B16] bg-[#FDF5F3] font-bold"
                        : "text-[#202824] hover:bg-[#F5F2EB]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-[#F36B16]" />}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Bottom CTA */}
          <div className="p-5 border-t border-[#D8D5CC] bg-[#FAF9F5] space-y-3">
            <Link
              href="/get-involved"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-[#F36B16] hover:bg-[#df5c0c] text-white text-xs uppercase tracking-wider font-bold px-5 py-3.5 rounded-full shadow-sm transition-colors"
            >
              <span>Get Involved</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-[11.5px] text-center text-[#59615C] font-medium">
              Viksit Bharat begins with <span className="text-[#F36B16] font-semibold">Viksit Nagrik</span>.
            </p>
          </div>
        </aside>
      </div>

      {/* 
        ============================================================
        SECTION 1: HERO SECTION (Bold Kinetic Scroll Animation)
        ============================================================
      */}
      <section className="relative w-full min-h-screen min-h-[100dvh] lg:h-screen lg:h-[100dvh] overflow-hidden bg-[#ECEFEF] text-[#192722] flex flex-col justify-between select-none pt-16 md:pt-[72px] border-b border-[#D8D5CC]">
        {/* DESKTOP Background Visual Layer with Dynamic Zoom & Parallax */}
        <div className="hidden lg:block absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {/* Static Preview Image: Shown initially while video loads, underneath */}
          <img
            src="/clean-road.jpg"
            alt="Indian urban road with moving traffic from pedestrian foot overbridge"
            className="absolute right-0 bottom-0 top-0 w-full lg:w-[68%] xl:w-[64%] h-full object-cover object-[78%_center] will-change-transform transition-all duration-75 ease-out"
            style={{
              transform: `translate3d(0, ${heroProgress * 140}px, 0) scale(${1 + heroProgress * 0.18})`,
              filter: `brightness(${1.36 - heroProgress * 0.12}) contrast(0.86)`,
            }}
          />

          {/* Background Video: Autoplays in loop as soon as loaded, crossfading smoothly in */}
          <video
            ref={videoRef}
            src="/hero-video.mp4"
            poster="/clean-road.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onLoadedData={() => setIsVideoLoaded(true)}
            onCanPlay={() => setIsVideoLoaded(true)}
            onPlaying={() => setIsVideoLoaded(true)}
            className={`absolute right-0 bottom-0 top-0 w-full lg:w-[68%] xl:w-[64%] h-full object-cover object-[78%_center] will-change-transform transition-opacity duration-1000 ease-in-out ${
              isVideoLoaded ? "opacity-100" : "opacity-0"
            }`}
            style={{
              transform: `translate3d(0, ${heroProgress * 140}px, 0) scale(${1 + heroProgress * 0.18})`,
              filter: `brightness(${1.36 - heroProgress * 0.12}) contrast(0.86)`,
            }}
          />

          {/* Top-Right Ambient Brightness Light Glow (Subtle and delicate) */}
          <div
            className="absolute top-0 right-0 w-[45%] h-[45%] pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at 100% 0%, rgba(255, 255, 255, 0.20) 0%, rgba(255, 255, 255, 0.08) 40%, rgba(255, 255, 255, 0) 70%)",
            }}
          />

          {/* Seamless Horizontal Greyish Gradient Mask to blend with the video */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-75"
            style={{
              background: "linear-gradient(90deg, #ECEFEF 0%, #ECEFEF 34%, rgba(236,239,239,0.96) 44%, rgba(236,239,239,0.4) 58%, rgba(236,239,239,0) 72%)",
              opacity: Math.max(1 - heroProgress * 0.5, 0.45),
            }}
          />
        </div>

        {/* Hero Content (Left Side on Desktop, Clean Editorial Top Block on Mobile) */}
        <div className="relative z-20 lg:flex-grow flex items-center pt-7 pb-6 sm:pt-10 sm:pb-8 lg:py-0">
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
            <div
              className={`max-w-[700px] space-y-4 sm:space-y-5 md:space-y-6 transition-all duration-700 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
            >

              {/* Main Heading: Dynamic Kinetic Split on Scroll */}
              <h1 className="text-[clamp(2.2rem,9vw,3.4rem)] sm:text-6xl md:text-7xl lg:text-[76px] font-black text-[#192722] leading-[1.03] tracking-tight font-display">
                {/* Line 1: Slides Left on Scroll */}
                <span
                  className="block will-change-transform transition-transform duration-75 ease-out"
                  style={{
                    transform: `translate3d(${-heroProgress * 150}px, 0, 0)`,
                    opacity: Math.max(1 - heroProgress * 1.15, 0),
                  }}
                >
                  The India we want
                </span>

                {/* Line 2: Slides Right on Scroll */}
                <span
                  className="block will-change-transform transition-transform duration-75 ease-out"
                  style={{
                    transform: `translate3d(${heroProgress * 150}px, 0, 0)`,
                    opacity: Math.max(1 - heroProgress * 1.15, 0),
                  }}
                >
                  <span className="text-[#F36B16]">begins</span> with us.
                </span>
              </h1>

              {/* Description + Tagline + Buttons Container: Sinks & Fades on Scroll */}
              <div
                className="space-y-4 sm:space-y-5 md:space-y-6 will-change-transform transition-all duration-75 ease-out"
                style={{
                  transform: `translate3d(0, ${heroProgress * 90}px, 0) scale(${1 - heroProgress * 0.08})`,
                  opacity: Math.max(1 - heroProgress * 1.25, 0),
                }}
              >
                {/* Description */}
                <p className="text-[15px] sm:text-lg text-[#3F4943] font-normal leading-relaxed max-w-[600px]">
                  An independent, citizen-led initiative working to promote responsible citizenship and inspire positive behavioural change.
                </p>

                {/* Tagline with orange horizontal accent rule */}
                <div className="space-y-2 pt-0.5">
                  <div className="w-12 h-[3.5px] bg-[#F36B16] rounded-full" />
                  <p className="text-[clamp(13.5px,3.85vw,16.5px)] sm:text-xl font-bold italic tracking-normal sm:tracking-wide text-[#192722] whitespace-nowrap">
                    Viksit Bharat begins with <span className="text-[#F36B16]">Viksit Nagrik</span>.
                  </p>
                </div>

                {/* Two Rounded Pill Buttons (Full-width stacked nicely on small mobile, inline on sm+) */}
                <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
                  <Link
                    href="/reality"
                    className="group w-full sm:w-auto inline-flex items-center justify-center px-7 sm:px-8 py-3.5 bg-[#F36B16] hover:bg-[#df5c0c] text-white font-bold text-sm sm:text-[15px] rounded-full transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 active:scale-95"
                  >
                    <span>Explore the Reality</span>
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href="/about"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 sm:px-8 py-3.5 bg-white/75 lg:bg-transparent hover:bg-[#192722] hover:text-white text-[#192722] font-semibold text-sm sm:text-[15px] rounded-full border border-[#192722] transition-all duration-300 hover:scale-105 active:scale-95"
                  >
                    Who We Are
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* MOBILE & TABLET Edge-to-Edge Full-Width & Remaining-Height Video Showcase */}
        <div className="lg:hidden relative z-10 w-full flex-1 min-h-[240px] sm:min-h-[300px] overflow-hidden bg-[#192722]">
          <img
            src="/clean-road.jpg"
            alt="Indian urban road with moving traffic"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <video
            src="/hero-video.mp4"
            poster="/clean-road.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 z-10 w-full h-full object-cover object-center"
            style={{ filter: "brightness(1.04) contrast(1.04)" }}
          />
          <div
            className="absolute top-0 inset-x-0 h-7 z-20 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, #ECEFEF 0%, rgba(236,239,239,0.45) 50%, rgba(236,239,239,0) 100%)",
            }}
          />
        </div>

      </section>

      {/* 
        ============================================================
        SECTION 2: WHY OWN IT INDIA?
        ============================================================
      */}
      <WhyOwnItIndia />

      {/* 
        ============================================================
        SECTION 3: A GLIMPSE OF THE REALITY (3 Verified Stats)
        ============================================================
      */}
      <QuickStats />

      {/* 
        ============================================================
        SECTION 4: WHAT WE DO (Three Editorial Pillars)
        ============================================================
      */}
      <ThreeColumnFeatures />

      {/* 
        ============================================================
        SECTION 5: VISION 2047
        ============================================================
      */}
      <Vision2047Section />

      {/* 
        ============================================================
        SECTION 6: GET INVOLVED (Ultra-Compact 4 Rows Layout)
        ============================================================
      */}
      <section className="pt-8 sm:pt-10 pb-0 bg-[#16241F] text-[#F5F2EB] relative overflow-hidden border-t border-[#E5E0D5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
          {/* Row 1: Badge */}
          <div>
            <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#E96832]/20 border border-[#E96832]/35 text-[11px] font-bold uppercase tracking-wider text-[#FF9E73]">
              Get Involved
            </span>
          </div>

          {/* Row 2: Headline (Single line on desktop) */}
          <h2 className="text-lg sm:text-2xl md:text-[28px] font-black text-white leading-tight font-display md:whitespace-nowrap mt-2">
            The change we seek begins with the choices we make.
          </h2>

          {/* Row 3: Subtitle description (Single line on desktop) */}
          <p className="text-xs sm:text-sm text-white/80 md:whitespace-nowrap mt-1.5">
            Start with one action. Bring others along. Help build the India we want.
          </p>

          {/* Row 4: Button */}
          <div className="mt-3.5 mb-7 sm:mb-8">
            <Link
              href="/get-involved"
              className="group inline-flex items-center gap-2 bg-[#E96832] hover:bg-[#CF4935] text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-2 rounded-full shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.02]"
            >
              <span>Be Part of It</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 
        ============================================================
        LIGHT THEME MOVING SCROLLING CAROUSEL / TICKER TAPE
        Replaces previous static section divider
        ============================================================
      */}
      <div
        className="w-full bg-[#FAF8F5] border-y border-[#E2DDD3] py-3 sm:py-3.5 overflow-hidden select-none relative z-10"
        aria-label="Civic Affirmations Carousel"
      >
        <div className="animate-ticker flex items-center whitespace-nowrap">
          {/* Dual track loop to achieve seamless, gapless infinite scrolling */}
          {[0, 1].map((copyIdx) => (
            <div key={copyIdx} className="flex items-center shrink-0">
              {[
                { text: "Own It India", highlight: true },
                { text: "Viksit Bharat begins with Viksit Nagrik", highlight: false },
                { text: "Less Horn, More Sense", highlight: false },
                { text: "My Street, My Responsibility", highlight: false },
                { text: "Your Train, Your Responsibility", highlight: false },
                { text: "Your Waste, Your Responsibility", highlight: false },
                { text: "Respect Every Person", highlight: false },
                { text: "Everyday Civic Action", highlight: true },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center">
                  <span
                    className={`text-xs sm:text-[13px] tracking-wider uppercase font-extrabold ${item.highlight
                      ? "text-[#E96832] font-black"
                      : "text-[#14261D]"
                      }`}
                  >
                    {item.text}
                  </span>
                  {/* Decorative Tricolour Dot Separator */}
                  <span className="inline-flex items-center mx-5 sm:mx-6" aria-hidden="true">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E96832]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF] border border-[#CBD5E1] mx-1" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2A6F43]" />
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 
        ============================================================
        FOOTER
        ============================================================
      */}
      <SiteFooter />
    </div>
  );
}
