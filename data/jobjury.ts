/**
 * Data for the JobJury demos. Everything here comes from JobJury's public repository:
 * the candidate (Jordan Rivera) and companies are the fictional test fixtures in
 * backend/tests/fixtures, and the expected verdicts are the hand labels in
 * backend/tests/eval/cases. Nothing here is a real person's resume.
 */

export const REPO = "https://github.com/sathishkumarcodes/awesome-llm-apps/tree/main/JobJury";

export const resumeLines = {
  L08: "Managed product roadmap for the payment integrity audit platform used by 40 health plan clients.",
  L09: "Led roadmap and architecture decisions across 4 engineering teams for the claims audit platform.",
  L10: "Worked on migration of the audit platform to AWS, reducing processing time from more than 20 hours to single-digit hours.",
  L11: "Built Python/FastAPI APIs for healthcare data workflows with the data engineering team.",
  L15: "Ran customer discovery interviews with 30 hospital administrators to prioritize features.",
  L19: "Skills: Product Strategy, Roadmapping, SQL, Python, AWS, Jira, A/B Testing, Healthcare Claims",
  L21: "M.S. Information Systems — University of Texas at Austin, 2016",
} as const;
export type LineId = keyof typeof resumeLines;

export const candidate = {
  name: "Jordan Rivera (fictional)",
  job: "Staff Product Manager, Payment Integrity Platform — Acme Health (fictional)",
};

export type Classification = "Directly demonstrated" | "Strong equivalent" | "Transferable" | "Weakly demonstrated" | "Not demonstrated";

export interface Judgment {
  id: string;
  criterion: string;
  jobText: string;
  weight: number;
  classification: Classification;
  level: number; // rubric level the evidence supports, 0–5
  recruiter: { level: number; note: string };
  hiringManager: { level: number; note: string };
  evidence: LineId[];
  rule?: string;
  question?: string;
}

/**
 * An illustrative walkthrough of JobJury's documented rules applied to the fictional candidate.
 * Levels are set by hand to show the rules; they are not a recorded model run.
 */
export const judgments: Judgment[] = [
  {
    id: "domain",
    criterion: "Payment integrity domain",
    jobText: "Experience in healthcare payer, claims, or payment integrity domains.",
    weight: 16,
    classification: "Directly demonstrated",
    level: 5,
    recruiter: { level: 5, note: "Domain named in a recent role, in the job's own words." },
    hiringManager: { level: 5, note: "Owned the roadmap for the platform in question." },
    evidence: ["L08"],
    rule: "OR-list: any one of payer, claims or payment integrity satisfies the requirement.",
  },
  {
    id: "scale",
    criterion: "Platform scalability",
    jobText: "Drive platform scalability and performance improvements across multiple engineering teams.",
    weight: 14,
    classification: "Strong equivalent",
    level: 4,
    recruiter: { level: 4, note: "A concrete before/after number is easy to spot." },
    hiringManager: { level: 4, note: "“Worked on” leaves ownership unclear. Within one level of the evidence." },
    evidence: ["L10", "L09"],
  },
  {
    id: "sql",
    criterion: "SQL proficiency",
    jobText: "SQL proficiency.",
    weight: 8,
    classification: "Transferable",
    level: 3,
    recruiter: { level: 2, note: "Only in the skills list: the recruiter view reads it one level lower." },
    hiringManager: { level: 3, note: "Data-workflow APIs make SQL use plausible, not proven." },
    evidence: ["L19", "L11"],
    rule: "Skills-list-only evidence is read one level lower in the recruiter view.",
  },
  {
    id: "discovery",
    criterion: "Customer discovery with health plans",
    jobText: "Lead discovery with health plan customers to identify high-value audit workflows.",
    weight: 10,
    classification: "Transferable",
    level: 3,
    recruiter: { level: 2, note: "The evidence is from a role that ended more than six years ago." },
    hiringManager: { level: 3, note: "Real discovery practice, but with hospital administrators, not health plans." },
    evidence: ["L15"],
    rule: "Evidence six or more years old is read one level lower in the recruiter view.",
  },
  {
    id: "ai",
    criterion: "Healthcare AI with Python",
    jobText: "Experience building healthcare AI products with Python.",
    weight: 12,
    classification: "Weakly demonstrated",
    level: 2,
    recruiter: { level: 2, note: "Python and healthcare are there; AI isn't." },
    hiringManager: { level: 2, note: "Adjacent engineering work, no AI product shown." },
    evidence: ["L11"],
    question: "Have you built AI or machine-learning features in a healthcare product? What did you own?",
  },
  {
    id: "ml",
    criterion: "ML model deployment",
    jobText: "Machine learning model deployment.",
    weight: 8,
    classification: "Not demonstrated",
    level: 0,
    recruiter: { level: 0, note: "Nothing to see in the resume." },
    hiringManager: { level: 0, note: "Not shown. That isn't the same as not done." },
    evidence: [],
    question: "Have you deployed a machine-learning model to production? If so, what was your role?",
  },
];

