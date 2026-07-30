import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "ArviMind — Enterprise Knowledge Engine" };

const capabilities = [
  { title: "Secure Document Ingestion", description: "Ingest and index documents securely from any enterprise source." },
  { title: "Hybrid Retrieval", description: "Vector + structured data retrieval for high-accuracy answers." },
  { title: "Source Attribution", description: "Every answer is backed by traceable source citations and audit logs." },
  { title: "Hallucination Controls", description: "Built-in validation and confidence scoring to prevent unreliable outputs." },
  { title: "Role-Based Access", description: "Granular access control aligned to your enterprise security policies." },
  { title: "Cost Auditing", description: "Detailed cost auditing and comprehensive access control for governance." },
];

const industries = [
  {
    name: "Manufacturing",
    useCases: [
      "Source-backed answers from SOPs, manuals, and maintenance records",
      "Context-aware troubleshooting using historical failure data",
      "Quality deviation and CAPA retrieval",
    ],
  },
  {
    name: "Healthcare",
    useCases: [
      "Regulatory intelligence: traceable access to guidelines and submissions",
      "R&D knowledge synthesis across protocols, studies, and research",
      "Auditable access to SOPs, deviations, and compliance records",
    ],
  },
  {
    name: "BFSI",
    useCases: [
      "Policy interpretation: explainable answers from internal policies",
      "Risk case retrieval: consistent access to historical credit decisions",
      "Operations enablement: accurate policy and product information",
    ],
  },
];

export default function ArviMindPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/ip" className="text-[#F0821E] text-sm font-medium mb-4 inline-flex items-center gap-1 hover:underline">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            IP & Accelerators
          </Link>
          <div className="flex items-start justify-between flex-wrap gap-4 mt-3">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-3">ArviMind</h1>
              <p className="text-[#FBAE40] text-xl font-medium">Enterprise Knowledge Engine</p>
            </div>
            <span className="bg-[#FBAE40]/10 text-[#FBAE40] border border-[#FBAE40]/30 px-4 py-2 rounded-full text-sm font-semibold">
              In Active Production
            </span>
          </div>
          <p className="text-gray-300 text-lg max-w-4xl mt-6">
            A production-grade Retrieval-Augmented Generation (RAG) engine for enterprise knowledge —
            engineered for accuracy, traceability, and governance.
          </p>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Core Capabilities</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => (
              <div key={cap.title} className="bg-[#FFF5EC] rounded-2xl p-6 border border-[#F0821E]/10">
                <div className="w-2 h-6 bg-[#F0821E] rounded-full mb-4" />
                <h3 className="font-bold text-[#1A1A1A] mb-2">{cap.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Applications */}
      <section className="bg-[#FFF5EC] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Industry Applications</h2>
            <p className="text-gray-500">In active production use with 2 enterprise customers.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {industries.map((ind) => (
              <div key={ind.name} className="bg-white rounded-2xl p-8 border border-gray-100">
                <h3 className="text-lg font-bold text-[#1A1A1A] mb-5 pb-4 border-b border-gray-100">{ind.name}</h3>
                <ul className="space-y-3">
                  {ind.useCases.map((uc) => (
                    <li key={uc} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#FBAE40] mt-1.5 shrink-0" />
                      {uc}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A1A1A] py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Explore ArviMind for your enterprise</h2>
          <p className="text-gray-400 mb-8">
            In production with 2 enterprise customers. Let&apos;s discuss how it applies to your knowledge challenges.
          </p>
          <Link href="/contact" className="inline-block px-8 py-4 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold transition-colors">
            Request a Demo
          </Link>
        </div>
      </section>
    </>
  );
}
