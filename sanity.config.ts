import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { table } from "@sanity/table";
import { schemaTypes } from "./sanity/schemas";

export default defineConfig({
  name: "arvillium",
  title: "Arvillium CMS",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "u86ooix9",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  plugins: [
    structureTool(),
    visionTool(),
    table(),
  ],
  schema: { types: schemaTypes },
  basePath: "/studio",
});
