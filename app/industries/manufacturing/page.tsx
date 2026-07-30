import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Manufacturing" };

export default function ManufacturingPage() {
  return (
    <>
      <section className="bg-[#1A1A1A] pt-28 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/industries" className="text-[#F0821E] text-sm font-medium mb-4 inline-flex items-center gap-1 hover:underline">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Industries
          </Link>
          <div className="flex items-center gap-4 mt-3 mb-4">
            <svg className="w-12 h-12 shrink-0" fill="none" viewBox="0 0 24 24" stroke="#F0821E" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 20h20" />
              <path d="M5 20V8l5 4V8l5 4V8l4 3v9" />
              <path d="M12 20v-5h3v5" />
            </svg>
            <h1 className="text-4xl lg:text-5xl font-bold text-white">Manufacturing</h1>
          </div>
          <p className="text-gray-300 text-lg max-w-4xl">Smart, AI-powered manufacturing solutions that optimise operations, reduce costs, and drive innovation.</p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-8">Challenges We Solve</h2>
              <div className="space-y-6">
                {["Manual product configuration and pricing processes that are slow, error-prone, and unable to scale across large catalogs.", "Unplanned downtime and reactive maintenance that drives up costs and reduces throughput.", "Quality control inefficiencies and manual inspection processes that miss defects and cause rework."].map((c) => (
                  <div key={c} className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-[#F0821E] mt-2 shrink-0" /><p className="text-gray-600">{c}</p></div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-8">How We Help</h2>
              <div className="space-y-4">
                {[["AI Product Configuration & Pricing", "Automate product selection, pricing, and quote generation across thousands of SKUs."], ["Predictive Maintenance Agents", "ArviFlow-powered agents that coordinate maintenance before failures occur."], ["Smart Factory Solutions", "AI-driven visibility and optimisation across production, quality, and supply chain."], ["Supply Chain Optimisation", "Intelligent supply chain planning that adapts to demand and disruption signals."]].map(([title, desc]) => (
                  <div key={title} className="bg-[#FFF5EC] rounded-xl p-5"><h3 className="font-bold text-[#1A1A1A] mb-1 text-sm">{title}</h3><p className="text-gray-500 text-sm">{desc}</p></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FFF5EC] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-8 text-center">Relevant IP</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {[{name:"ArviMind", tag:"Enterprise Knowledge Engine", href:"/ip/arvimind"},{name:"ArviFlow", tag:"Agentic Orchestration Engine", href:"/ip/arviflow"}].map((ip) => (
              <Link key={ip.name} href={ip.href} className="group bg-white border border-gray-100 hover:border-[#F0821E]/30 rounded-2xl p-6 transition-all">
                <h3 className="font-bold text-[#1A1A1A] group-hover:text-[#F0821E] transition-colors">{ip.name}</h3>
                <p className="text-[#FBAE40] text-sm mt-1">{ip.tag}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-[#FFF5EC] border border-[#F0821E]/10 rounded-2xl p-8">
            <span className="inline-block bg-[#F0821E]/10 text-[#F0821E] text-xs font-semibold px-3 py-1 rounded-full mb-4">Case Study</span>
            <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">AI-Based Product Configuration & Pricing</h3>
            <div className="flex gap-8 mb-4">
              {[["85%", "Faster quotes"], ["90%", "Fewer errors"], ["30%", "More conversions"]].map(([v, l]) => (
                <div key={l}><div className="text-2xl font-bold text-[#F0821E]">{v}</div><div className="text-xs text-gray-500">{l}</div></div>
              ))}
            </div>
            <Link href="/case-studies/ai-product-configuration-pricing" className="text-[#F0821E] font-medium text-sm hover:underline">Read case study →</Link>
          </div>
        </div>
      </section>

      <section className="bg-[#1A1A1A] py-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Explore AI for Manufacturing</h2>
          <Link href="/contact" className="inline-block px-8 py-4 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold transition-colors">Talk to Our Team</Link>
        </div>
      </section>
    </>
  );
}
