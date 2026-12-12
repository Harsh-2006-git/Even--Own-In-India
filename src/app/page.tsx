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
        className={`fixed top-0 inset-x-0 z-50 bg-white transition-shadow duration-200 ${scrolled
          ? "shadow-[0_2px_12px_rgba(25,39,34,0.06)] border-b border-[#D8D5CC]"
          : "border-b border-[#E8E4DB]"
          }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 h-16 md:h-[72px] flex items-center justify-between">
          {/* Logo on Left: OWN IT INDIA + Indian Tricolour Wave */}
          <Link href="/" className="flex items-center gap-3 group py-1">
            <div className="flex flex-col leading-[0.88]">
              <span className="text-[20px] md:text-[22px] font-black tracking-tight font-display text-[#192722]">
                OWN IT
              </span>
              <span className="text-[20px] md:text-[22px] font-black tracking-tight font-display text-[#192722]">
                INDIA
              </span>
            </div>

            {/* Indian Tricolour Wave Mark */}
            <svg
              className="w-14 h-7 -mt-0.5 ml-0.5"
              viewBox="0 0 68 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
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

          {/* Action CTA Button */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="/get-involved"
              className="inline-flex items-center gap-1.5 bg-[#F36B16] hover:bg-[#df5c0c] text-white text-xs uppercase tracking-wider font-bold px-4 py-2 rounded-full transition-all shadow-sm hover:scale-102"
            >
              Get Involved
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#192722] hover:text-[#F36B16] transition-colors"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[#D8D5CC] px-6 py-6 space-y-3 shadow-xl">
            {NAV_ITEMS.map((item) => {
              const isActive = item.href === "/";
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 text-base font-semibold rounded-md ${isActive
                    ? "text-[#F36B16] bg-[#FDF5F3] font-bold"
                    : "text-[#202824] hover:bg-[#F5F2EB]"
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      {/* 
        ============================================================
        SECTION 1: HERO SECTION (Bold Kinetic Scroll Animation)
        ============================================================
      */}
      <section className="relative w-full h-screen h-[100dvh] overflow-hidden bg-[#ECEFEF] text-[#192722] flex flex-col justify-between select-none pt-16 md:pt-[72px] border-b border-[#D8D5CC]">
        {/* Background Visual Layer with Dynamic Zoom & Parallax */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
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

        {/* Hero Content (Left Side) with Kinetic Sliding Scroll Animation */}
        <div className="relative z-20 flex-grow flex items-center">
          <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            <div
              className={`max-w-[700px] space-y-5 md:space-y-6 transition-all duration-700 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
            >

              {/* Main Heading: Dynamic Kinetic Split on Scroll */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[76px] font-black text-[#192722] leading-[1.01] tracking-tight font-display">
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
                className="space-y-5 md:space-y-6 will-change-transform transition-all duration-75 ease-out"
                style={{
                  transform: `translate3d(0, ${heroProgress * 90}px, 0) scale(${1 - heroProgress * 0.08})`,
                  opacity: Math.max(1 - heroProgress * 1.25, 0),
                }}
              >
                {/* Description */}
                <p className="text-base sm:text-lg text-[#3F4943] font-normal leading-relaxed max-w-[600px]">
                  An independent, citizen-led initiative working to promote responsible citizenship and inspire positive behavioural change.
                </p>

                {/* Tagline with orange horizontal accent rule */}
                <div className="space-y-2.5 pt-1">
                  <div className="w-12 h-[3.5px] bg-[#F36B16] rounded-full" />
                  <p className="text-lg sm:text-xl font-bold italic tracking-wide text-[#192722]">
                    Viksit Bharat begins with <span className="text-[#F36B16]">Viksit Nagrik</span>.
                  </p>
                </div>

                {/* Two Horizontal Rounded Pill Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href="/reality"
                    className="group inline-flex items-center justify-center px-8 py-3.5 bg-[#F36B16] hover:bg-[#df5c0c] text-white font-bold text-sm sm:text-[15px] rounded-full transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 active:scale-95"
                  >
                    <span>Explore the Reality</span>
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center px-8 py-3.5 bg-transparent hover:bg-[#192722] hover:text-white text-[#192722] font-semibold text-sm sm:text-[15px] rounded-full border border-[#192722] transition-all duration-300 hover:scale-105 active:scale-95"
                  >
                    Who We Are
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Interactive Bottom Scroll Cue (Gracefully fades on scroll) */}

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
