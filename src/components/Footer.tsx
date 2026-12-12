import Link from "next/link";
import { ArrowUpRight, ShieldCheck, HeartHandshake } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#192722] text-[#F5F2EB] border-t border-[#192722] mt-24">
      {/* Top Banner */}
      <div className="border-b border-[#F5F2EB]/10 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-3">
            <span className="text-[#CF4935] text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <HeartHandshake className="w-4 h-4" /> A Collective Commitment
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">
              The India we want begins with us.
            </h3>
            <p className="text-[#68736D] text-sm max-w-xl text-[#F5F2EB]/80 leading-relaxed">
              Every clean street, orderly queue, safe road, and preserved train begins with a single citizen’s decision. Be that citizen.
            </p>
          </div>
          <div className="md:col-span-5 flex md:justify-end">
            <Link
              href="/get-involved"
              className="inline-flex items-center gap-2 bg-[#CF4935] hover:bg-[#B83A27] text-white px-6 py-3.5 text-sm font-bold tracking-wider uppercase transition-all"
            >
              Join The Movement
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="space-y-1">
              <span className="text-2xl font-black font-display tracking-tight text-white flex items-center gap-2">
                OWN IT INDIA
                <span className="w-2 h-2 rounded-full bg-[#CF4935]" />
              </span>
              <p className="text-xs uppercase tracking-widest text-[#CF4935] font-bold">
                Viksit Bharat begins with Viksit Nagrik.
              </p>
            </div>
            <p className="text-sm text-[#F5F2EB]/70 leading-relaxed pr-6">
              An independent, citizen-led initiative working to promote responsible citizenship and inspire positive behavioural change. Because the choices we make every day shape the country we share.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#F5F2EB]/60">
              <ShieldCheck className="w-4 h-4 text-[#CF4935]" />
              <span>Evidence-led, verified data, politically non-partisan</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/50">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-[#F5F2EB]/80 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#F5F2EB]/80 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/reality" className="text-[#F5F2EB]/80 hover:text-white transition-colors">
                  The Reality (Data & Stories)
                </Link>
              </li>
              <li>
                <Link href="/campaigns" className="text-[#F5F2EB]/80 hover:text-white transition-colors">
                  Campaigns & Media
                </Link>
              </li>
              <li>
                <Link href="/vision-2047" className="text-[#F5F2EB]/80 hover:text-white transition-colors">
                  Vision 2047 & Roadmap
                </Link>
              </li>
              <li>
                <Link href="/get-involved" className="text-[#F5F2EB]/80 hover:text-white transition-colors">
                  Get Involved
                </Link>
              </li>
            </ul>
          </div>

          {/* Themes Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/50">
              Core Civic Themes
            </h4>
            <ul className="space-y-2 text-xs text-[#F5F2EB]/70">
              <li className="flex items-center gap-2">
                <span className="text-[#CF4935] font-mono">01.</span> On the Road: Less Horn. More Sense.
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#CF4935] font-mono">02.</span> On the Rails: Your Train. Your Responsibility.
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#CF4935] font-mono">03.</span> Shared Spaces: My Street, My Responsibility.
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#CF4935] font-mono">04.</span> Noise & Consideration: Let Others Live in Peace.
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#CF4935] font-mono">05.</span> Cleanliness: Your Waste. Your Responsibility.
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#CF4935] font-mono">06.</span> Public Empathy: Respect Every Person.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Credits & Legal */}
        <div className="mt-14 pt-8 border-t border-[#F5F2EB]/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#F5F2EB]/50">
          <p>© Own It India. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-[#CF4935]">●</span>
            <span>Independent Citizen-Led Movement</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
