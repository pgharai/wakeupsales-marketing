import type { MetadataRoute } from "next";
import { POSTS } from "@/content/blog";
import { COMPETITORS } from "@/content/competitors";
import { COMPARE, GUIDES, TEMPLATES, USE_CASES } from "@/content/resources";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const FEATURE_SLUGS = ["pipeline", "next-steps", "ai-assistant", "search", "quick-add", "pipelines", "weekly-review", "csv-export", "contacts"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/features/",
    ...FEATURE_SLUGS.map((s) => `/features/${s}/`),
    "/pricing/",
    "/compare/",
    ...COMPETITORS.map((c) => `/compare/${c.slug}-alternative/`),
    ...COMPARE.map((r) => `/compare/${r.slug}/`),
    "/for/",
    ...USE_CASES.map((r) => `/for/${r.slug}/`),
    "/guides/",
    ...GUIDES.map((r) => `/guides/${r.slug}/`),
    "/templates/",
    ...TEMPLATES.map((r) => `/templates/${r.slug}/`),
    "/blog/",
    ...POSTS.map((p) => `/blog/${p.slug}/`),
    "/privacy/",
    "/terms/",
    "/cookies/",
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: site.pricesCheckedOn }));
}
