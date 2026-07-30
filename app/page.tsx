import Link from "next/link";
import type { Metadata } from "next";
import ContactForm from "./contact/ContactForm";
import { ALL_TECHS } from "@/lib/technologies";
import { TechLogoStrip } from "@/components/TechLogos";
import { CountUp } from "@/components/CountUp";
import { HeroAnimation } from "@/components/HeroAnimation";

export const metadata: Metadata = {
  title: "Arvillium — AI Services Engineered with IP-Driven Differentiation",
};

const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    title: "Artificial Intelligence & GenAI",
    description:
      "Enterprise-grade AI systems engineered for accuracy, governance, and real-world business outcomes. From GenAI strategy to agentic AI workflows.",
    href: "/services/ai-genai",
    accent: "#F0821E",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 2.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
      </svg>
    ),
    title: "Data Engineering & Cloud",
    description:
      "Scalable, secure data platforms and cloud architectures that power analytics, AI, and enterprise digital transformation.",
    href: "/services/data-cloud",
    accent: "#FBAE40",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0l4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0l-5.571 3-5.571-3" />
      </svg>
    ),
    title: "Product & Platform Engineering",
    description:
      "AI-ready, scalable, enterprise-grade digital products and platforms built with AI-assisted development workflows.",
    href: "/services/product-platform",
    accent: "#F0821E",
  },
];

const ipProducts = [
  {
    name: "ArviMind",
    tagline: "Enterprise Knowledge Engine",
    description:
      "A production-grade RAG engine for enterprise knowledge — engineered for accuracy, traceability, and governance.",
    href: "/ip/arvimind",
  },
  {
    name: "ArviFlow",
    tagline: "Agentic Orchestration Engine",
    description:
      "Reusable agent frameworks that plan, reason, and orchestrate multi-step enterprise workflows with human oversight.",
    href: "/ip/arviflow",
  },
];

const industries = [
  {
    name: "BFSI",
    href: "/industries/bfsi",
    icon: (
      <svg className="w-14 h-14" fill="none" viewBox="0 0 24 24" stroke="#F0821E" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18" />
        <path d="M3 10h18" />
        <path d="M5 6l7-3 7 3" />
        <path d="M6 10v11" />
        <path d="M10 10v11" />
        <path d="M14 10v11" />
        <path d="M18 10v11" />
      </svg>
    ),
  },
  {
    name: "Manufacturing",
    href: "/industries/manufacturing",
    icon: (
      <svg className="w-14 h-14" fill="none" viewBox="0 0 24 24" stroke="#F0821E" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20h20" />
        <path d="M5 20V8l5 4V8l5 4V8l4 3v9" />
        <path d="M12 20v-5h3v5" />
      </svg>
    ),
  },
  {
    name: "Healthcare",
    href: "/industries/healthcare",
    icon: (
      <svg className="w-14 h-14" fill="none" viewBox="0 0 24 24" stroke="#F0821E" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 12.5c0 4 3.5 6.5 7.5 8.5 4-2 7.5-4.5 7.5-8.5V7l-7.5-3L4.5 7v5.5z" />
        <path d="M12 9v6" />
        <path d="M9 12h6" />
      </svg>
    ),
  },
];

