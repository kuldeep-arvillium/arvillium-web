export type Tech = { name: string; logoUrl: string };
export type TechGroup = { category: string; items: Tech[] };

// No hex = Simple Icons uses the official brand color automatically
const si = (slug: string) => `https://cdn.simpleicons.org/${slug}`;
// Devicon CDN for brands not on Simple Icons
const di = (path: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;

export const TECH_GROUPS: TechGroup[] = [
  {
    category: "LLMs & Models",
    items: [
      { name: "OpenAI",        logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/openai.svg" },
      { name: "Google Gemini", logoUrl: si("googlegemini") },
      { name: "Anthropic",     logoUrl: si("anthropic") },
    ],
  },
  {
    category: "Cloud",
    items: [
      { name: "Amazon Web Services", logoUrl: di("amazonwebservices/amazonwebservices-plain-wordmark.svg") },
      { name: "Microsoft Azure",     logoUrl: di("azure/azure-original.svg") },
      { name: "Google Cloud",        logoUrl: si("googlecloud") },
    ],
  },
  {
    category: "Data Platforms",
    items: [
      { name: "Databricks", logoUrl: si("databricks") },
      { name: "Snowflake",  logoUrl: si("snowflake") },
    ],
  },
  {
    category: "Frameworks & Tools",
    items: [
      { name: "LangChain",  logoUrl: si("langchain") },
      { name: "Ollama",     logoUrl: si("ollama") },
      { name: "PyTorch",    logoUrl: si("pytorch") },
      { name: "TensorFlow", logoUrl: si("tensorflow") },
    ],
  },
  {
    category: "Languages & Platforms",
    items: [
      { name: "Python",  logoUrl: si("python") },
      { name: "Node.js", logoUrl: si("nodedotjs") },
      { name: "React",   logoUrl: si("react") },
    ],
  },
];

export const ALL_TECHS: Tech[] = TECH_GROUPS.flatMap((g) => g.items);
