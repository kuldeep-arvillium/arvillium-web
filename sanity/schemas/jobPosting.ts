import { defineType, defineField } from "sanity";

export const jobPostingSchema = defineType({
  name: "jobPosting",
  title: "Job Posting",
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
      name: "department",
      title: "Department",
      type: "string",
      options: {
        list: [
          "Engineering",
          "AI & Data Science",
          "Product & Design",
          "Sales & Marketing",
          "Operations & HR",
          "Other",
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: "e.g. \"Bengaluru, India (Hybrid)\" or \"Remote\"",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "employmentType",
      title: "Employment Type",
      type: "string",
      options: { list: ["Full-time", "Part-time", "Contract", "Internship"] },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "experienceLevel",
      title: "Experience Level",
      type: "string",
      options: { list: ["Entry-level", "Mid-level", "Senior", "Lead / Principal"] },
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: { list: ["Open", "Closed"] },
      initialValue: "Open",
      validation: (r) => r.required(),
    }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 3 }),
    defineField({
      name: "description",
      title: "Role Overview",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "responsibilities",
      title: "Responsibilities",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "requirements",
      title: "Requirements",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: { title: "title", department: "department", status: "status" },
    prepare({ title, department, status }) {
      return {
        title,
        subtitle: [department, status].filter(Boolean).join(" · "),
      };
    },
  },
});
