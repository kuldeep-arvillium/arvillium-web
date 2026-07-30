import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "ArviFlow — Enterprise Agentic Orchestration Engine" };

const capabilities = [
  { title: "Task Planning & Orchestration", description: "Multi-step workflow planning and execution with full state management." },
  { title: "Enterprise System Integration", description: "Connect with ERP, CRM, data platforms, and any enterprise system via APIs." },
  { title: "Policy-Driven Decision Logic", description: "Configurable business rules and policies govern agent decision-making." },
  { title: "Human-in-the-Loop Validation", description: "Escalation points and approval workflows keep humans in control." },
  { title: "Exception Handling & Auditability", description: "Every agent action is logged, auditable, and recoverable on exception." },
];

const industries = [
  {
    name: "Manufacturing",
    agents: [
      "Planning & scheduling agents",
      "Quality deviation and RCA agents",
      "Predictive maintenance coordination",
    ],
  },
  {
    name: "Healthcare",
    agents: [
      "Regulatory review and gap-check agents",
      "Compliance monitoring agents",
      "R&D insight synthesis agents",
    ],
  },
  {
    name: "BFSI",
    agents: [
      "Risk assessment agents",
      "Compliance validation agents",
      "Case management and investigation agents",
    ],
  },
];

export default function ArviFlowPage() {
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
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-3">ArviFlow</h1>
              <p className="text-[#FBAE40] text-xl font-medium">Enterprise Agentic Orchestration Engine</p>
            </div>
            <span className="bg-[#FBAE40]/10 text-[#FBAE40] border border-[#FBAE40]/30 px-4 py-2 rounded-full text-sm font-semibold">
              In Active Production
            </span>
          </div>
          <p className="text-gray-300 text-lg max-w-4xl mt-6">
            Reusable agent frameworks that go beyond Q&amp;A to plan, reason, and orchestrate multi-step
            enterprise workflows — with human oversight at every critical step.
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
                <div className="w-2 h-6 bg-[#FBAE40] rounded-full mb-4" />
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
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Agent Applications by Industry</h2>
            <p className="text-gray-500">In active production use with 2 enterprise customers.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {industries.map((ind) => (
              <div key={ind.name} className="bg-white rounded-2xl p-8 border border-gray-100">
                <h3 className="text-lg font-bold text-[#1A1A1A] mb-5 pb-4 border-b border-gray-100">{ind.name}</h3>
                <ul className="space-y-3">
                  {ind.agents.map((agent) => (
                    <li key={agent} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#FBAE40] mt-1.5 shrink-0" />
                      {agent}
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
          <h2 className="text-2xl font-bold text-white mb-4">Explore ArviFlow for your enterprise</h2>
          <p className="text-gray-400 mb-8">
            In production with 2 enterprise customers. Let&apos;s discuss your agentic AI use case.
          </p>
          <Link href="/contact" className="inline-block px-8 py-4 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold transition-colors">
            Request a Demo
          </Link>
        </div>
      </section>
    </>
  );
}
