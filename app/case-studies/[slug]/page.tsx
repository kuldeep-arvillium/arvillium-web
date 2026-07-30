import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { client, CASE_STUDY_QUERY } from "@/lib/sanity";

// ---------------------------------------------------------------------------
// Static fallback data (used when Sanity returns null)
// ---------------------------------------------------------------------------

type Metric = { value: string; label: string };

type StaticCaseStudy = {
  title: string;
  industry: string;
  client: string;
  problem: string;
  transformation: string;
  metrics: Metric[];
  tech: string[];
};

const STATIC_CASE_STUDIES: Record<string, StaticCaseStudy> = {
  "ai-investment-intelligence": {
    title: "AI-Driven Investment Intelligence for Private Markets",
    industry: "BFSI",
    client:
      "A leading investment advisory firm specializing in portfolio construction and financial risk assessment. Manages multiple funds, focusing on decisions to identify capability holes and optimize investment returns.",
    problem:
      "Investment analysts lacked a unified data and automated analytics platform that could correlate complex economic, capability, and company data. Each portfolio analysis required manually integrating multiple datasets. Time-consuming manual insights led to inconsistent portfolio recommendations. Absence of predictive ‘money-ball’ metrics limited visibility into hidden opportunities and emerging risks.",
    transformation:
      "Developed a scalable AI-driven analytics platform that automates portfolio intelligence, risk forecasting, and investment optimization. Autonomous ingestion agents extended scope of ‘dark’ data discovery and capability dependency inference. 300+ composite metrics across domains like Economic Criticality, Market Fit, Quality of Asset, and Forecasted Value.",
    metrics: [
      { value: "85%", label: "Reduction in data preparation & normalization time" },
      { value: "3×", label: "Expanded portfolio coverage through AI automation" },
    ],
    tech: ["Gemini LLM", "GCP", "Python", "Agentic AI"],
  },
  "ai-product-configuration-pricing": {
    title: "AI-Based Product Configuration & Pricing",
    industry: "Manufacturing",
    client:
      "A leading manufacturer and supplier of industrial valves offering gate valves, globe valves, swing check valves, supplying clients in the US, Middle East, and Europe.",
    problem:
      "Manual product configuration and pricing was error-prone, slow, and couldn’t handle the vast catalog (2000+ products). This led to delays in quote generation and lost sales. Sales engineers manually searched specs in ERP data. Configurations built on spreadsheets. Pricing errors caused rework and customer dissatisfaction.",
    transformation:
      "Developed an AI-driven system for automated product selection, pricing, and configuration. Leveraged engineering data directly from ERP. Users upload requirements — system configures and prices instantly.",
    metrics: [
      { value: "85%", label: "Reduction in quote turnaround time (from 2 days to minutes)" },
      { value: "30%", label: "Increase in sales closure rates" },
      { value: "90%", label: "Reduction in pricing errors" },
    ],
    tech: ["Azure", "ReactJS", "NodeJS", "Python", "ERP Integration"],
  },
  "calibration-system": {
    title: "Calibration System for Analytical Instruments",
    industry: "Healthcare",
    client:
      "An American company that develops, manufactures, and markets products relevant to biomedical testing. 12,000+ employees, $5.8B in annual sales.",
    problem:
      "Instrument calibration was a heavily manual process, involving technicians and causing extended downtime, impacting lab throughput. Frequent human errors led to costly recalibrations.",
    transformation:
      "Engineered a mechanical water-loop with electronic control for auto-calibration. Built supervisory control software on Microsoft .NET. Removed human intervention, improved precision.",
    metrics: [
      { value: "75%", label: "Reduction in calibration cycle time" },
      { value: "95%", label: "Fewer errors (improved accuracy & compliance)" },
      { value: "40%", label: "Increase in equipment availability" },
    ],
    tech: ["Microsoft .NET", "Electronic Control Systems", "Automation"],
  },
  "will-making-platform": {
    title: "Will Making Platform",
    industry: "Legal",
    client:
      "A leading legal service provider with operations in the US and India, covering corporate law, high-net-worth individuals, and M&A.",
    problem:
      "Manual WILL creation was time-consuming, involved multiple meetings with lawyers, and often led to poorly documented inheritance plans, increasing disputes.",
    transformation:
      "Built a secure, cloud-based platform for WILL & inheritance documentation. Enabled online WILL creation, automated drafting in legal language. Integrated payment gateway and on-call legal guidance. Encrypted data storage ensured high security.",
    metrics: [
      { value: "80%", label: "Reduction in WILL creation time (from 3–4 weeks to <5 days)" },
      { value: "60%", label: "Reduction in legal consultation costs" },
      { value: "100%", label: "Secure, audit-ready data storage" },
    ],
    tech: ["Cloud Platform", "Payment Gateway", "Encryption", "Document Automation"],
  },
};

// ---------------------------------------------------------------------------
// Types for Sanity data
// ---------------------------------------------------------------------------

type PortableTextBlock = {
  _type: string;
  _key?: string;
  style?: string;
  children?: Array<{ _key?: string; text: string; marks?: string[] }>;
};

