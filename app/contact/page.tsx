import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
};

const WHY_POINTS = [
  {
    title: "Founder-led engagement",
    desc: "You work directly with our founders — not account managers. Every engagement gets senior attention from day one.",
  },
  {
    title: "Proven IP accelerators",
    desc: "Our proprietary tools (ArviMind, ArviFlow) reduce delivery timelines and de-risk enterprise AI adoption.",
  },
  {
    title: "Deep domain expertise in BFSI, Manufacturing & Pharma",
    desc: "Industry-specific knowledge means faster time-to-value and fewer false starts.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-3">Get in Touch</h1>
          <div className="w-16 h-0.5 bg-[#F0821E] rounded-full mb-4" />
          <p className="text-gray-300 text-lg max-w-4xl">
            Talk to our founders. We work with enterprises serious about AI that delivers.
          </p>
        </div>
      </section>

      {/* Two-column layout — Form + Why Arvillium */}
      <section className="bg-[#FFF5EC] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left — Contact form */}
            <div className="lg:w-3/5">
              <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                <ContactForm />
              </div>
            </div>

            {/* Right — Why Arvillium */}
            <div className="lg:w-2/5">
              <div className="bg-[#1A1A1A] rounded-2xl p-8 text-white h-full">
                <h2 className="text-xl font-bold text-white mb-6">Why work with Arvillium?</h2>
                <ul className="space-y-5">
                  {WHY_POINTS.map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <span className="mt-1 w-5 h-5 rounded-full bg-[#FBAE40]/20 border border-[#FBAE40]/40 flex items-center justify-center shrink-0">
                        <svg className="w-3 h-3 text-[#FBAE40]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <div>
                        <p className="font-semibold text-white text-sm">{item.title}</p>
                        <p className="text-gray-400 text-sm mt-0.5">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-10">Contact Information</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Email */}
            <div className="flex items-start gap-4 p-6 bg-[#FFF5EC] rounded-2xl">
              <span className="w-10 h-10 bg-[#F0821E]/15 rounded-xl flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-[#F0821E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </span>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Email</p>
                <a href="mailto:info@arvillium.ai" className="text-[#1A1A1A] text-sm font-medium hover:text-[#F0821E] transition-colors">
                  info@arvillium.ai
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4 p-6 bg-[#FFF5EC] rounded-2xl">
              <span className="w-10 h-10 bg-[#F0821E]/15 rounded-xl flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-[#F0821E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </span>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Phone</p>
                <a href="tel:+919226673620" className="text-[#1A1A1A] text-sm font-medium hover:text-[#F0821E] transition-colors">
                  +91-9226673620
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4 p-6 bg-[#FFF5EC] rounded-2xl">
              <span className="w-10 h-10 bg-[#F0821E]/15 rounded-xl flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-[#F0821E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </span>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Address</p>
                <p className="text-[#1A1A1A] text-sm font-medium leading-relaxed">
                  401, Business Square, Mayur Colony,<br />Kothrud, Pune, India 411038
                </p>
                <p className="text-[#1A1A1A] text-sm font-medium leading-relaxed mt-3">
                  2nd Floor, 20th Main Road, KHB Colony,<br />7th Block, Koramangala,<br />Bengaluru, Karnataka 560095
                </p>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="flex items-start gap-4 p-6 bg-[#FFF5EC] rounded-2xl">
              <span className="w-10 h-10 bg-[#F0821E]/15 rounded-xl flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-[#F0821E]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </span>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">LinkedIn</p>
                <a href="https://www.linkedin.com/company/arvillium-solutions/?viewAsMember=true" target="_blank" rel="noopener noreferrer" className="text-[#1A1A1A] text-sm font-medium hover:text-[#F0821E] transition-colors">
                  Arvillium Solutions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
