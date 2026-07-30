import type { Metadata } from "next";
import { client, RESOURCES_QUERY } from "@/lib/sanity";
import ResourceGrid from "./ResourceGrid";

export const revalidate = 60; // re-fetch from Sanity every 60 seconds

export const metadata: Metadata = {
  title: "Resources",
};

export type Resource = {
  _id: string;
  title: string;
  slug: { current: string };
  summary?: string;
  publishedAt?: string;
  coverImageUrl?: string;
  pdfUrl?: string;
};

export default async function ResourcesPage() {
  let resources: Resource[] = [];

  try {
    const data = await client.fetch<Resource[]>(RESOURCES_QUERY);
    if (data && data.length > 0) resources = data;
  } catch {
    // Sanity not yet configured — show empty state
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-6">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Resources</h1>
          <p className="text-gray-300 text-lg max-w-4xl">
            Whitepapers, guides, and research to help you navigate enterprise AI.
          </p>
        </div>
      </section>

      {/* Resources grid */}
      <section className="bg-[#FFF5EC] py-10">
        <div className="max-w-7xl mx-auto px-6">
          {resources.length === 0 ? (
            <div className="text-center py-24 text-gray-400">
              Resources coming soon. Check back shortly.
            </div>
          ) : (
            <ResourceGrid resources={resources} />
          )}
        </div>
      </section>
    </>
  );
}
