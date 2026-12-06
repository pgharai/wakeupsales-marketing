// Written content for the comparison, use-case, guide and template pages.
// The copy lives in resources-compare.ts, resources-use-cases.ts, resources-guides.ts and resources-templates.ts.
// Product claims match what the app does today. Competitor claims describe the product category, and
// anything unverified says "To verify". Prices come from content/competitors.ts.

export type Section = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  template?: string; // copyable text, shown in a block
};

export type Resource = {
  slug: string;
  title: string; // page h1
  description: string; // meta description and index card, 120 to 160 characters
  intro: string; // answer-first block under the title
  tldr: string[]; // TL;DR box, shown near the top
  sections: Section[];
};

import { COMPARE as COMPARE_BASE } from "./resources-compare";
import { USE_CASES as USE_CASES_BASE } from "./resources-use-cases";
import { GUIDES as GUIDES_BASE } from "./resources-guides";
import { TEMPLATES as TEMPLATES_BASE } from "./resources-templates";
import { EXTRA_SECTIONS } from "./resources-extra";

// Adds the extra sections (content/resources-extra.ts) after each page's own sections.
function withExtra(list: Resource[]): Resource[] {
  return list.map((r) => ({ ...r, sections: [...r.sections, ...(EXTRA_SECTIONS[r.slug] ?? [])] }));
}

export const COMPARE = withExtra(COMPARE_BASE);
export const USE_CASES = withExtra(USE_CASES_BASE);
export const GUIDES = withExtra(GUIDES_BASE);
export const TEMPLATES = withExtra(TEMPLATES_BASE);
