import { createClient } from "@sanity/client";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

let _keyCounter = 0;
function key() {
  return `k${++_keyCounter}`;
}

function block(text) {
  return {
    _type: "block",
    _key: key(),
    style: "normal",
    markDefs: [],
    children: [{ _type: "span", _key: key(), text, marks: [] }],
  };
}

function metric(value, label) {
  return { _type: "metric", _key: key(), value, label };
}

// ---------------------------------------------------------------------------
// Sanity client (write mode)
// ---------------------------------------------------------------------------

const token = process.env.SANITY_API_TOKEN;
if (!token) {
  console.error(
    "\nMissing SANITY_API_TOKEN.\n" +
    "Add it to .env.local and run:\n" +
    "  node --env-file=.env.local scripts/seed-case-studies.mjs\n"
  );
  process.exit(1);
}

const client = createClient({
  projectId: "u86ooix9",
  dataset: "production",
  apiVersion: "2024-01-01",
  token,
  useCdn: false,
});

// ---------------------------------------------------------------------------
// Case study data
// ---------------------------------------------------------------------------

const caseStudies = [
  {
    _id: "drafts.case-study-ai-investment-intelligence",
    _type: "caseStudy",
    title: "AI-Driven Investment Intelligence for Private Markets",
    slug: { _type: "slug", current: "ai-investment-intelligence" },
    industry: "BFSI",
    clientDescription:
      "A leading investment advisory firm specializing in portfolio construction and financial risk assessment. Manages multiple funds, focusing on decisions to identify capability holes and optimize investment returns.",
    publishedAt: "2024-01-15T00:00:00.000Z",
    problemStatement: [
      block(
        "Investment analysts lacked a unified data and automated analytics platform that could correlate complex economic, capability, and company data. Each portfolio analysis required manually integrating multiple datasets."
      ),
      block(
        "Time-consuming manual insights led to inconsistent portfolio recommendations. Absence of predictive 'money-ball' metrics limited visibility into hidden opportunities and emerging risks."
      ),
    ],
    transformation: [
      block(
        "Developed a scalable AI-driven analytics platform that automates portfolio intelligence, risk forecasting, and investment optimization."
      ),
      block(
        "Autonomous ingestion agents extended scope of 'dark' data discovery and capability dependency inference. 300+ composite metrics across domains like Economic Criticality, Market Fit, Quality of Asset, and Forecasted Value."
      ),
    ],
    successMetrics: [
      metric("85%", "Reduction in data preparation & normalisation time"),
      metric("3×", "Expanded portfolio coverage through AI automation"),
    ],
    techStack: ["Gemini LLM", "GCP", "Python", "Agentic AI"],
  },
  {
    _id: "drafts.case-study-ai-product-configuration-pricing",
    _type: "caseStudy",
    title: "AI-Based Product Configuration & Pricing",
    slug: { _type: "slug", current: "ai-product-configuration-pricing" },
    industry: "Manufacturing",
    clientDescription:
      "A leading manufacturer and supplier of industrial valves offering gate valves, globe valves, swing check valves, supplying clients in the US, Middle East, and Europe.",
    publishedAt: "2024-02-10T00:00:00.000Z",
    problemStatement: [
      block(
        "Manual product configuration and pricing was error-prone, slow, and couldn't handle the vast catalog (2000+ products). This led to delays in quote generation and lost sales."
      ),
      block(
        "Sales engineers manually searched specs in ERP data. Configurations built on spreadsheets. Pricing errors caused rework and customer dissatisfaction."
      ),
    ],
    transformation: [
      block(
        "Developed an AI-driven system for automated product selection, pricing, and configuration. Leveraged engineering data directly from ERP."
      ),
      block(
        "Users upload requirements — the system configures and prices instantly, eliminating manual effort and reducing errors to near zero."
      ),
    ],
    successMetrics: [
      metric("85%", "Reduction in quote turnaround time (from 2 days to minutes)"),
      metric("30%", "Increase in sales closure rates"),
      metric("90%", "Reduction in pricing errors"),
    ],
    techStack: ["Azure", "ReactJS", "NodeJS", "Python", "ERP Integration"],
  },
  {
    _id: "drafts.case-study-calibration-system",
    _type: "caseStudy",
    title: "Calibration System for Analytical Instruments",
    slug: { _type: "slug", current: "calibration-system" },
    industry: "Healthcare",
    clientDescription:
      "An American company that develops, manufactures, and markets products relevant to biomedical testing. 12,000+ employees, $5.8B in annual sales.",
    publishedAt: "2024-03-05T00:00:00.000Z",
    problemStatement: [
      block(
        "Instrument calibration was a heavily manual process, involving technicians and causing extended downtime, impacting lab throughput."
      ),
      block(
        "Frequent human errors led to costly recalibrations and compliance risks."
      ),
    ],
    transformation: [
      block(
        "Engineered a mechanical water-loop with electronic control for auto-calibration. Built supervisory control software on Microsoft .NET."
      ),
      block(
        "Removed human intervention entirely from the calibration cycle, improving precision and ensuring regulatory compliance."
      ),
    ],
    successMetrics: [
      metric("75%", "Reduction in calibration cycle time"),
      metric("95%", "Fewer errors (improved accuracy & compliance)"),
      metric("40%", "Increase in equipment availability"),
    ],
    techStack: ["Microsoft .NET", "Electronic Control Systems", "Automation"],
  },
  {
    _id: "drafts.case-study-will-making-platform",
    _type: "caseStudy",
    title: "Will Making Platform",
    slug: { _type: "slug", current: "will-making-platform" },
    industry: "Legal",
    clientDescription:
      "A leading legal service provider with operations in the US and India, covering corporate law, high-net-worth individuals, and M&A.",
    publishedAt: "2024-04-20T00:00:00.000Z",
    problemStatement: [
      block(
        "Manual WILL creation was time-consuming, involved multiple meetings with lawyers, and often led to poorly documented inheritance plans, increasing disputes."
      ),
    ],
    transformation: [
      block(
        "Built a secure, cloud-based platform for WILL & inheritance documentation. Enabled online WILL creation with automated drafting in legal language."
      ),
      block(
        "Integrated payment gateway and on-call legal guidance. Encrypted data storage ensured high security and audit readiness."
      ),
    ],
    successMetrics: [
      metric("80%", "Reduction in WILL creation time (from 3–4 weeks to <5 days)"),
      metric("60%", "Reduction in legal consultation costs"),
      metric("100%", "Secure, audit-ready data storage"),
    ],
    techStack: ["Cloud Platform", "Payment Gateway", "Encryption", "Document Automation"],
  },
];

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------

console.log("Seeding case studies into Sanity...\n");

for (const cs of caseStudies) {
  try {
    const result = await client.createOrReplace(cs);
    console.log(`✓ Created: ${result.title}`);
  } catch (err) {
    console.error(`✗ Failed: ${cs.title}`);
    console.error("  ", err.message);
  }
}

console.log("\nDone. Open /studio to review and publish each case study.");
