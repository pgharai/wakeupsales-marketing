import { POSTS } from "@/content/blog";
import { COMPETITORS } from "@/content/competitors";
import { COMPARE, GUIDES, TEMPLATES, USE_CASES } from "@/content/resources";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Pages",
    `- [Home](${site.url}/): What Wakeupsales does and who it is for.`,
    `- [Features](${site.url}/features/): The pipeline board, next steps, AI assistant access, and search.`,
    `- [Pricing](${site.url}/pricing/): Free, Solo, and Pro plans, monthly and annual.`,
    `- [Comparisons](${site.url}/compare/): How Wakeupsales compares with other CRMs.`,
    ...COMPETITORS.map((c) => `- [Wakeupsales vs ${c.name}](${site.url}/compare/${c.slug}-alternative/): Plans, features, and when ${c.name} is the better choice.`),
    `- [Tools compared](${site.url}/compare/): Spreadsheets, Notion, Airtable, Trello and monday.com for a solo pipeline.`,
    ...COMPARE.map((r) => `- [${r.title}](${site.url}/compare/${r.slug}.md): ${r.description}`),
    `- [Use cases](${site.url}/for/): Pipelines for solo designers, consultants, photographers, bookkeepers and coaches.`,
    ...USE_CASES.map((r) => `- [${r.title}](${site.url}/for/${r.slug}.md): ${r.description}`),
    `- [Guides](${site.url}/guides/): How to set up a pipeline, follow up, and run a weekly review.`,
    ...GUIDES.map((r) => `- [${r.title}](${site.url}/guides/${r.slug}.md): ${r.description}`),
    `- [Free templates](${site.url}/templates/): Follow-up emails, pipeline stages, proposal outline, review checklist, lead intake.`,
    ...TEMPLATES.map((r) => `- [${r.title}](${site.url}/templates/${r.slug}.md): ${r.description}`),
    `- [Blog](${site.url}/blog/): Listicles and articles on CRM tools, pricing, follow-ups and weekly reviews.`,
    ...POSTS.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}.md): ${p.description}`),
    "",
    "## Notes",
    `- Prices were checked on ${site.pricesCheckedOn}. Vendor prices change, so check the vendor page.`,
  ];
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
