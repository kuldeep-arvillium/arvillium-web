import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Healthcare" };

export default function HealthcarePage() {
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
              <path d="M4.5 12.5c0 4 3.5 6.5 7.5 8.5 4-2 7.5-4.5 7.5-8.5V7l-7.5-3L4.5 7v5.5z" />
              <path d="M12 9v6" />
              <path d="M9 12h6" />
            </svg>
            <h1 className="text-4xl lg:text-5xl font-bold text-white">Healthcare</h1>
          </div>
          <p className="text-gray-300 text-lg max-w-4xl">Transforming healthcare and pharmaceutical operations with cutting-edge digital technologies that enhance research, compliance, and patient care.</p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-8">Challenges We Solve</h2>
              <div className="space-y-6">
                {["Regulatory compliance complexity requiring traceable, auditable access to guidelines, submissions, and regulatory correspondence.", "R&D knowledge fragmentation across protocols, studies, and research content making synthesis slow and error-prone.", "Quality management overhead with manual SOPs, deviation tracking, and CAPA processes that slow operations."].map((c) => (
                  <div key={c} className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-[#F0821E] mt-2 shrink-0" /><p className="text-gray-600">{c}</p></div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-8">How We Help</h2>
              <div className="space-y-4">
                {[["Regulatory Intelligence", "Traceable access to regulatory guidelines, submissions, and regulatory correspondence via ArviMind."], ["R&D Knowledge Synthesis", "Unified search across protocols, studies, and research content for faster discovery."], ["Quality Management Automation", "Auditable access to SOPs, deviations, and compliance records with full traceability."], ["Clinical Trial Management", "Digital platforms for clinical trial coordination, data management, and compliance."]].map(([title, desc]) => (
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

      <section className="bg-[#1A1A1A] py-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Explore AI for Healthcare</h2>
          <Link href="/contact" className="inline-block px-8 py-4 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold transition-colors">Talk to Our Team</Link>
        </div>
      </section>
    </>
  );
}
