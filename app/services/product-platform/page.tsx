import Link from "next/link";
import type { Metadata } from "next";
import { TECH_GROUPS } from "@/lib/technologies";
import { TechLogoStrip } from "@/components/TechLogos";

const techItems = TECH_GROUPS.filter((g) =>
  ["Languages & Platforms", "Cloud"].includes(g.category)
).flatMap((g) => g.items);

export const metadata: Metadata = { title: "Product & Platform Engineering" };

const capabilities = [
  "Custom product and platform engineering",
  "Application modernisation & re-architecture",
  "Cloud-native & microservices architecture",
  "Data platforms & API ecosystems",
  "Enterprise-grade UI/UX design",
  "AI-assisted software development workflows",
];

const aiEdge = [
  {
    title: "AI-Powered Code Generation",
    description: "Accelerate development with AI-assisted code generation and refactoring.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
  },
  {
    title: "Faster Prototyping",
    description: "Reduce time from concept to working prototype without sacrificing quality.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: "Improved Developer Productivity",
    description: "AI tools that let engineers focus on complex problems, not boilerplate.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z" />
      </svg>
    ),
  },
  {
    title: "Human-Reviewed Outputs",
    description: "Every AI-generated output is reviewed and validated before it ships.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.745 3.745 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.745 3.745 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
  },
];

export default function ProductPlatformPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/services" className="text-[#F0821E] text-sm font-medium mb-4 inline-flex items-center gap-1 hover:underline">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Services
          </Link>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mt-3 mb-3">
            Product &amp; Platform Engineering
          </h1>
          <div className="w-16 h-0.5 bg-[#F0821E] rounded-full mb-6" />
          <p className="text-gray-300 text-lg max-w-4xl">
            Digital platforms engineered to be AI-ready, scalable, and enterprise-grade from day one.
          </p>
        </div>
      </section>

      {/* What We Do */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-[#1A1A1A] mb-6">What We Do</h2>
              <p className="text-gray-600 leading-relaxed">
                We engineer scalable, secure, cloud-native digital products and platforms, leveraging
                AI-assisted development to accelerate delivery without compromising quality or governance.
                From custom products to platform modernisation — we build for enterprise scale.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Capabilities</h3>
              <ul className="space-y-3">
                {capabilities.map((c) => (
                  <li key={c} className="flex items-center gap-3 text-gray-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#F0821E] shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The AI Edge */}
      <section className="bg-[#FFF5EC] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">The AI Edge</h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              We use AI-assisted workflows to deliver faster, without cutting corners on quality.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiEdge.map((e) => (
              <div key={e.title} className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-[#F0821E]/10 flex items-center justify-center mb-4 text-[#F0821E]">
                  {e.icon}
                </div>
                <h3 className="font-bold text-[#1A1A1A] mb-2 text-sm">{e.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{e.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Story */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-[#FFF5EC] border border-[#F0821E]/10 rounded-2xl p-10">
            <span className="inline-block bg-[#F0821E]/10 text-[#F0821E] text-xs font-semibold px-3 py-1 rounded-full mb-6">Manufacturing</span>
            <h3 className="text-xl font-bold text-[#1A1A1A] mb-4">
              AI-Based Product Configuration &amp; Pricing Platform
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Engineered an AI-based product configuration and pricing platform to automate selection,
              configuration, and pricing across a 2000+ product catalog for a leading industrial valve manufacturer.
            </p>
            <div className="flex flex-wrap gap-6 mb-6">
              {[["85%", "Faster quotes"], ["90%", "Fewer pricing errors"], ["30%", "More conversions"]].map(([val, label]) => (
                <div key={label}>
                  <div className="text-2xl font-bold text-[#F0821E]">{val}</div>
                  <div className="text-xs text-gray-500">{label}</div>
                </div>
              ))}
            </div>
            <Link href="/case-studies/ai-product-configuration-pricing" className="text-[#F0821E] font-medium text-sm hover:underline">
              Read the full case study →
            </Link>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="bg-[#FFF5EC] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-10">Technologies We Use</h2>
          <TechLogoStrip techs={techItems} />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A1A1A] py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Build something enterprise-grade</h2>
          <p className="text-gray-400 mb-8">AI-ready. Cloud-native. Production-grade from day one.</p>
          <Link href="/contact" className="inline-block px-8 py-4 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold transition-colors">
            Talk to Our Engineering Team
          </Link>
        </div>
      </section>
    </>
  );
}
