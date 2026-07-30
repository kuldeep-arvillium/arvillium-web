import Link from "next/link";
import type { Metadata } from "next";
import { TECH_GROUPS } from "@/lib/technologies";
import { TechLogoStrip } from "@/components/TechLogos";

const techItems = TECH_GROUPS.filter((g) =>
  ["Cloud", "Data Platforms", "Languages & Platforms"].includes(g.category)
).flatMap((g) => g.items);

export const metadata: Metadata = { title: "Data Engineering & Cloud Services" };

const capabilities = [
  "Data platform architecture & implementation",
  "Data ingestion, integration & orchestration",
  "Cloud data lakes & lakehouse architectures",
  "Data quality, governance & master data management",
  "Real-time and batch data pipelines",
  "Cloud migration & optimization",
  "Security, access control & compliance",
];

const engagementTypes = [
  {
    title: "Modernizing Legacy Platforms",
    description: "Rearchitect and migrate aging data systems to modern, scalable architectures.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    ),
  },
  {
    title: "AI-Ready Data Foundations",
    description: "Build the data infrastructure that makes enterprise AI reliable and governed.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 2.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
      </svg>
    ),
  },
  {
    title: "Cloud Migration & Cost Optimization",
    description: "Move to cloud with minimal disruption and measurable cost savings.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
      </svg>
    ),
  },
  {
    title: "Analytics & AI Scale-Up",
    description: "Scale your data platform to support growing analytics and AI workloads.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  },
];

const provenExperience = [
  { client: "Top 10 US Banks", detail: "Built and scaled enterprise data platforms with strict regulatory compliance." },
  { client: "Leading Pharma Companies", detail: "Delivered AI-ready cloud data architectures for R&D and compliance." },
  { client: "Large Manufacturing Firms", detail: "Led large-scale cloud and data transformations for operational intelligence." },
];

export default function DataCloudPage() {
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
            Data Engineering &amp; Cloud Services
          </h1>
          <div className="w-16 h-0.5 bg-[#FBAE40] rounded-full mb-6" />
          <p className="text-gray-300 text-lg max-w-4xl">
            Data platforms engineered for scale, security, and AI readiness.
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
                We design and operate scalable, secure data platforms and cloud architectures that enable
                analytics, AI, and enterprise digital transformation. Whether you&apos;re modernising a legacy
                data warehouse or building an AI-ready lakehouse from scratch, we bring deep engineering
                experience and a compliance-first mindset.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Capabilities</h3>
              <ul className="space-y-3">
                {capabilities.map((c) => (
                  <li key={c} className="flex items-center gap-3 text-gray-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FBAE40] shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How Clients Engage */}
      <section className="bg-[#FFF5EC] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">How Clients Engage</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {engagementTypes.map((e) => (
              <div key={e.title} className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-[#FBAE40]/10 flex items-center justify-center mb-4 text-[#FBAE40]">
                  {e.icon}
                </div>
                <h3 className="font-bold text-[#1A1A1A] mb-2 text-sm">{e.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{e.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proven Experience */}
      <section className="bg-[#1A1A1A] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Proven Experience</h2>
            <p className="text-gray-400">Built and operated in regulated, enterprise environments.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {provenExperience.map((p) => (
              <div key={p.client} className="bg-white/5 border border-white/10 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-[#FBAE40] mb-3">{p.client}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{p.detail}</p>
              </div>
            ))}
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
      <section className="bg-white py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">Build your data foundation</h2>
          <p className="text-gray-500 mb-8">Let&apos;s design a data platform that grows with your AI ambitions.</p>
          <Link href="/contact" className="inline-block px-8 py-4 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold transition-colors">
            Talk to Our Data Team
          </Link>
        </div>
      </section>
    </>
  );
}
