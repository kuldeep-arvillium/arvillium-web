import Link from "next/link";
import type { Metadata } from "next";
import { TECH_GROUPS } from "@/lib/technologies";
import { TechLogoStrip } from "@/components/TechLogos";

const techItems = TECH_GROUPS.filter((g) =>
  ["LLMs & Models", "Frameworks & Tools", "Languages & Platforms"].includes(g.category)
).flatMap((g) => g.items);

export const metadata: Metadata = { title: "AI & Generative AI Services" };

const capabilities = [
  "GenAI & Agentic AI strategy",
  "GenAI & Agentic AI solutions",
  "LLM-based copilots and decision assistants",
  "Machine learning & predictive analytics",
  "Knowledge intelligence & RAG systems",
  "Natural Language Processing (NLP)",
  "Agentic AI workflows",
];

const trustPillars = [
  {
    title: "Human-in-the-loop AI design",
    description: "Every critical decision involves human validation. We design for oversight by default.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
  },
  {
    title: "Explainability & auditability",
    description: "Traceable reasoning, source attribution, and full audit trails on all AI outputs.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Data security & access controls",
    description: "Role-based access, data sandboxing, and secure AI environments throughout.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: "Model governance & drift management",
    description: "Continuous monitoring, evaluation, and governance tooling for production AI.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
  },
];

export default function AiGenaiPage() {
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
            Artificial Intelligence &amp; Generative AI
          </h1>
          <div className="w-16 h-0.5 bg-[#F0821E] rounded-full mb-6" />
          <p className="text-gray-300 text-lg max-w-4xl">
            AI systems engineered for accuracy, governance, and real-world business outcomes.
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
                We engineer enterprise-grade AI solutions using disciplined AI-assisted workflows to accelerate
                deployment without compromising accuracy, security, or governance. From strategy through to
                production — we build AI that enterprises can trust.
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

      {/* Built for Enterprise Trust */}
      <section className="bg-[#FFF5EC] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Built for Enterprise Trust</h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              Governance, security, and explainability are not afterthoughts — they are core to how we build.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustPillars.map((p) => (
              <div key={p.title} className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-[#F0821E]/10 flex items-center justify-center mb-4 text-[#F0821E]">
                  {p.icon}
                </div>
                <h3 className="font-bold text-[#1A1A1A] mb-2 text-sm">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IP Highlight */}
      <section className="bg-[#1A1A1A] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-white mb-3">Backed by Proprietary IP</h2>
            <p className="text-gray-400">Our AI services are accelerated by two production-grade AI products.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              { name: "ArviMind", tag: "Enterprise Knowledge Engine", href: "/ip/arvimind" },
              { name: "ArviFlow", tag: "Agentic Orchestration Engine", href: "/ip/arviflow" },
            ].map((ip) => (
              <Link key={ip.name} href={ip.href} className="group bg-white/5 border border-white/10 hover:border-[#F0821E]/50 rounded-2xl p-6 transition-all">
                <h3 className="text-xl font-bold text-white group-hover:text-[#F0821E] transition-colors">{ip.name}</h3>
                <p className="text-[#FBAE40] text-sm mt-1 mb-4">{ip.tag}</p>
                <span className="text-[#F0821E] text-sm font-medium inline-flex items-center gap-1">
                  Learn more
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Success Story */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-[#FFF5EC] border border-[#F0821E]/10 rounded-2xl p-10">
            <span className="inline-block bg-[#F0821E]/10 text-[#F0821E] text-xs font-semibold px-3 py-1 rounded-full mb-6">BFSI</span>
            <h3 className="text-xl font-bold text-[#1A1A1A] mb-4">
              AI-Driven Investment Intelligence Platform
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Built an AI-driven investment intelligence platform that unified complex economic, capability, and
              portfolio data into a single decision engine. Reduced data prep time by 85% and expanded portfolio
              coverage by 3×.
            </p>
            <Link href="/case-studies/ai-investment-intelligence" className="text-[#F0821E] font-medium text-sm hover:underline">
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
          <h2 className="text-2xl font-bold text-white mb-4">Start your AI journey</h2>
          <p className="text-gray-400 mb-8">From strategy to production — we&apos;ll take you there.</p>
          <Link href="/contact" className="inline-block px-8 py-4 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold transition-colors">
            Talk to Our AI Team
          </Link>
        </div>
      </section>
    </>
  );
}
