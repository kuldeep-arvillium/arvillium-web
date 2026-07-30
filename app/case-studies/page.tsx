import type { Metadata } from "next";
import Link from "next/link";
import { client, CASE_STUDIES_QUERY } from "@/lib/sanity";

export const metadata: Metadata = {
  title: "Case Studies",
};

type SanityMetric = {
  value: string;
  label: string;
};

type CaseStudy = {
  _id: string;
  title: string;
  slug: { current: string };
  industry: string;
  publishedAt: string;
  heroImageUrl?: string;
  problemStatement?: Array<{ _type: string; children?: Array<{ text: string }> }>;
  excerpt?: string;
};

type StaticCaseStudy = {
  title: string;
  industry: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
};

const STATIC_CASE_STUDIES: StaticCaseStudy[] = [
  {
    title: "AI-Driven Investment Intelligence for Private Markets",
    industry: "BFSI",
    slug: "ai-investment-intelligence",
    excerpt:
      "Investment analysts lacked a unified data and automated analytics platform that could correlate complex economic, capability, and company data. Each portfolio analysis required manually integrating multiple datasets.",
    publishedAt: "2024-01-15",
  },
  {
    title: "AI-Based Product Configuration & Pricing",
    industry: "Manufacturing",
    slug: "ai-product-configuration-pricing",
    excerpt:
      "Manual product configuration and pricing was error-prone, slow, and couldn't handle the vast catalog (2000+ products). This led to delays in quote generation and lost sales.",
    publishedAt: "2024-02-10",
  },
  {
    title: "Calibration System for Analytical Instruments",
    industry: "Healthcare",
    slug: "calibration-system",
    excerpt:
      "Instrument calibration was a heavily manual process, involving technicians and causing extended downtime, impacting lab throughput. Frequent human errors led to costly recalibrations.",
    publishedAt: "2024-03-05",
  },
  {
    title: "Will Making Platform",
    industry: "Legal",
    slug: "will-making-platform",
    excerpt:
      "Manual WILL creation was time-consuming, involved multiple meetings with lawyers, and often led to poorly documented inheritance plans, increasing disputes.",
    publishedAt: "2024-04-20",
  },
];

const INDUSTRY_COLORS: Record<string, string> = {
  BFSI: "bg-[#F0821E]/10 text-[#F0821E]",
  Manufacturing: "bg-[#FBAE40]/10 text-[#FBAE40]",
  Healthcare: "bg-[#F0821E]/10 text-[#F0821E]",
  Legal: "bg-amber-100 text-amber-700",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getExcerpt(cs: CaseStudy): string {
  if (cs.excerpt) return cs.excerpt.slice(0, 150);
  if (cs.problemStatement && cs.problemStatement.length > 0) {
    const block = cs.problemStatement[0];
    const text = block.children?.map((c) => c.text).join("") ?? "";
    return text.slice(0, 150);
  }
  return "";
}

export default async function CaseStudiesPage() {
  let caseStudies: CaseStudy[] = [];

  try {
    const data = await client.fetch<CaseStudy[]>(CASE_STUDIES_QUERY);
    if (data && data.length > 0) {
      caseStudies = data;
    }
  } catch {
    // Sanity not yet configured — fall through to static data
  }

  const useStatic = caseStudies.length === 0;

  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-6">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Case Studies</h1>
          <p className="text-gray-300 text-lg max-w-4xl">
            Real AI transformations, measurable outcomes.
          </p>
        </div>
      </section>

      {/* Case studies grid */}
      <section className="bg-[#FFF5EC] py-20">
        <div className="max-w-7xl mx-auto px-6">
          {useStatic && (
            <div className="mb-8 p-4 bg-white border border-[#F0821E]/20 rounded-xl text-sm text-gray-500">
              Showing example case studies — live CMS data will appear here once configured.
            </div>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {useStatic
              ? STATIC_CASE_STUDIES.map((cs) => (
                  <div key={cs.slug} className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-[#F0821E]/30 hover:shadow-lg transition-all duration-200 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${INDUSTRY_COLORS[cs.industry] ?? "bg-gray-100 text-gray-600"}`}>
                        {cs.industry}
                      </span>
                      <span className="text-xs text-gray-400">{formatDate(cs.publishedAt)}</span>
                    </div>
                    <h2 className="text-xl font-bold text-[#1A1A1A] mb-3 leading-snug">{cs.title}</h2>
                    <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-6">
                      {cs.excerpt.length === 150 ? cs.excerpt + "…" : cs.excerpt}
                    </p>
                    <Link href={`/case-studies/${cs.slug}`} className="inline-flex items-center gap-1.5 text-[#F0821E] font-medium text-sm hover:gap-2.5 transition-all">
                      Read case study
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                ))
              : caseStudies.map((cs) => (
                  <div key={cs._id} className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-[#F0821E]/30 hover:shadow-lg transition-all duration-200 flex gap-3">
                    {/* Left — text */}
                    <div className="flex flex-col flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-4">
                        <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${INDUSTRY_COLORS[cs.industry] ?? "bg-gray-100 text-gray-600"}`}>
                          {cs.industry}
                        </span>
                        <span className="text-xs text-gray-400 ml-2 shrink-0">{formatDate(cs.publishedAt)}</span>
                      </div>
                      <h2 className="text-xl font-bold text-[#1A1A1A] mb-3 leading-snug">{cs.title}</h2>
                      <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-6">
                        {getExcerpt(cs)}{getExcerpt(cs).length >= 150 ? "…" : ""}
                      </p>
                      <Link href={`/case-studies/${cs.slug.current}`} className="inline-flex items-center gap-1.5 text-[#F0821E] font-medium text-sm hover:gap-2.5 transition-all">
                        Read case study
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                    {/* Right — image */}
                    {cs.heroImageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={cs.heroImageUrl} alt={cs.title} className="w-52 h-full object-contain rounded-xl shrink-0 self-center" />
                    )}
                  </div>
                ))}
          </div>
        </div>
      </section>
    </>
  );
}
