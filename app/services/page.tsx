import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Services" };

const services = [
  {
    title: "Artificial Intelligence & Generative AI",
    description:
      "Enterprise-grade AI systems engineered for accuracy, governance, and real-world business outcomes. GenAI strategy, LLM copilots, RAG systems, agentic workflows, and ML/predictive analytics.",
    href: "/services/ai-genai",
    accent: "#F0821E",
  },
  {
    title: "Data Engineering & Cloud",
    description:
      "Scalable, secure data platforms and cloud architectures that power analytics, AI, and enterprise digital transformation. Data lakes, pipelines, cloud migration, and governance.",
    href: "/services/data-cloud",
    accent: "#FBAE40",
  },
  {
    title: "Product & Platform Engineering",
    description:
      "AI-ready, scalable, enterprise-grade digital products and platforms built with AI-assisted development. Custom engineering, app modernisation, cloud-native architecture, and API ecosystems.",
    href: "/services/product-platform",
    accent: "#F0821E",
  },
];

const engagementSteps = [
  { step: "01", title: "Discovery & Strategy", description: "Understand your business goals, data landscape, and AI readiness." },
  { step: "02", title: "Architecture & Design", description: "Design scalable, secure, governed solutions aligned to your enterprise standards." },
  { step: "03", title: "Build & Deploy", description: "Engineer and ship production-grade solutions using AI-accelerated workflows." },
  { step: "04", title: "Operate & Improve", description: "Monitor, govern, and continuously improve with feedback from real-world use." },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#F0821E] text-sm font-medium mb-4 uppercase tracking-wider">What We Do</p>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">Our Services</h1>
          <p className="text-gray-300 text-lg max-w-4xl">
            Turning digital, data, and AI capabilities into measurable enterprise outcomes.
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="group border border-gray-100 rounded-2xl p-8 hover:border-[#F0821E]/30 hover:shadow-lg transition-all duration-200"
              >
                <div
                  className="w-2 h-10 rounded-full mb-6"
                  style={{ backgroundColor: s.accent }}
                />
                <h2 className="text-xl font-bold text-[#1A1A1A] mb-4 group-hover:text-[#F0821E] transition-colors">
                  {s.title}
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{s.description}</p>
                <span className="text-[#F0821E] text-sm font-medium inline-flex items-center gap-1">
                  Explore
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How We Engage */}
      <section className="bg-[#FFF5EC] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">How We Engage</h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              A structured approach from discovery to continuous improvement.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {engagementSteps.map((step, i) => (
              <div key={step.step} className="relative">
                {i < engagementSteps.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-full w-full h-px bg-[#F0821E]/20 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-full bg-[#F0821E] text-white font-bold text-sm flex items-center justify-center mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-[#1A1A1A] mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A1A1A] py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Ready to start?</h2>
          <p className="text-gray-400 mb-8">Tell us about your challenge. We&apos;ll respond within 1 business day.</p>
          <Link href="/contact" className="inline-block px-8 py-4 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold transition-colors">
            Talk to Our Team
          </Link>
        </div>
      </section>
    </>
  );
}
