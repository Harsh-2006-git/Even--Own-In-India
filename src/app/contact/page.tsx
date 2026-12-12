import Link from "next/link";
import { Mail, MapPin, Globe, ArrowRight } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-[#192722]/10 bg-[#FCFAF6] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="editorial-kicker text-[#CF4935]">Contact // Connect Directly</div>
            <h1 className="text-4xl sm:text-5xl font-bold font-display text-[#192722]">
              Get in Touch
            </h1>
            <p className="text-lg text-[#68736D]">
              Questions, institutional partnerships, research inquiries, or campaign coordination.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 border border-[#192722]/10 bg-[#FCFAF6] space-y-3">
            <Mail className="w-6 h-6 text-[#CF4935]" />
            <h3 className="text-lg font-bold font-display text-[#192722]">General Inquiries</h3>
            <p className="text-sm text-[#68736D]">
              Reach our national secretariat for campaign coordination and queries.
            </p>
            <p className="font-mono text-xs font-bold text-[#192722] pt-2">contact@ownitindia.org</p>
          </div>

          <div className="p-8 border border-[#192722]/10 bg-[#FCFAF6] space-y-3">
            <Globe className="w-6 h-6 text-[#CF4935]" />
            <h3 className="text-lg font-bold font-display text-[#192722]">Research & Data</h3>
            <p className="text-sm text-[#68736D]">
              To submit RTI data, verified civic statistics, or academic research collaborations.
            </p>
            <p className="font-mono text-xs font-bold text-[#192722] pt-2">civiclab@ownitindia.org</p>
          </div>

          <div className="p-8 border border-[#192722]/10 bg-[#FCFAF6] space-y-3">
            <MapPin className="w-6 h-6 text-[#CF4935]" />
            <h3 className="text-lg font-bold font-display text-[#192722]">Movement Structure</h3>
            <p className="text-sm text-[#68736D]">
              Independent, decentralised, citizen-led initiative operating nationwide.
            </p>
            <p className="font-mono text-xs font-bold text-[#192722] pt-2">All Indian States & UTs</p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/get-involved"
            className="inline-flex items-center gap-2 bg-[#CF4935] hover:bg-[#B83A27] text-white px-7 py-3.5 text-xs font-bold uppercase tracking-wider"
          >
            Go to Interest Form
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
