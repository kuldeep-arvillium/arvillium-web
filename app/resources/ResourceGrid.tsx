"use client";
import Link from "next/link";
import type { Resource } from "./page";

export default function ResourceGrid({ resources }: { resources: Resource[] }) {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      {resources.map((r) => (
        <Link
          key={r._id}
          href={`/resources/${r.slug.current}`}
          className="group bg-white rounded-2xl border border-gray-100 overflow-hidden flex gap-3 p-8 hover:border-[#F0821E]/30 hover:shadow-lg transition-all duration-200 text-left w-full"
        >
          {/* Left — text */}
          <div className="flex flex-col flex-1 min-w-0">
            <h2 className="text-lg font-bold text-[#1A1A1A] mb-2 leading-snug group-hover:text-[#F0821E] transition-colors">
              {r.title}
            </h2>
            {r.summary && (
              <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">
                {r.summary.length > 150 ? r.summary.slice(0, 150) + "…" : r.summary}
              </p>
            )}
            <span className="inline-flex items-center gap-1.5 text-[#F0821E] font-medium text-sm group-hover:gap-2.5 transition-all mt-auto">
              Download
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </span>
          </div>

          {/* Right — cover image */}
          {r.coverImageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={r.coverImageUrl}
              alt={r.title}
              className="w-52 object-contain rounded-xl shrink-0 self-center"
            />
          )}
        </Link>
      ))}
    </div>
  );
}
