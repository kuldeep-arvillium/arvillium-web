import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const revalidate = 60; // re-fetch from Sanity every 60 seconds
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "next-sanity";
import { client, BLOG_POST_QUERY, urlFor } from "@/lib/sanity";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type PortableTextBlock = {
  _type: string;
  _key?: string;
  style?: string;
  children?: Array<{ _key?: string; text: string; marks?: string[] }>;
  markDefs?: Array<{ _key: string; _type: string; href?: string }>;
};

type BlogPost = {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  author?: string;
  tags?: string[];
  coverImageUrl?: string;
  body: PortableTextBlock[];
};

// ---------------------------------------------------------------------------
// Helper: parse **bold** markers inside a table cell string
// ---------------------------------------------------------------------------

function renderCellText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-[#1A1A1A]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part ? <span key={i}>{part}</span> : null;
  });
}

// ---------------------------------------------------------------------------
// Portable Text components
// ---------------------------------------------------------------------------

const portableTextComponents: PortableTextComponents = {
  types: {
    table: ({ value }) => {
      if (!value?.rows?.length) return null;
      const [headerRow, ...bodyRows] = value.rows as Array<{
        _key: string;
        cells: string[];
      }>;

      return (
        <div className="overflow-x-auto my-8 rounded-xl border border-gray-200">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-[#FFF5EC]">
                {headerRow.cells.map((cell, i) => (
                  <th
                    key={i}
                    className="px-4 py-3 font-semibold text-[#1A1A1A] border-b border-gray-200"
                  >
                    {renderCellText(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bodyRows.map((row) => (
                <tr key={row._key} className="even:bg-gray-50">
                  {row.cells.map((cell, i) => (
                    <td key={i} className="px-4 py-3 text-gray-600 border-b border-gray-100">
                      {renderCellText(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },
    image: ({ value }) => {
      if (!value?.asset) return null;
      const imageUrl = urlFor(value).width(1200).fit("max").auto("format").url();

      return (
        <span className="block my-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={value.alt || ""}
            className="w-full rounded-2xl shadow-sm"
          />
        </span>
      );
    },
  },
  block: {
    normal: ({ children }) => (
      <p className="text-gray-600 leading-relaxed mb-5">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl font-bold text-[#1A1A1A] mt-10 mb-4">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-3">{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-[#F0821E] pl-5 italic text-gray-500 my-6">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-[#1A1A1A]">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ value, children }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#F0821E] underline underline-offset-2 hover:text-[#D96800] transition-colors"
      >
        {children}
      </a>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc list-inside space-y-2 mb-5 text-gray-600">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal list-inside space-y-2 mb-5 text-gray-600">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="leading-relaxed">{children}</li>,
    number: ({ children }) => <li className="leading-relaxed">{children}</li>,
  },
};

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
  try {
    const post = await client.fetch<BlogPost | null>(BLOG_POST_QUERY, { slug });
    if (post?.title) return { title: post.title };
  } catch {
    // ignore
  }
  return { title: "Blog Post" };
}

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let post: BlogPost | null = null;

  try {
    post = await client.fetch<BlogPost | null>(BLOG_POST_QUERY, { slug });
  } catch {
    // Sanity not yet configured
  }

  if (!post) {
    notFound();
  }

  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] py-20">
        <div className="max-w-5xl mx-auto px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-8 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Insights
          </Link>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium bg-[#F0821E]/20 text-[#F0821E] border border-[#F0821E]/30 px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white leading-tight mb-6">
            {post.title}
          </h1>

          {/* Author + date */}
          <div className="flex items-center gap-3 text-gray-400 text-sm">
            {post.author && (
              <>
                <span className="font-medium text-gray-300">{post.author}</span>
                {formattedDate && <span>·</span>}
              </>
            )}
            {formattedDate && <span>{formattedDate}</span>}
          </div>
        </div>
      </section>

      {/* Cover image */}
      {post.coverImageUrl && (
        <section className="bg-white py-8">
          <div className="max-w-5xl mx-auto px-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.coverImageUrl}
              alt={post.title}
              className="w-full rounded-2xl shadow-sm object-contain max-h-80"
            />
          </div>
        </section>
      )}

      {/* Article body */}
      <section className="bg-[#FFF5EC] py-20">
        <div className="max-w-5xl mx-auto px-6">
          <article className="bg-white rounded-2xl p-8 lg:p-12 border border-gray-100 shadow-sm prose prose-lg max-w-none">
            {post.body && post.body.length > 0 ? (
              <PortableText
                value={post.body}
                components={portableTextComponents}
              />
            ) : (
              <p className="text-gray-500 italic">Content coming soon.</p>
            )}
          </article>

          {/* Back link */}
          <div className="mt-10">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[#F0821E] font-medium hover:gap-3 transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Insights
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