type SanityCaseStudy = {
  title: string;
  industry: string;
  clientDescription: string;
  heroImageUrl?: string;
  problemStatement: PortableTextBlock[];
  transformation: PortableTextBlock[];
  successMetrics?: Metric[];
  techStack?: string[];
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const INDUSTRY_COLORS: Record<string, string> = {
  BFSI: "bg-[#F0821E]/10 text-[#F0821E] border-[#F0821E]/20",
  Manufacturing: "bg-[#FBAE40]/10 text-[#FBAE40] border-[#FBAE40]/20",
  Healthcare: "bg-[#F0821E]/10 text-[#F0821E] border-[#F0821E]/20",
  Legal: "bg-amber-50 text-amber-700 border-amber-200",
};

function renderPortableText(blocks: PortableTextBlock[]) {
  return blocks.map((block, i) => {
    if (block._type !== "block") return null;
    const text = block.children?.map((c) => c.text).join("") ?? "";
    if (!text) return null;
    return (
      <p key={block._key ?? i} className="text-gray-600 leading-relaxed mb-4 last:mb-0">
        {text}
      </p>
    );
  });
}

// ---------------------------------------------------------------------------
// generateStaticParams — empty (ISR / on-demand)
// ---------------------------------------------------------------------------

export async function generateStaticParams() {
  return [];
}

// ---------------------------------------------------------------------------
// generateMetadata
// ---------------------------------------------------------------------------

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  let title = STATIC_CASE_STUDIES[slug]?.title ?? "Case Study";

  try {
    const data = await client.fetch<SanityCaseStudy | null>(CASE_STUDY_QUERY, { slug });
    if (data?.title) title = data.title;
  } catch {
    // use static fallback title
  }

  return { title };
}

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let sanityCaseStudy: SanityCaseStudy | null = null;

  try {
    sanityCaseStudy = await client.fetch<SanityCaseStudy | null>(CASE_STUDY_QUERY, { slug });
  } catch {
    // fall through to static
  }

  const staticData = STATIC_CASE_STUDIES[slug];

  if (!sanityCaseStudy && !staticData) {
    notFound();
  }

  // Determine final display data
  const title = sanityCaseStudy?.title ?? staticData.title;
  const industry = sanityCaseStudy?.industry ?? staticData.industry;
  const clientDesc = sanityCaseStudy?.clientDescription ?? staticData.client;
  const metrics = sanityCaseStudy?.successMetrics ?? staticData.metrics;
  const techStack = sanityCaseStudy?.techStack ?? staticData.tech;

  const industryClass =
    INDUSTRY_COLORS[industry] ?? "bg-gray-100 text-gray-600 border-gray-200";

  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] py-24">
        <div className="max-w-4xl mx-auto px-6">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-8 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Case Studies
          </Link>
          <span
            className={`inline-block text-xs font-semibold px-3 py-1 rounded-full border mb-6 ${industryClass}`}
          >
            {industry}
          </span>
          <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white leading-tight">
            {title}
          </h1>
        </div>
      </section>

      {/* Hero image */}
      {sanityCaseStudy?.heroImageUrl && (
        <section className="bg-white py-8">
          <div className="max-w-4xl mx-auto px-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sanityCaseStudy.heroImageUrl}
              alt={title}
              className="w-full rounded-2xl shadow-sm object-cover max-h-96"
            />
          </div>
        </section>
      )}

      {/* Success metrics */}
      {metrics && metrics.length > 0 && (
        <section className="bg-white border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-6 py-12">
            <div
              className={`grid gap-8 ${
                metrics.length === 2
                  ? "grid-cols-2"
                  : metrics.length === 3
                  ? "grid-cols-3"
                  : "grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {metrics.map((m, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl font-bold text-[#F0821E] mb-2">{m.value}</div>
                  <div className="text-sm text-gray-500 leading-snug">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Body */}
      <section className="bg-[#FFF5EC] py-20">
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          {/* About the Client */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100">
            <h2 className="text-xl font-bold text-[#1A1A1A] mb-4">About the Client</h2>
            <p className="text-gray-600 leading-relaxed">{clientDesc}</p>
          </div>

          {/* Problem Statement */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100">
            <h2 className="text-xl font-bold text-[#1A1A1A] mb-4">Problem Statement</h2>
            {sanityCaseStudy?.problemStatement ? (
              <div>{renderPortableText(sanityCaseStudy.problemStatement)}</div>
            ) : (
              <p className="text-gray-600 leading-relaxed">{staticData.problem}</p>
            )}
          </div>

          {/* Our Transformation */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100">
            <h2 className="text-xl font-bold text-[#1A1A1A] mb-4">Our Transformation</h2>
            {sanityCaseStudy?.transformation ? (
              <div>{renderPortableText(sanityCaseStudy.transformation)}</div>
            ) : (
              <p className="text-gray-600 leading-relaxed">{staticData.transformation}</p>
            )}
          </div>

          {/* Tech stack */}
          {techStack && techStack.length > 0 && (
            <div className="bg-white rounded-2xl p-8 border border-gray-100">
              <h2 className="text-xl font-bold text-[#1A1A1A] mb-5">Tech Stack</h2>
              <div className="flex flex-wrap gap-3">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="bg-[#FFF5EC] border border-[#F0821E]/20 text-[#F0821E] text-sm font-medium px-4 py-2 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Back link */}
          <div className="pt-4">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-[#F0821E] font-medium hover:gap-3 transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Case Studies
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
