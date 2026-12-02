import Link from "next/link";
import type { Metadata } from "next";
import TrackedCta from "./TrackedCta";
import ShipyardContactForm from "./ShipyardContactForm";
import { SHOW_PROOF_SPRINT } from "./content";

const TITLE = "Arvillium AI Shipyard | Ship AI products, not AI pilots";
const DESCRIPTION =
  "Forward deployed engineers who sit with your team, backed by Arvillium AI Shipyard pods that build, test and ship the AI. Book a 20-minute call.";

export const metadata: Metadata = {
  metadataBase: new URL("https://arvillium.ai"),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["forward deployed engineers", "FDE", "AI product engineering", "agentic AI", "AI in production", "Arvillium AI Shipyard"],
  alternates: { canonical: "/ai-shipyard" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/ai-shipyard",
    type: "website",
    siteName: "Arvillium",
    // [OG image placeholder] Add a 1200x627 PNG at public/og/ai-shipyard.png for LinkedIn previews.
    images: [{ url: "/og/ai-shipyard.png", width: 1200, height: 627, alt: "Arvillium AI Shipyard" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og/ai-shipyard.png"],
  },
};

const POD_STEPS = [
  {
    title: "Led by your FDE",
    body: "Your forward deployed engineer leads a small senior team of engineers.",
  },
  {
    title: "Inside your tools",
    body: "The pod works in your repositories, your ticketing tools and your stand-ups. Your team always knows what is happening.",
  },
  {
    title: "Agents do the heavy lifting",
    body: "AI agents plan, code, test and review. Engineers guide the work and check every step.",
  },
  {
    title: "A named engineer signs off",
    body: "Every release is approved by a named engineer who is accountable for it.",
  },
];

const FDE_DUTIES = [
  "Maps your workflows, data and rules before any code is written.",
  "Turns business goals into clear work the pod can build.",
  "Shows working software to your users early and often.",
  "Keeps your security, compliance and review teams in the loop.",
  "Stays with your team until the product is live.",
];

const LAB_POINTS = [
  {
    title: "Latest NVIDIA hardware",
    body: "The Lab runs on the latest NVIDIA hardware, so new models and ideas can be tried and tested quickly.",
  },
  {
    title: "Deep tech engineers",
    body: "A dedicated team researches new models, agents and methods as they emerge, and builds working solutions from the best of them.",
  },
  {
    title: "Research that reaches your product",
    body: "What the Lab builds goes straight into the tools our FDEs and delivery teams use on client work.",
  },
];

const ACCELERATORS = [
  {
    name: "ArviFlow",
    body: "Reusable agent frameworks that plan, reason and run multi-step enterprise workflows, with human oversight at every critical step.",
    href: "/ip/arviflow",
  },
  {
    name: "ArviMind",
    body: "A production-grade retrieval engine for enterprise knowledge, built for accuracy, traceability and governance.",
    href: "/ip/arvimind",
  },
];

// Testimonials are hidden for now. speaker/role are kept so quotes can be added back later.
const RESULTS = [
  {
    client: "Thinking Forks",
    place: "Bengaluru",
    summary: "A knowledge platform built on 300+ product launches, built with AI agents.",
    metrics: [{ value: "90%", label: "less time on regulatory checks" }],
    speaker: "Gourinandan Tonpe",
    role: "Co-Founder & Managing Partner, Thinking Forks",
  },
  {
    client: "SunasiAI",
    place: "US",
    summary: "An AI investment intelligence platform.",
    metrics: [
      { value: "85%", label: "less data preparation time" },
      { value: "3x", label: "portfolio coverage" },
    ],
    speaker: "Vince Kasten",
    role: "Founder, SunasiAI",
  },
  {
    client: "SteelStrong Valves",
    place: null,
    summary: "SPro, an AI-based CRM built with AI agents.",
    metrics: [
      { value: "85%", label: "faster quote turnaround, from two days to minutes" },
      { value: "90%", label: "fewer pricing errors" },
      { value: "30%", label: "higher sales closure rate" },
    ],
    speaker: "Kaustubh Sapre",
    role: "Executive Director, Sales, SteelStrong Valves",
  },
];

const INDUSTRIES = [
  { name: "BFSI", body: "Banks, insurers, lenders and investment firms.", href: "/industries/bfsi" },
  { name: "Manufacturing", body: "Plants, engineering firms and industrial suppliers.", href: "/industries/manufacturing" },
  { name: "Healthcare and pharma", body: "Hospitals, life sciences and pharmaceutical companies.", href: "/industries/healthcare" },
];

const h2 = "text-3xl lg:text-4xl font-bold text-[#1A1A1A] leading-tight";

export default function AiShipyardPage() {
  return (
    <>
      {/* 1. Hero */}
      <section aria-labelledby="hero-heading" className="relative bg-[#1A1A1A] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(240,130,30,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(240,130,30,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div aria-hidden="true" className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#F0821E] rounded-full filter blur-3xl opacity-10 pointer-events-none" />
        <div aria-hidden="true" className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-[#FBAE40] rounded-full filter blur-3xl opacity-10 pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 pt-32 pb-20 sm:pb-24 text-center">
          <p className="text-[#FBAE40] text-sm font-semibold mb-4 uppercase tracking-wider">Arvillium AI Shipyard</p>
          <h1 id="hero-heading" className="text-4xl sm:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6">
            Ship AI products,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F0821E] to-[#FBAE40]">not AI pilots.</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Your team focuses on the product. Our AI Shipyard pods build, test and ship the AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <TrackedCta ctaId="hero_book" location="hero">
              Book a 20-minute call
            </TrackedCta>
            <TrackedCta ctaId="hero_how_pod_works" location="hero" href="#how-it-works" variant="secondary">
              See how a pod works
            </TrackedCta>
          </div>
          <p className="mt-8 text-sm sm:text-base text-gray-400">
            Forward deployed engineers onsite with your team. AI Shipyard pods shipping behind them.
          </p>
        </div>
      </section>

      {/* 2. The problem */}
      <section aria-labelledby="problem-heading" className="bg-white py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-6 reveal">
          <h2 id="problem-heading" className={`${h2} mb-6`}>
            AI demos that never reach production
          </h2>
          <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
            <p>Most companies have built an AI demo. Far fewer have put one in front of real customers.</p>
            <p>
              Demos skip the hard parts. Security reviews, testing, compliance and day-two support are where pilots
              stall.
            </p>
            <p>Writing code with AI is now quick. Shipping it safely into a regulated business is the real work.</p>
            <p>
              That work needs engineers who understand your business as well as the technology, and who sit close
              enough to your team to get it right.
            </p>
          </div>
          <p className="mt-10 border-l-4 border-[#F0821E] pl-5 text-2xl sm:text-3xl font-bold text-[#1A1A1A] leading-snug">
            Speed is now easy. Safe speed is rare.
          </p>
        </div>
      </section>

      {/* 2b. Forward deployed engineers */}
      <section id="fde" aria-labelledby="fde-heading" className="bg-[#1A1A1A] py-16 sm:py-20 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="reveal">
            <p className="text-[#FBAE40] text-sm font-semibold uppercase tracking-wider mb-3">Forward deployed engineers</p>
            <h2 id="fde-heading" className="text-3xl lg:text-4xl font-bold text-white leading-tight mb-6">
              An engineer who works where your problem lives
            </h2>
            <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
              <p>Every AI Shipyard pod is led by a forward deployed engineer, or FDE.</p>
              <p>
                Your FDE works onsite with your team. They join your stand-ups, learn your workflows and data, and spend time with the people who
                will use the product.
              </p>
              <p>
                They turn what they learn into clear work for the pod, and bring working software back to your
                team, one release at a time.
              </p>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#FBAE40]/40 bg-[#FBAE40]/10 px-4 py-1.5 text-sm font-semibold text-[#FBAE40]">
              Onsite at your office
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 reveal">
            <h3 className="text-xl font-bold text-white mb-5">What your FDE does</h3>
            <ul className="space-y-4">
              {FDE_DUTIES.map((d) => (
                <li key={d} className="flex gap-3 text-gray-200 leading-relaxed">
                  <svg aria-hidden="true" className="w-5 h-5 mt-1 shrink-0 text-[#FBAE40]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. How a pod works */}
      <section id="how-it-works" aria-labelledby="pods-heading" className="bg-[#FFF5EC] py-16 sm:py-20 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mb-10 reveal">
            <h2 id="pods-heading" className={`${h2} mb-4`}>
              How an AI Shipyard pod works
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Your FDE is the person you see every day. Behind them, an AI Shipyard pod builds, tests and ships.
            </p>
          </div>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {POD_STEPS.map((step, i) => (
              <li key={step.title} className="bg-white rounded-xl p-6 shadow-sm reveal">
                <span
                  aria-hidden="true"
                  className="inline-flex w-10 h-10 items-center justify-center rounded-full bg-[#F0821E] text-white font-bold mb-4"
                >
                  {i + 1}
                </span>
                <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-lg text-[#1A1A1A] font-medium reveal">
            Every pod includes people who know your industry, so the AI fits how your business really works.
          </p>
        </div>
      </section>

      {/* 4. What sits behind the pods */}
      <section aria-labelledby="behind-heading" className="bg-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mb-10 reveal">
            <h2 id="behind-heading" className={`${h2} mb-4`}>
              What sits behind the pods
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Pods do not start from a blank page. They build on Arvillium Lab and our own accelerators.
            </p>
          </div>
          <div className="rounded-2xl bg-[#1A1A1A] p-6 sm:p-10 mb-6 reveal">
            <div className="grid gap-8 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <p className="text-[#FBAE40] text-sm font-semibold uppercase tracking-wider mb-3">AI research and development hub</p>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">Arvillium Lab</h3>
                <p className="text-gray-300 leading-relaxed mb-3">
                  Arvillium Lab is where we research and build what comes next in AI.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  By the time a pod starts work with you, the methods it uses have already been built and tested in
                  the Lab.
                </p>
              </div>
              <ul className="lg:col-span-3 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {LAB_POINTS.map((pt) => (
                  <li key={pt.title} className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <h4 className="font-bold text-white mb-1">{pt.title}</h4>
                    <p className="text-gray-300 text-sm leading-relaxed">{pt.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {ACCELERATORS.map((a) => (
              <div key={a.name} className="rounded-xl border border-gray-200 p-6 flex flex-col reveal">
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">{a.name}</h3>
                <p className="text-gray-600 leading-relaxed flex-1">{a.body}</p>
                {a.href && (
                  <Link
                    href={a.href}
                    className="mt-4 text-[#C2600A] font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0821E] rounded"
                  >
                    Learn about {a.name} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Results */}
      <section aria-labelledby="results-heading" className="bg-[#FFF5EC] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 id="results-heading" className={`${h2} mb-10 reveal`}>
            Results from AI products we have shipped
          </h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {RESULTS.map((r) => (
              <article key={r.client} className="bg-white rounded-xl p-6 shadow-sm flex flex-col reveal">
                <h3 className="text-xl font-bold text-[#1A1A1A]">{r.client}</h3>
                {r.place && <p className="text-sm text-gray-500 mb-3">{r.place}</p>}
                <p className="text-gray-600 leading-relaxed mb-5 mt-2">{r.summary}</p>
                <dl className="space-y-3 mb-6">
                  {r.metrics.map((m) => (
                    <div key={m.label} className="flex items-baseline gap-3">
                      <dt className="text-3xl font-bold text-[#C2600A] shrink-0 w-16">{m.value}</dt>
                      <dd className="text-gray-700">{m.label}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Industries */}
      <section aria-labelledby="industries-heading" className="bg-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 id="industries-heading" className={`${h2} mb-10 reveal`}>
            Industries we serve
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => (
              <li key={ind.name} className="rounded-xl border border-gray-200 p-6 reveal">
                <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">
                  {ind.href ? (
                    <Link
                      href={ind.href}
                      className="hover:text-[#C2600A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0821E] rounded"
                    >
                      {ind.name}
                    </Link>
                  ) : (
                    ind.name
                  )}
                </h3>
                <p className="text-gray-600 leading-relaxed">{ind.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Proof Sprint (hidden until campaign Week 4, see content.ts) */}
      {SHOW_PROOF_SPRINT && (
        <section aria-labelledby="sprint-heading" className="bg-[#FFF5EC] py-16 sm:py-20">
          <div className="max-w-3xl mx-auto px-6 text-center reveal">
            <p className="text-[#C2600A] text-sm font-semibold uppercase tracking-wider mb-3">Proof Sprint</p>
            <h2 id="sprint-heading" className={`${h2} mb-4`}>
              [Proof Sprint headline]
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">[Proof Sprint description]</p>
            <ul className="text-left inline-block space-y-2 text-gray-700 mb-8">
              <li>[Duration]</li>
              <li>[What you get]</li>
              <li>[Price or terms]</li>
            </ul>
            <div>
              <TrackedCta ctaId="sprint_book" location="proof_sprint">
                [Proof Sprint call to action]
              </TrackedCta>
            </div>
          </div>
        </section>
      )}

      {/* 8. Final CTA */}
      <section id="book" aria-labelledby="book-heading" className="bg-[#1A1A1A] py-16 sm:py-20 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="reveal">
            <h2 id="book-heading" className="text-3xl lg:text-4xl font-bold text-white leading-tight mb-4">
              Book a 20-minute call
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Tell us what you want to ship. We will tell you honestly how a forward deployed engineer and an
              AI Shipyard pod could help, and how quickly.
            </p>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#FBAE40] mb-4">What happens next</h3>
            <ol className="space-y-4">
              {[
                "Send us your details using the form.",
                "We reply within one business day to agree a time.",
                "You spend 20 minutes with our team talking through what you want to ship.",
              ].map((step, i) => (
                <li key={step} className="flex gap-4 text-gray-200 leading-relaxed">
                  <span
                    aria-hidden="true"
                    className="inline-flex w-8 h-8 shrink-0 items-center justify-center rounded-full bg-[#F0821E] text-white text-sm font-bold"
                  >
                    {i + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="bg-white rounded-2xl p-6 sm:p-8 reveal">
            <h3 className="text-xl font-bold text-[#1A1A1A] mb-1">Request your call</h3>
            <p className="text-gray-600 mb-5">It takes less than a minute.</p>
            <ShipyardContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
