import type { Metadata } from "next";
import Link from "next/link";
import { client, BLOG_POSTS_QUERY } from "@/lib/sanity";
import BlogSubscribe from "./BlogSubscribe";

export const revalidate = 60; // re-fetch from Sanity every 60 seconds

export const metadata: Metadata = {
  title: "Insights",
};

type BlogPost = {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  author?: string;
  tags?: string[];
  excerpt?: string;
  coverImageUrl?: string;
};

const PLACEHOLDER_POSTS = [
  {
    id: "1",
    title: "Building Production-Grade RAG Systems for Enterprise",
    tags: ["GenAI", "RAG", "Enterprise AI"],
    author: "Arvillium Team",
    excerpt:
      "A deep dive into the architecture decisions, tradeoffs, and lessons learned building RAG systems that actually work in regulated enterprise environments.",
  },
  {
    id: "2",
    title: "Agentic AI in Manufacturing: Beyond the Hype",
    tags: ["Agentic AI", "Manufacturing"],
    author: "Arvillium Team",
    excerpt:
      "How multi-agent systems are transforming supply chain, configuration, and predictive maintenance — and what enterprises need to get right before deploying.",
  },
  {
    id: "3",
    title: "Data Engineering Foundations for AI-Ready Enterprises",
    tags: ["Data Engineering", "Cloud", "BFSI"],
    author: "Arvillium Team",
    excerpt:
      "The data infrastructure decisions that separate enterprises who successfully scale AI from those who struggle with fragmented, unreliable pipelines.",
  },
];

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPage() {
  let posts: BlogPost[] = [];

  try {
    const data = await client.fetch<BlogPost[]>(BLOG_POSTS_QUERY);
    if (data && data.length > 0) {
      posts = data;
    }
  } catch {
    // Sanity not yet configured — fall through to placeholder
  }

  const useStatic = posts.length === 0;

  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-24 pb-4">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-3">Insights</h1>
          <div className="w-16 h-0.5 bg-[#F0821E] rounded-full mb-4" />
          <p className="text-gray-300 text-lg max-w-4xl">
            Perspectives on enterprise AI, data engineering, and industry transformation.
          </p>
        </div>
      </section>

      {/* Blog grid */}
      <section className="bg-[#FFF5EC] py-6">
        <div className="max-w-7xl mx-auto px-6">
          {/* Coming soon notice + subscribe */}
          {useStatic && (
            <div className="mb-10 p-5 bg-white border border-[#F0821E]/20 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[#1A1A1A] font-semibold">Our blog is launching soon.</p>
                <p className="text-gray-500 text-sm mt-0.5">
                  Subscribe below to stay updated when new articles are published.
                </p>
              </div>
              <BlogSubscribe />
            </div>
          )}

          {useStatic ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {PLACEHOLDER_POSTS.map((post) => (
                <div
                  key={post.id}
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col opacity-80"
                >
                  {/* Cover image placeholder */}
                  <div className="w-full h-32 bg-gradient-to-br from-[#FFF5EC] to-gray-100 flex items-center justify-center">
                    <svg
                      className="w-10 h-10 text-gray-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium bg-[#F0821E]/10 text-[#F0821E] px-2.5 py-0.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h2 className="text-lg font-bold text-[#1A1A1A] mb-2 leading-snug">
                      {post.title}
                    </h2>

                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-4">
                      <span>{post.author}</span>
                      <span>·</span>
                      <span>Coming soon</span>
                    </div>

                    <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-5">
                      {post.excerpt}
                    </p>

                    <span className="inline-flex items-center gap-1.5 text-gray-300 text-sm font-medium cursor-not-allowed select-none">
                      Coming soon
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
              {posts.map((post) => (
                <Link
                  key={post._id}
                  href={`/blog/${post.slug.current}`}
                  className="group bg-white rounded-2xl border border-gray-100 overflow-hidden flex gap-3 p-8 hover:border-[#F0821E]/30 hover:shadow-lg transition-all duration-200"
                >
                  {/* Left — text */}
                  <div className="flex flex-col flex-1 min-w-0">
                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-3">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-medium bg-[#F0821E]/10 text-[#F0821E] px-2.5 py-0.5 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <h2 className="text-lg font-bold text-[#1A1A1A] mb-2 leading-snug group-hover:text-[#F0821E] transition-colors">
                      {post.title}
                    </h2>

                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                      {post.author && <span>{post.author}</span>}
                      {post.author && post.publishedAt && <span>·</span>}
                      {post.publishedAt && <span>{formatDate(post.publishedAt)}</span>}
                    </div>

                    {post.excerpt && (
                      <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">
                        {post.excerpt.length > 120
                          ? post.excerpt.slice(0, 120) + "…"
                          : post.excerpt}
                      </p>
                    )}

                    <span className="inline-flex items-center gap-1.5 text-[#F0821E] font-medium text-sm group-hover:gap-2.5 transition-all mt-auto">
                      Read more
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </span>
                  </div>
                  {/* Right — cover image */}
                  {post.coverImageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.coverImageUrl}
                      alt={post.title}
                      className="w-52 h-36 object-contain rounded-xl shrink-0 self-center"
                    />
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
