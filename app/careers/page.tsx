import type { Metadata } from "next";
import Link from "next/link";
import { client, JOB_POSTINGS_QUERY } from "@/lib/sanity";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Careers",
};

export type JobPosting = {
  _id: string;
  title: string;
  slug: { current: string };
  department: string;
  location: string;
  employmentType: string;
  experienceLevel?: string;
  summary?: string;
  publishedAt?: string;
};

export default async function CareersPage() {
  let jobs: JobPosting[] = [];

  try {
    const data = await client.fetch<JobPosting[]>(JOB_POSTINGS_QUERY);
    if (data && data.length > 0) jobs = data;
  } catch {
    // Sanity not yet configured — show empty state
  }

  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#1A1A1A] overflow-hidden">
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

        <div className="relative max-w-4xl mx-auto px-6 pt-24 pb-8 text-center">
          <p className="text-[#F0821E] text-base font-medium mb-3 uppercase tracking-wider">
            Careers at Arvillium
          </p>
          <h1 className="whitespace-nowrap text-lg sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-white leading-tight mb-4">
            Build the next generation of enterprise AI
          </h1>
          <p className="text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
            We&apos;re a small, IP-driven team solving hard problems for BFSI, Manufacturing, and Healthcare. If that sounds like your kind of work, we&apos;d love to talk.
          </p>
        </div>
      </section>

      {/* Job listing */}
      <section className="bg-[#FFF5EC] py-4">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl lg:text-3xl font-bold text-[#1A1A1A] mb-3 text-center">
            Open Roles
          </h2>

          {jobs.length === 0 ? (
            <div className="text-center py-24 text-gray-400">
              <p className="mb-4">No open positions right now. Check back soon.</p>
              <a
                href="mailto:careers@arvillium.ai"
                className="text-[#F0821E] font-medium hover:underline"
              >
                Or reach out at careers@arvillium.ai
              </a>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {jobs.map((job) => (
                <Link
                  key={job._id}
                  href={`/careers/${job.slug.current}`}
                  className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-[#F0821E]/30 hover:shadow-lg transition-all duration-200"
                >
                  <p className="text-[#F0821E] text-xs font-semibold uppercase tracking-wider mb-2">
                    {job.department}
                  </p>
                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-3 group-hover:text-[#F0821E] transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4">
                    {[job.location, job.employmentType, job.experienceLevel]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  {job.summary && (
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">
                      {job.summary.length > 150
                        ? job.summary.slice(0, 150) + "…"
                        : job.summary}
                    </p>
                  )}
                  <span className="inline-flex items-center gap-1.5 text-[#F0821E] font-medium text-sm group-hover:gap-2.5 transition-all">
                    View role
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