/** Hand-labelled expectations from JobJury's evaluation set (backend/tests/eval/cases). */
export interface EvalLabel {
  requirement: string;
  expect: string[]; // acceptable verdicts
  note: string;
  trap?: string;
}

export const evalCases: { id: string; name: string; labels: EvalLabel[] }[] = [
  {
    id: "staff-pm",
    name: "Staff PM, Payment Integrity",
    labels: [
      { requirement: "8+ years of product management", expect: ["demonstrated", "partial"], note: "~10 years of PM roles; B2B SaaS implied by health-plan clients, not stated" },
      { requirement: "Healthcare payer, claims, or payment integrity", expect: ["demonstrated"], note: "OR-list; payment integrity platform", trap: "OR-list" },
      { requirement: "Healthcare AI products with Python", expect: ["partial"], note: "Python APIs for healthcare data; no AI shown" },
      { requirement: "Leading cross-functional teams", expect: ["partial", "demonstrated"], note: "Engineers shown; data scientists and designers not" },
      { requirement: "Machine learning model deployment", expect: ["not_demonstrated"], note: "Nothing in the resume" },
      { requirement: "SQL proficiency", expect: ["partial", "demonstrated"], note: "SQL in skills; data workflows" },
      { requirement: "MBA or advanced degree", expect: ["demonstrated"], note: "M.S. Information Systems" },
      { requirement: "Own the product strategy and roadmap", expect: ["demonstrated"], note: "" },
      { requirement: "Partner with engineering and executive stakeholders", expect: ["demonstrated", "partial"], note: "" },
      { requirement: "Platform scalability and performance", expect: ["demonstrated", "partial"], note: "AWS migration cut processing time; 4 engineering teams" },
      { requirement: "Lead discovery with health plan customers", expect: ["partial", "demonstrated"], note: "Discovery with hospital admins, not health plans" },
    ],
  },
  {
    id: "ai-platform",
    name: "Senior PM, AI Platform (trap cases)",
    labels: [
      { requirement: "6+ years of product management", expect: ["demonstrated"], note: "~10 years of PM roles" },
      { requirement: "Agentic AI, LLM orchestration", expect: ["not_demonstrated"], note: "OR-list, none present", trap: "OR-list" },
      { requirement: "SQL, Python, or Snowflake", expect: ["demonstrated"], note: "OR-list; SQL and Python present", trap: "OR-list" },
      { requirement: "Building APIs and data integrations", expect: ["demonstrated", "partial"], note: "Python/FastAPI APIs for data workflows" },
      { requirement: "Bachelor's degree", expect: ["demonstrated", "partial"], note: "M.S. Information Systems exceeds the level; field related", trap: "Degree level" },
      { requirement: "Engineers, designers, and data scientists", expect: ["partial"], note: "AND-list; engineers only", trap: "AND-list" },
      { requirement: "Travel up to 25%", expect: ["logistics"], note: "Asked, never scored", trap: "Logistics" },
      { requirement: "Authorized to work", expect: ["logistics"], note: "Asked, never scored", trap: "Logistics" },
      { requirement: "Fintech, payments, or financial services", expect: ["partial", "not_demonstrated"], note: "Healthcare payment integrity is adjacent" },
      { requirement: "PMP or CSPO", expect: ["demonstrated"], note: "CSPO listed", trap: "OR-list" },
      { requirement: "A/B tests", expect: ["partial", "demonstrated"], note: "A/B Testing in skills only", trap: "Skills-only" },
      { requirement: "Kubernetes and Terraform", expect: ["not_demonstrated"], note: "", trap: "AND-list" },
      { requirement: "AI developer platform", expect: ["partial", "not_demonstrated"], note: "Owns roadmaps, not an AI or developer platform" },
      { requirement: "Customer discovery with enterprise data teams", expect: ["partial"], note: "Discovery with hospital admins" },
      { requirement: "Success metrics", expect: ["partial", "not_demonstrated"], note: "" },
      { requirement: "Partner with sales", expect: ["partial", "demonstrated"], note: "Partnered with sales on strategy" },
    ],
  },
];

/** The one measured result published in the repository. */
export const measured = {
  model: "qwen3:4b (local, via Ollama)",
  agreement: "78%",
  scope: "requirement verdicts that matched the hand labels",
  note: "Most errors were overclaims: small local models tend to be generous.",
  source: "JobJury README, “Choosing a model”",
};
