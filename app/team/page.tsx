import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Our Team" };

const founders = [
  {
    name: "Kuldeep Deshpande",
    role: "CEO",
    photo: "/team/kuldeep-deshpande.jpg",
    initials: "KD",
    color: "#F0821E",
    bio: "Serial Founder, AI and Analytics Leader. Built, scaled, and exited an AI Services company to Private Equity. Global AI and Analytics consulting experience in Banking and Insurance.",
    linkedin: "https://www.linkedin.com/in/kuldeep-deshpande-6a82916/",
  },
  {
    name: "Yogesh Kulkarni",
    role: "CTO",
    photo: "/team/yogesh-kulkarni.jpg",
    initials: "YK",
    color: "#FBAE40",
    bio: "Serial Founder, AI and Big Data Leader. Built, scaled, and exited an AI Services company to Private Equity.",
    linkedin: "https://www.linkedin.com/in/yogesh-kulkarni-9876a1/",
  },
  {
    name: "Amit Bagaitkar",
    role: "Head of Delivery",
    photo: "/team/amit-bagaitkar.jpg",
    initials: "AB",
    color: "#7C3AED",
    bio: "Product & Engineering Leader, Manufacturing and Healthcare SME with deep industry expertise. Expertise in AI implementation on edge devices, Healthcare and IoT analytics.",
    linkedin: "https://www.linkedin.com/in/amit-bagaitkar-product-engineering/",
  },
  {
    name: "Dhananjay Rajopadhye",
    role: "COO",
    photo: "/team/dhananjay-rajopadhye.jpg",
    initials: "DR",
    color: "#EA580C",
    bio: "Product & Engineering Leader. Built and scaled complex technology platforms across Engineering and industrial domains. Strong experience of setting up GCCs",
    linkedin: "https://www.linkedin.com/in/dhananjay-rajopadhye-design-engineering/",
  },
];

const coreStrengths = [
  "Successful Exits (PE & IPO)",
  "AI & GenAI Niche",
  "Geography Focus: US, ME, India",
  "Domain Expertise: BFSI, Pharma, Manufacturing",
  "IPO-Scale Execution",
  "IP Building Experience",
];

export default function TeamPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#F0821E] text-sm font-medium mb-4 uppercase tracking-wider">Leadership</p>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-3">Our Team</h1>
          <div className="w-16 h-0.5 bg-[#F0821E] rounded-full mb-6" />
          <p className="text-gray-300 text-lg max-w-4xl">
            Over 125 years&apos; collective experience of building AI and IP driven companies at scale.
          </p>
        </div>
      </section>

      {/* Founders */}
      <section className="bg-white pt-6 pb-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-6 text-center">Founding Team</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {founders.map((founder) => (
              <div
                key={founder.name}
                className="bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-md transition-shadow w-full sm:w-[calc(50%-1rem)]"
              >
                {/* Avatar */}
                {"photo" in founder && founder.photo ? (
                  <div className="w-48 h-48 rounded-full overflow-hidden mb-5">
                    <Image
                      src={founder.photo}
                      alt={founder.name}
                      width={192}
                      height={192}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div
                    className="w-48 h-48 rounded-full flex items-center justify-center text-white text-3xl font-bold mb-5"
                    style={{ backgroundColor: founder.color }}
                  >
                    {founder.initials}
                  </div>
                )}
                <div className="flex items-start justify-between mb-1">
                  <h3 className="text-lg font-bold text-[#1A1A1A]">{founder.name}</h3>
                  <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0A66C2] transition-colors shrink-0 ml-2 mt-0.5">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                </div>
                <p className="text-[#F0821E] text-sm font-medium mb-4">{founder.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{founder.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Strengths */}
      <section className="bg-[#FFF5EC] py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-10">Core Strengths</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {coreStrengths.map((s) => (
              <span
                key={s}
                className="bg-white border border-[#F0821E]/20 text-[#1A1A1A] px-5 py-2.5 rounded-full text-sm font-medium shadow-sm"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A1A1A] py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Join the team</h2>
          <p className="text-gray-400 mb-8">
            We&apos;re building the next generation of enterprise AI. If you&apos;re exceptional at what you do, we&apos;d love to talk.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/careers"
              className="px-6 py-3 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold transition-colors text-sm"
            >
              View Open Roles
            </Link>
            <a
              href="mailto:careers@arvillium.ai"
              className="px-6 py-3 border border-white/20 hover:border-white/40 text-white rounded-lg font-semibold transition-colors text-sm"
            >
              careers@arvillium.ai
            </a>
            <Link
              href="/contact"
              className="px-6 py-3 border border-white/20 hover:border-white/40 text-white rounded-lg font-semibold transition-colors text-sm"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
