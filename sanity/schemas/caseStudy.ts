import { defineType, defineField } from "sanity";

export const caseStudySchema = defineType({
  name: "caseStudy",
  title: "Case Study",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "industry",
      title: "Industry",
      type: "string",
      options: {
        list: ["BFSI", "Manufacturing", "Healthcare", "Engineering", "Legal", "Other"],
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: "clientDescription", title: "About the Client", type: "text", rows: 3 }),
    defineField({ name: "heroImage", title: "Hero Image", type: "image", options: { hotspot: true } }),
    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "problemStatement",
      title: "Problem Statement",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "transformation",
      title: "Our Transformation",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "successMetrics",
      title: "Success Metrics",
      type: "array",
      of: [
        {
          type: "object",
          name: "metric",
          title: "Metric",
          fields: [
            defineField({ name: "value", title: "Value (e.g. 85%)", type: "string" }),
            defineField({ name: "label", title: "Label", type: "string" }),
          ],
        },
      ],
    }),
    defineField({ name: "techStack", title: "Tech Stack Tags", type: "array", of: [{ type: "string" }] }),
  ],
  preview: { select: { title: "title", subtitle: "industry" } },
});
