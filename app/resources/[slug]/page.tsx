import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { client, RESOURCE_QUERY } from "@/lib/sanity";
import ResourceDownload from "./ResourceDownload";

export const revalidate = 60;

type Resource = {
  _id: string;
  title: string;
  slug: { current: string };
  summary?: string;
  publishedAt?: string;
  coverImageUrl?: string;
  pdfUrl?: string;
};

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const resource = await client.fetch<Resource>(RESOURCE_QUERY, { slug });
  return { title: resource?.title ?? "Resource" };
}

export default async function ResourcePage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const resource = await client.fetch<Resource>(RESOURCE_QUERY, { slug });

  if (!resource) notFound();

  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 text-[#FBAE40] text-sm font-medium mb-6 hover:opacity-80 transition-opacity"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            All Resources
          </Link>
          <p className="text-[#F0821E] text-sm font-medium mb-3 uppercase tracking-wider">Resource</p>
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-3 max-w-3xl">{resource.title}</h1>
          <div className="w-16 h-0.5 bg-[#F0821E] rounded-full" />
        </div>
      </section>

      {/* Content */}
      <section className="bg-[#FFF5EC] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12">

            {/* Left — cover image + summary */}
            <div className="flex-1">
              {resource.coverImageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={resource.coverImageUrl}
                  alt={resource.title}
                  className="w-full max-w-lg rounded-2xl shadow-md mb-8 object-contain"
                />
              )}
              {resource.summary && (
                <div className="bg-white rounded-2xl p-8 border border-gray-100">
                  <h2 className="text-lg font-bold text-[#1A1A1A] mb-4">About this resource</h2>
                  <p className="text-gray-600 leading-relaxed text-sm">{resource.summary}</p>
                </div>
              )}
            </div>

            {/* Right — download form */}
            <div className="lg:w-[380px] shrink-0">
              <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm sticky top-24">
                <div className="w-12 h-12 rounded-xl bg-[#F0821E]/10 flex items-center justify-center text-[#F0821E] mb-5">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h2 className="text-lg font-bold text-[#1A1A1A] mb-1">Download this resource</h2>
                <p className="text-gray-500 text-sm mb-6">Enter your details to get instant access to the PDF.</p>
                {resource.pdfUrl ? (
                  <ResourceDownload title={resource.title} pdfUrl={resource.pdfUrl} />
                ) : (
                  <p className="text-sm text-gray-400">PDF not available yet.</p>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
