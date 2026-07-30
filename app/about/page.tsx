import Link from "next/link";
import type { Metadata } from "next";
import { CountUp } from "@/components/CountUp";

export const metadata: Metadata = { title: "About Us" };

const strengths = [
  {
    title: "Proven Exits",
    description: "PE-backed exits with ~8x post-acquisition growth. Unicorn exits through IPO.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0" />
      </svg>
    ),
  },
  {
    title: "AI & GenAI Niche",
    description: "Experience building AI-focused companies and niche AI solutions from the ground up.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
  },
  {
    title: "IP-Led Scaling",
    description: "Built companies focused on IP-based scaling. Each IP worth $10M+ revenue.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: "Scale of Execution",
    description: "IPO-scale execution experience, 500-member AI practice built and operated.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  },
];

const marketDrivers = [
  {
    title: "The Expertise Gap",
    statNum: 63,
    statSuffix: "%",
    statLabel: "of CEOs cite AI talent shortage as #1 barrier",
    description:
      "WEF 2025: Enterprises cannot hire AI talent fast enough, so they must outsource to specialist service firms.",
  },
  {
    title: "Data Readiness",
    statNum: 15,
    statSuffix: "%",
    statLabel: "of enterprises have AI-ready data",
    description:
      "Only 15% of enterprises have data clean enough for advanced AI. Implementation firms are capturing billions in Data Engineering and Governance services.",
  },
  {
    title: "Agentic AI Shift",
    statNum: undefined as number | undefined,
    statSuffix: "",
    statDisplay: "Next",
    statLabel: "wave is Agentic AI",
    description:
      "Gartner and IDC predict the next wave is Agentic AI — AI that takes action. This requires complex System Integration that cannot be automated by software alone.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#F0821E] text-sm font-medium mb-4 uppercase tracking-wider">About</p>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-3">About Arvillium</h1>
          <div className="w-16 h-0.5 bg-[#F0821E] rounded-full mb-6" />
          <p className="text-gray-300 text-lg max-w-4xl">
            AI services engineered with IP-driven differentiation — built by founders who have done it before.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="reveal">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-6">
              We build AI that actually works for enterprises.
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Arvillium is a founder-led AI services company focused on three sectors — BFSI, Manufacturing,
              and Healthcare — where our deep domain expertise translates directly into measurable business outcomes.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              We differentiate through our proprietary IP — ArviMind and ArviFlow — and our consulting
              frameworks, which reduce risk and accelerate adoption. Our leadership team brings prior exits,
              M&A experience, and IPO-scale execution to every engagement.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Unlike generalist IT services firms, we work exclusively in the AI and data space — bringing
              specialist depth, reusable IP, and a founder-led delivery model that aligns our success directly
              with yours.
            </p>
          </div>
        </div>
      </section>

      {/* Why Arvillium */}
      <section className="bg-[#FFF5EC] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Why Arvillium</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              A combination of domain expertise, AI niche, and a track record of successful exits.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 reveal" style={{ transitionDelay: "150ms" }}>
            {strengths.map((s) => (
              <div key={s.title} className="bg-white rounded-2xl p-8 border border-gray-100">
                <div className="w-12 h-12 rounded-xl bg-[#F0821E]/10 flex items-center justify-center text-[#F0821E] mb-4">
                  {s.icon}
                </div>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">{s.title}</h3>
                <p className="text-gray-500 leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Market Context */}
      <section className="bg-[#1A1A1A] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl font-bold text-white mb-4">The AI Opportunity</h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Why enterprises are turning to specialist AI services firms right now.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 reveal" style={{ transitionDelay: "150ms" }}>
            {marketDrivers.map((d) => (
              <div key={d.title} className="bg-white/5 border border-white/10 rounded-2xl p-8">
                <div className="text-4xl font-bold text-[#F0821E] mb-1">
                  {d.statNum !== undefined
                    ? <CountUp to={d.statNum} suffix={d.statSuffix} />
                    : d.statDisplay}
                </div>
                <div className="text-[#FBAE40] text-sm font-medium mb-4">{d.statLabel}</div>
                <h3 className="text-lg font-bold text-white mb-3">{d.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{d.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">Work with us</h2>
          <p className="text-gray-500 mb-8">
            Founder-led engagement. Proven IP. Deep domain expertise.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