const caseStudyHighlights = [
  {
    title: "AI-Driven Investment Intelligence",
    industry: "BFSI",
    metric: 85,
    metricSuffix: "%",
    metricLabel: "reduction in data prep time",
    href: "/case-studies/ai-investment-intelligence",
  },
  {
    title: "AI Product Configuration & Pricing",
    industry: "Manufacturing",
    metric: 85,
    metricSuffix: "%",
    metricLabel: "faster quote turnaround",
    href: "/case-studies/ai-product-configuration-pricing",
  },
  {
    title: "Calibration System Automation",
    industry: "Healthcare",
    metric: 75,
    metricSuffix: "%",
    metricLabel: "reduction in calibration time",
    href: "/case-studies/calibration-system",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center bg-[#1A1A1A] overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(59,108,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,108,246,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#F0821E] rounded-full filter blur-3xl opacity-10 pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-[#FBAE40] rounded-full filter blur-3xl opacity-10 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 py-22 lg:py-30">
          <div className="flex items-center justify-between gap-8">

            {/* Text — if removing animation, change max-w-xl back to max-w-3xl */}
            <div className="max-w-xl">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6">
                Enterprise AI.{" "}
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F0821E] to-[#FBAE40]">
                  Accelerated by IP.
                </span>
              </h1>
              <p className="text-lg text-gray-300 mb-10 max-w-2xl leading-relaxed">
                Enterprise AI, data, and product engineering solutions for BFSI, Manufacturing, and Healthcare.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold transition-colors"
                >
                  Talk to Us
                </Link>
                <Link
                  href="/services"
                  className="px-8 py-4 border border-white/20 hover:border-white/40 text-white rounded-lg font-semibold transition-colors"
                >
                  Explore Services
                </Link>
              </div>
            </div>

            {/* Hero animation — to remove: delete this div and change max-w-xl above back to max-w-3xl */}
            <div className="hidden lg:flex items-center justify-center shrink-0 w-[440px] h-[440px]">
              <HeroAnimation />
            </div>

          </div>
        </div>

      </section>

      {/* Services */}
      <section className="bg-[#FFF5EC] py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] mb-4">What We Do</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Turning digital, data, and AI capabilities into measurable enterprise outcomes.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 reveal" style={{ transitionDelay: "150ms" }}>
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-[#F0821E]/30 hover:shadow-lg transition-all duration-200"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: service.accent + "15", color: service.accent }}
                >
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-3 group-hover:text-[#F0821E] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{service.description}</p>
                <span className="text-[#F0821E] text-sm font-medium inline-flex items-center gap-1">
                  Learn more
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* IP Products */}
      <section className="bg-[#1A1A1A] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">AI Accelerators</h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Arvillium builds practical, reusable AI IP to accelerate delivery, reduce risk, and enable
              scalable enterprise AI adoption.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto reveal" style={{ transitionDelay: "150ms" }}>
            {ipProducts.map((product) => (
              <Link
                key={product.name}
                href={product.href}
                className="group bg-white/5 border border-white/10 hover:border-[#F0821E]/50 rounded-2xl p-8 transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-[#F0821E] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-[#FBAE40] text-sm font-medium mt-1">{product.tagline}</p>
                  </div>
                  <span className="bg-[#FBAE40]/10 text-[#FBAE40] text-xs font-medium px-3 py-1 rounded-full border border-[#FBAE40]/20">
                    In Production
                  </span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{product.description}</p>
                <div className="mt-6 flex items-center gap-2 text-[#F0821E] text-sm font-medium">
                  Explore {product.name}
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/ip" className="text-gray-400 hover:text-white text-sm transition-colors inline-flex items-center gap-2">
              View all IP & Consulting Frameworks
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] mb-4">Industries We Serve</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Deep domain expertise across regulated, complex, data-intensive industries.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 reveal" style={{ transitionDelay: "150ms" }}>
            {industries.map((industry) => (
              <Link
                key={industry.name}
                href={industry.href}
                className="group flex flex-col items-center p-8 border border-gray-100 rounded-2xl hover:border-[#F0821E]/40 hover:bg-[#FFF5EC] transition-all duration-200 text-center"
              >
                <div className="mb-4 w-20 h-20 rounded-2xl bg-[#F0821E]/10 flex items-center justify-center">
                  {industry.icon}
                </div>
                <span className="font-semibold text-[#1A1A1A] group-hover:text-[#F0821E] transition-colors">
                  {industry.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="bg-[#FFF5EC] py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="reveal">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] text-center mb-8">Technologies We Work With</h2>
            <TechLogoStrip techs={ALL_TECHS} />
          </div>
        </div>
      </section>

      {/* Case Study Highlights */}
      <section className="bg-[#FFF5EC] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4 reveal">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] mb-3">Proven Results</h2>
              <p className="text-gray-500">Real outcomes delivered for enterprise clients.</p>
            </div>
            <Link href="/case-studies" className="text-[#F0821E] font-medium hover:underline shrink-0">
              All case studies →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8 reveal" style={{ transitionDelay: "150ms" }}>
            {caseStudyHighlights.map((cs) => (
              <Link
                key={cs.title}
                href={cs.href}
                className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-[#F0821E]/30 hover:shadow-md transition-all duration-200"
              >
                <span className="inline-block bg-[#F0821E]/10 text-[#F0821E] text-xs font-semibold px-3 py-1 rounded-full mb-6">
                  {cs.industry}
                </span>
                <h3 className="text-lg font-bold text-[#1A1A1A] mb-6 group-hover:text-[#F0821E] transition-colors">
                  {cs.title}
                </h3>
                <div className="border-t border-gray-100 pt-6">
                  <div className="text-4xl font-bold text-[#F0821E]">
                    <CountUp to={cs.metric} suffix={cs.metricSuffix} />
                  </div>
                  <div className="text-sm text-gray-500 mt-1">{cs.metricLabel}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-gradient-to-r from-[#1A1A1A] to-[#2C2C2C] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left — heading + details */}
            <div className="lg:w-2/5">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Get in Touch</h2>
              <p className="text-gray-400 mb-10">
                Talk to our founders directly. We work with enterprises serious about AI that delivers.
              </p>
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 bg-[#F0821E]/20 rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-[#F0821E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </span>
                  <a href="mailto:info@arvillium.ai" className="text-gray-300 hover:text-white text-sm transition-colors">info@arvillium.ai</a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 bg-[#F0821E]/20 rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-[#F0821E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </span>
                  <a href="tel:+919226673620" className="text-gray-300 hover:text-white text-sm transition-colors">+91-9226673620</a>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 bg-[#F0821E]/20 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-[#F0821E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </span>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    401, Business Square, Mayur Colony,<br />Kothrud, Pune, India 411038<br /><br />
                    2nd Floor, 20th Main Road, KHB Colony,<br />7th Block, Koramangala,<br />Bengaluru, Karnataka 560095
                  </p>
                </div>
              </div>
            </div>

            {/* Right — inline form */}
            <div className="lg:w-3/5 bg-white rounded-2xl p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
