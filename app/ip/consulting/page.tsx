import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Consulting IPs" };

const frameworks = [
  {
    title: "AI Strategy & Roadmap Framework",
    description: "Business-aligned AI vision with prioritized use cases and a phased execution roadmap.",
    bullets: [
      "Business-aligned AI vision and opportunity assessment",
      "Prioritized use case backlog with value and complexity mapping",
      "Phased execution roadmap with milestones and governance checkpoints",
      "Technology and capability gap analysis",
    ],
  },
  {
    title: "AI Use Case Library",
    description: "Curated, domain-specific use cases mapped to business functions, value, and implementation complexity.",
    bullets: [
      "Pre-built use cases for BFSI, Manufacturing, and Pharma",
      "Value and complexity scoring for each use case",
      "Implementation patterns and technology recommendations",
      "ROI estimation frameworks",
    ],
  },
  {
    title: "AI Workshops & Enablement",
    description: "Hands-on workshops that build alignment and capability across leadership and technical teams.",
    bullets: [
      "CXO strategy workshops on AI vision and priorities",
      "Use-case discovery sessions with business stakeholders",
      "Technical deep dives for engineering and data teams",
      "AI literacy programmes for broader organisation",
    ],
  },
  {
    title: "AI Governance & Responsible AI Framework",
    description: "A comprehensive governance framework for trustworthy, compliant, and responsible AI deployment.",
    bullets: [
      "Explainability and model transparency standards",
      "Risk management and human-in-the-loop controls",
      "Regulatory alignment (GDPR, HIPAA, financial regulations)",
      "Bias detection, monitoring, and remediation protocols",
    ],
  },
];

const steps = [
  { step: "Assess", description: "Evaluate AI readiness, data maturity, and strategic priorities." },
  { step: "Strategize", description: "Define AI vision, prioritized use cases, and execution roadmap." },
  { step: "Enable", description: "Run workshops, build capability, and align stakeholders." },
  { step: "Govern", description: "Implement governance, monitoring, and responsible AI controls." },
];

export default function ConsultingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/ip" className="text-[#F0821E] text-sm font-medium mb-4 inline-flex items-center gap-1 hover:underline">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            IP & Accelerators
          </Link>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mt-3 mb-6">Consulting IPs</h1>
          <p className="text-gray-300 text-lg max-w-4xl">
            Structured, repeatable frameworks that help enterprises start AI initiatives the right way —
            de-risking adoption from day one.
          </p>
        </div>
      </section>

      {/* Frameworks */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Core Consulting IPs</h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              Provide structured, repeatable frameworks that help enterprises start AI initiatives the right way.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {frameworks.map((f) => (
              <div key={f.title} className="bg-[#FFF5EC] rounded-2xl p-8 border border-[#F0821E]/10">
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">{f.title}</h3>
                <p className="text-gray-600 text-sm mb-5">{f.description}</p>
                <ul className="space-y-2">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#F0821E] mt-1.5 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Steps */}
      <section className="bg-[#1A1A1A] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">How We Engage</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={s.step} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-3/4 right-0 h-px bg-white/10" />
                )}
                <div className="w-12 h-12 rounded-full bg-[#F0821E] text-white font-bold flex items-center justify-center mx-auto mb-4">
                  {i + 1}
                </div>
                <h3 className="text-white font-bold mb-2">{s.step}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">Start your AI strategy right</h2>
          <p className="text-gray-500 mb-8">Our consulting IPs have helped enterprises across BFSI, Manufacturing, and Pharma get AI right from the start.</p>
          <Link href="/contact" className="inline-block px-8 py-4 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold transition-colors">
            Talk to Our Consultants
          </Link>
        </div>
      </section>
    </>
  );
}
