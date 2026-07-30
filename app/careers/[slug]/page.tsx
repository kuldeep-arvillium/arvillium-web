import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "next-sanity";
import { client, JOB_POSTING_QUERY } from "@/lib/sanity";
import JobApplicationForm from "@/components/JobApplicationForm";

export const revalidate = 60;

type PortableTextBlock = {
  _type: string;
  _key?: string;
  style?: string;
  children?: Array<{ _key?: string; text: string; marks?: string[] }>;
  markDefs?: Array<{ _key: string; _type: string; href?: string }>;
};

type JobPosting = {
  _id: string;
  title: string;
  slug: { current: string };
  department: string;
  location: string;
  employmentType: string;
  experienceLevel?: string;
  status: "Open" | "Closed";
  summary?: string;
  description?: PortableTextBlock[];
  responsibilities?: PortableTextBlock[];
  requirements?: PortableTextBlock[];
  publishedAt?: string;
};

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-gray-600 leading-relaxed mb-4">{children}</p>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-[#1A1A1A]">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc list-inside space-y-2 mb-4 text-gray-600">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal list-inside space-y-2 mb-4 text-gray-600">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="leading-relaxed">{children}</li>,
    number: ({ children }) => <li className="leading-relaxed">{children}</li>,
  },
};

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const job = await client.fetch<JobPosting | null>(JOB_POSTING_QUERY, { slug });
    if (job?.title) return { title: job.title };
  } catch {
    // ignore
  }
  return { title: "Job Not Found" };
}

export default async function JobPostingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let job: JobPosting | null = null;

  try {
    job = await client.fetch<JobPosting | null>(JOB_POSTING_QUERY, { slug });
  } catch {
    // Sanity not yet configured
  }

  if (!job) notFound();

  const meta = [job.location, job.employmentType, job.experienceLevel].filter(Boolean).join(" · ");

  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            href="/careers"
            className="inline-flex items-center gap-1.5 text-[#FBAE40] text-sm font-medium mb-6 hover:opacity-80 transition-opacity"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            All Open Roles
          </Link>
          <p className="text-[#F0821E] text-sm font-medium mb-3 uppercase tracking-wider">
            {job.department}
          </p>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <h1 className="text-3xl lg:text-4xl font-bold text-white max-w-3xl">{job.title}</h1>
            {job.status === "Closed" && (
              <span className="text-xs font-semibold uppercase tracking-wider bg-white/10 text-gray-300 px-3 py-1 rounded-full">
                Closed
              </span>
            )}
          </div>
          <p className="text-gray-400 text-sm">{meta}</p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-[#FFF5EC] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12">

            {/* Left — description */}
            <div className="flex-1 space-y-8">
              {job.summary && (
                <div className="bg-white rounded-2xl p-8 border border-gray-100">
                  <p className="text-gray-600 leading-relaxed">{job.summary}</p>
                </div>
              )}

              {job.description && job.description.length > 0 && (
                <div className="bg-white rounded-2xl p-8 border border-gray-100">
                  <h2 className="text-lg font-bold text-[#1A1A1A] mb-4">About the Role</h2>
                  <PortableText value={job.description} components={portableTextComponents} />
                </div>
              )}

              {job.responsibilities && job.responsibilities.length > 0 && (
                <div className="bg-white rounded-2xl p-8 border border-gray-100">
                  <h2 className="text-lg font-bold text-[#1A1A1A] mb-4">Responsibilities</h2>
                  <PortableText value={job.responsibilities} components={portableTextComponents} />
                </div>
              )}

              {job.requirements && job.requirements.length > 0 && (
                <div className="bg-white rounded-2xl p-8 border border-gray-100">
                  <h2 className="text-lg font-bold text-[#1A1A1A] mb-4">Requirements</h2>
                  <PortableText value={job.requirements} components={portableTextComponents} />
                </div>
              )}
            </div>

            {/* Right — apply */}
            <div className="lg:w-[380px] shrink-0">
              <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm sticky top-24">
                {job.status === "Open" ? (
                  <>
                    <h2 className="text-lg font-bold text-[#1A1A1A] mb-1">Apply for this role</h2>
                    <p className="text-gray-500 text-sm mb-6">
                      Tell us a bit about yourself and attach your resume.
                    </p>
                    <JobApplicationForm jobTitle={job.title} slug={job.slug.current} />
                  </>
                ) : (
                  <>
                    <h2 className="text-lg font-bold text-[#1A1A1A] mb-1">Role closed</h2>
                    <p className="text-gray-500 text-sm mb-6">
                      This role is no longer accepting applications.
                    </p>
                    <Link
                      href="/careers"
                      className="inline-block px-6 py-2.5 bg-[#F0821E] hover:bg-[#D96800] text-white rounded-lg font-semibold text-sm transition-colors"
                    >
                      View open roles
                    </Link>
                  </>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
