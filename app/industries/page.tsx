import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Industries We Serve" };

const industries = [
  {
    name: "BFSI",
    href: "/industries/bfsi",
    icon: "🏦",
    description: "AI for regulated financial services — policy interpretation, risk intelligence, compliance automation, and operations enablement.",
    useCases: ["AI Investment Intelligence", "Policy & Compliance Automation", "Risk Case Retrieval", "Operations Enablement"],
  },
  {
    name: "Manufacturing",
    href: "/industries/manufacturing",
    icon: "🏭",
    description: "Smart manufacturing solutions that optimise operations, reduce costs, and drive innovation at scale.",
    useCases: ["AI Product Configuration & Pricing", "Predictive Maintenance", "Smart Factory Solutions", "Supply Chain Optimisation"],
  },
  {
    name: "Healthcare",
    href: "/industries/healthcare",
    icon: "💊",
    description: "AI-powered digital technologies that enhance research, regulatory compliance, and operational efficiency.",
    useCases: ["Regulatory Intelligence", "R&D Knowledge Synthesis", "Quality Management", "Clinical Trial Management"],
  },
];

const trustReasons = [
  { title: "Deep Domain Understanding", description: "We don't just understand AI — we understand the domain workflows, regulatory context, and operational realities of each sector." },
  { title: "Compliance-First AI Design", description: "Every solution is designed with the governance, auditability, and regulatory alignment requirements of regulated industries." },
  { title: "Proven in Production", description: "Our IP and solutions are in active production use with enterprise clients in these industries — not just pilots." },
];

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#F0821E] text-sm font-medium mb-4 uppercase tracking-wider">Sectors</p>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">Industries We Serve</h1>
          <p className="text-gray-300 text-lg max-w-4xl">
            Deep domain expertise across regulated, complex, data-intensive industries.
          </p>
        </div>
      </section>

      {/* Industry Cards */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {industries.map((ind) => (
              <Link
                key={ind.name}
                href={ind.href}
                className="group border border-gray-100 hover:border-[#F0821E]/30 rounded-2xl p-8 hover:shadow-lg transition-all duration-200"
              >
                <div className="flex items-center gap-4 mb-5">
                  <span className="text-4xl">{ind.icon}</span>
                  <h2 className="text-2xl font-bold text-[#1A1A1A] group-hover:text-[#F0821E] transition-colors">{ind.name}</h2>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{ind.description}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {ind.useCases.map((uc) => (
                    <span key={uc} className="text-xs bg-[#FFF5EC] text-[#F0821E] px-3 py-1 rounded-full">{uc}</span>
                  ))}
                </div>
                <span className="text-[#F0821E] text-sm font-medium inline-flex items-center gap-1">
                  Explore {ind.name}
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Trust */}
      <section className="bg-[#FFF5EC] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Why Regulated Industries Trust Us</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {trustReasons.map((r) => (
              <div key={r.title} className="bg-white rounded-2xl p-8 border border-gray-100">
                <h3 className="text-lg font-bold text-[#1A1A1A] mb-3">{r.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{r.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A1A1A] py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Deep expertise, real results</h2>
          <p className="text-gray-400 mb-8">Talk to us about your industry-specific AI challenge.</p>
          <Link href="/contact" className="inline-block px-8 py-4 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold transition-colors">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
