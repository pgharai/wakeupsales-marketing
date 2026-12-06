// Plans from SPEC.md section 4. Prices are a hypothesis until the 10 solo-founder interviews are done.
// The Pro annual price is an assumption (about two months free, like Solo). Confirm before launch.

export type Plan = {
  id: "free" | "solo" | "pro" | "pro-plus";
  name: string;
  monthly: number | null; // null = free or coming later
  annual: number | null; // per year
  blurb: string;
  features: string[];
  cta: string;
  highlight?: boolean;
  comingLater?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    monthly: 0,
    annual: 0,
    blurb: "Try the pipeline with a real account. No trial clock.",
    features: [
      "1 pipeline with custom stages",
      "Up to 100 open deals",
      "Pipeline board and list views",
      "Deals, contacts, activities, and tasks",
      "Manual entry",
      "Weekly review",
    ],
    cta: "Start free",
  },
  {
    id: "solo",
    name: "Solo",
    monthly: 9,
    annual: 90,
    blurb: "For one person who lives in their pipeline every day.",
    features: [
      "Everything in Free",
      "Unlimited deals",
      "Unlimited pipelines",
      "Tasks and next steps on every deal",
      "Pipeline board and list views",
      "CSV export",
    ],
    cta: "Start with Solo",
    highlight: true,
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 19,
    annual: 190,
    blurb: "Let your AI assistant read and update the pipeline for you.",
    features: [
      "Everything in Solo",
      "MCP server for AI assistants that support MCP",
      "AI next-step suggestions",
      "Create and update deals by chat",
    ],
    cta: "Start with Pro",
  },
  {
    id: "pro-plus",
    name: "Pro+",
    monthly: 25,
    annual: 250,
    blurb: "Coming later. Gmail import, Chrome lead capture, and calendar sync.",
    features: [
      "Everything in Pro",
      "Gmail import of lead emails",
      "Chrome extension lead capture",
      "Calendar sync",
    ],
    cta: "Join the waitlist",
    comingLater: true,
  },
];

export function annualSavingPercent(plan: Plan): number | null {
  if (plan.monthly === null || plan.annual === null || plan.monthly === 0) return null;
  return Math.round((1 - plan.annual / (plan.monthly * 12)) * 100);
}
