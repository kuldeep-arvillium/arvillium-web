import { createClient } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "u86ooix9",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});

const builder = createImageUrlBuilder(client);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function urlFor(source: any) {
  return builder.image(source);
}

export const CASE_STUDIES_QUERY = `*[_type == "caseStudy"] | order(publishedAt desc) {
  _id, title, slug, industry, clientDescription, publishedAt,
  "heroImageUrl": heroImage.asset->url,
  "excerpt": pt::text(problemStatement)[0..200]
}`;

export const CASE_STUDY_QUERY = `*[_type == "caseStudy" && slug.current == $slug][0] {
  _id, title, slug, industry, clientDescription, publishedAt,
  "heroImageUrl": heroImage.asset->url,
  problemStatement, transformation, successMetrics, techStack
}`;

export const BLOG_POSTS_QUERY = `*[_type == "blogPost"] | order(publishedAt desc) {
  _id, title, slug, author, publishedAt, tags,
  "coverImageUrl": coverImage.asset->url,
  "excerpt": pt::text(body)[0..200]
}`;

export const RESOURCES_QUERY = `*[_type == "resource"] | order(publishedAt desc) {
  _id, title, slug, summary, publishedAt,
  "coverImageUrl": coverImage.asset->url,
  "pdfUrl": pdfFile.asset->url
}`;

export const BLOG_POST_QUERY = `*[_type == "blogPost" && slug.current == $slug][0] {
  _id, title, slug, author, publishedAt, "coverImageUrl": coverImage.asset->url, tags, body
}`;

export const RESOURCE_QUERY = `*[_type == "resource" && slug.current == $slug][0] {
  _id, title, slug, summary, publishedAt,
  "coverImageUrl": coverImage.asset->url,
  "pdfUrl": pdfFile.asset->url
}`;

export const JOB_POSTINGS_QUERY = `*[_type == "jobPosting" && status == "Open"] | order(publishedAt desc) {
  _id, title, slug, department, location, employmentType, experienceLevel, summary, publishedAt
}`;

export const JOB_POSTING_QUERY = `*[_type == "jobPosting" && slug.current == $slug][0] {
  _id, title, slug, department, location, employmentType, experienceLevel, status, summary,
  description, responsibilities, requirements, publishedAt
}`;
