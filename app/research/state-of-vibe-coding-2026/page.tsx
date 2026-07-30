import type { Metadata } from "next";
import Accordion from "@/components/Accordion";

const SURVEY_EMBED_URL = "https://tally.so/embed/PdeppQ";

const HIGHLIGHTS = [
  { emoji: "⏱️", label: "3–4 Minutes", desc: "Short enough to finish over coffee." },
  { emoji: "🔒", label: "Anonymous", desc: "No identifying information required." },
  { emoji: "🌍", label: "Global", desc: "Open to practitioners worldwide." },
  { emoji: "📄", label: "Public Report", desc: "Findings shared openly with the community." },
  {
    emoji: "👥",
    label: "Everyone in AI-Assisted Dev",
    desc: "Developers, architects, engineering managers, CTOs, founders, and students using AI.",
  },
];

const PRIVACY_POINTS = [
  "Responses are anonymous.",
  "Individual responses will never be published.",
  "Only aggregated insights will be shared.",
  "Providing an email address is optional.",
  "Email addresses are used only to notify respondents when the report is published.",
];

const FAQ_ITEMS = [
  {
    question: "How long does it take?",
    answer: "Approximately 3–4 minutes.",
  },
  {
    question: "Who can participate?",
    answer: "Anyone involved in software development using AI.",
  },
  {
    question: "Will the report be public?",
    answer: "Yes. A public report will be published after the survey closes.",
  },
  {
    question: "Do I need to provide my email?",
    answer: "No. Email is completely optional.",
  },
];

const ABOUT_AREAS = [
  "Artificial Intelligence",
  "Software Engineering",
  "Enterprise Technology",
  "Banking & Financial Services",
  "Data & Analytics",
];

export const metadata: Metadata = {
  title: { absolute: "State of Vibe Coding 2026 | Arvillium Research" },
  description:
    "Participate in the global survey on AI-assisted software development and help shape the State of Vibe Coding 2026 report.",
  alternates: {
    canonical: "/research/state-of-vibe-coding-2026",
  },
  openGraph: {
    title: "State of Vibe Coding 2026 | Arvillium Research",
    description:
      "Participate in the global survey on AI-assisted software development and help shape the State of Vibe Coding 2026 report.",
    url: "/research/state-of-vibe-coding-2026",
    type: "website",
    siteName: "Arvillium",
  },
  twitter: {
    card: "summary",
    title: "State of Vibe Coding 2026 | Arvillium Research",
    description:
      "Participate in the global survey on AI-assisted software development and help shape the State of Vibe Coding 2026 report.",
  },
};

export default function StateOfVibeCoding2026Page() {
  return (
    <>
      {/* Hero */}
      <section id="hero" className="relative bg-[#1A1A1A] overflow-hidden">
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

        <div className="relative max-w-3xl mx-auto px-6 pt-28 pb-16 text-center">
          <p className="text-[#F0821E] text-sm font-medium mb-4 uppercase tracking-wider">
            Arvillium Research
          </p>
          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6">
            State of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F0821E] to-[#FBAE40]">
              Vibe Coding
            </span>{" "}
            2026
          </h1>
          <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            A global survey measuring AI adoption, trust, productivity and engineering practices in the era of vibe coding.
          </p>
          <a
            href="#survey"
            className="inline-block px-8 py-4 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold transition-colors"
          >
            Take the Survey
          </a>
        </div>
      </section>

      {/* Why this survey? */}
      <section className="bg-white py-10">
        <div className="max-w-6xl mx-auto px-6 reveal">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] mb-6 text-center">
            Why this survey?
          </h2>
          <p className="text-gray-500 leading-relaxed mb-4">
            AI coding assistants are changing software development at a pace few teams have had time to measure.
            Every week brings a new tool, a new workflow, a new claim about productivity gains — yet most of what
            we know today is anecdotal: a thread here, a conference talk there, rarely grounded in data drawn from
            a broad cross-section of practitioners.
          </p>
          <p className="text-gray-500 leading-relaxed">
            The State of Vibe Coding 2026 survey aims to change that by building a community-driven benchmark
            covering AI adoption, trust in AI-generated code, productivity, engineering practices, governance, and
            the future of software engineering — grounded in real responses from developers, architects, and
            engineering leaders around the world.
          </p>
        </div>
      </section>

      {/* Survey Highlights */}
      <section className="bg-[#FFF5EC] py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-6 reveal">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] mb-4">Survey Highlights</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 reveal">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-2xl p-4 border border-gray-100 hover:border-[#F0821E]/30 hover:shadow-lg transition-all duration-200 text-center"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-2 mx-auto bg-[#F0821E]/10 text-xl">
                  <span aria-hidden="true">{item.emoji}</span>
                </div>
                <h3 className="text-base font-bold text-[#1A1A1A] mb-1">{item.label}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Survey embed */}
      <section id="survey" className="bg-white pt-10 pb-4">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-4 reveal max-w-xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] mb-4">Take the Survey</h2>
            <p className="text-gray-500">
              3–4 minutes. Anonymous. Your input directly shapes the report.
            </p>
          </div>
          <div className="reveal bg-white rounded-2xl p-4 sm:p-6 border border-gray-100 shadow-lg">
            <iframe
              src={SURVEY_EMBED_URL}
              title="State of Vibe Coding 2026 Survey"
              className="w-full rounded-xl border-0"
              style={{ height: "1200px" }}
              loading="lazy"
            />
          </div>
          <p className="text-center mt-2">
            <a
              href={SURVEY_EMBED_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F0821E] text-sm font-medium hover:underline"
            >
              Open survey in new tab ↗
            </a>
          </p>
        </div>
      </section>

      {/* Privacy */}
      <section className="bg-[#FFF5EC] pt-6 pb-10">
        <div className="max-w-3xl mx-auto px-6 reveal">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-6 text-center">Privacy</h2>
          <ul className="space-y-4">
            {PRIVACY_POINTS.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-[#F0821E]/20 border border-[#F0821E]/40 flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 text-[#F0821E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <p className="text-gray-600 text-sm">{point}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-14">
        <div className="max-w-3xl mx-auto px-6 reveal">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <Accordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* About Arvillium Research */}
      <section className="bg-[#1A1A1A] py-14">
        <div className="max-w-3xl mx-auto px-6 text-center reveal">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">About Arvillium Research</h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            Arvillium Research publishes community-driven research and industry insights at the intersection of
            artificial intelligence and enterprise technology — helping practitioners and leaders make sense of a
            fast-moving landscape with data, not speculation.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {ABOUT_AREAS.map((area) => (
              <span
                key={area}
                className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-gray-300"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative bg-[#1A1A1A] py-16 text-center overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-[#F0821E] rounded-full filter blur-3xl opacity-10 pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-56 h-56 bg-[#FBAE40] rounded-full filter blur-3xl opacity-10 pointer-events-none" />
        <div className="relative max-w-2xl mx-auto px-6 reveal">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Help shape one of the first community-driven reports on vibe coding.
          </h2>
          <a
            href="#survey"
            className="inline-block px-8 py-4 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold transition-colors"
          >
            Take the Survey
          </a>
        </div>
      </section>
    </>
  );
}
