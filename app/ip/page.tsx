import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "IP & Accelerators" };

const ipCategories = [
  {
    title: "Technical IP",
    description: "Production-grade AI products in active enterprise use.",
    items: [
      { name: "ArviMind", tag: "Enterprise Knowledge Engine", href: "/ip/arvimind" },
      { name: "ArviFlow", tag: "Agentic Orchestration Engine", href: "/ip/arviflow" },
    ],
  },
  {
    title: "Consulting IP",
    description: "Structured frameworks to de-risk and accelerate AI adoption.",
    href: "/ip/consulting",
    items: [
      { name: "AI Strategy & Roadmap Framework", tag: null, href: "/ip/consulting" },
      { name: "AI Use Case Library", tag: null, href: "/ip/consulting" },
      { name: "AI Governance Framework", tag: null, href: "/ip/consulting" },
    ],
  },
];

const whyIPMatters = [
  {
    title: "Faster Delivery",
    description: "Reusable accelerators cut deployment time significantly on every engagement.",
    icon: "⚡",
  },
  {
    title: "Reduced Risk",
    description: "Proven, tested frameworks that have been validated in production environments.",
    icon: "🛡️",
  },
  {
    title: "Scalable Adoption",
    description: "IP that compounds in value — reused across engagements and improved continuously.",
    icon: "📈",
  },
];

export default function IPPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 bg-[#F0821E]/10 border border-[#F0821E]/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-[#F0821E] text-sm font-medium">Proprietary IP</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">IP &amp; Accelerators</h1>
          <p className="text-gray-300 text-lg max-w-4xl">
            Practical, reusable AI IP to accelerate delivery, reduce risk, and enable scalable enterprise AI
            adoption — while remaining services-led.
          </p>
        </div>
      </section>

      {/* IP Categories */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          {ipCategories.map((cat) => (
            <div key={cat.title}>
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2">{cat.title}</h2>
              <p className="text-gray-500 mb-8">{cat.description}</p>
              <div className="grid md:grid-cols-2 gap-6">
                {cat.items.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="group border border-gray-100 hover:border-[#F0821E]/30 rounded-2xl p-6 hover:shadow-md transition-all"
                  >
                    <h3 className="text-lg font-bold text-[#1A1A1A] group-hover:text-[#F0821E] transition-colors mb-1">
                      {item.name}
                    </h3>
                    {item.tag && <p className="text-[#FBAE40] text-sm">{item.tag}</p>}
                    <div className="mt-4 text-[#F0821E] text-sm font-medium inline-flex items-center gap-1">
                      Learn more
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why IP Matters */}
      <section className="bg-[#FFF5EC] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Why IP Matters</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {whyIPMatters.map((w) => (
              <div key={w.title} className="bg-white rounded-2xl p-8 border border-gray-100 text-center">
                <div className="text-4xl mb-4">{w.icon}</div>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">{w.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{w.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated IP Team */}
      <section className="bg-[#1A1A1A] py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-white mb-6">A Dedicated IP Team</h2>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-left space-y-4">
            {[
              "IP Lead: IP architecture, roadmap, quality, and governance",
              "4–5 AI Engineers: GenAI, agentic AI, evaluation, safety, MLOps",
              "Secure AI development environment with GPU compute",
              "Continuous development alongside client delivery",
              "Quarterly IP enhancements and new accelerators",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FBAE40] mt-2 shrink-0" />
                <p className="text-gray-300 text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
