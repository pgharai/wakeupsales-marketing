// Writes a markdown copy of every blog post and resource page into public/, so each page is also
// served at its URL with .md appended (for example /blog/some-post.md). Runs before `next build`.
// Content is TypeScript, so each content module is transpiled to CommonJS in a temp folder and loaded.
import { createRequire } from "node:module";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://wakeupsales.com").replace(/\/$/, "");
const MODULES = ["blog", "resources-compare", "resources-use-cases", "resources-guides", "resources-templates", "resources-extra", "resources"];

const work = mkdtempSync(join(tmpdir(), "wus-md-"));
for (const name of MODULES) {
  const src = readFileSync(join(root, "content", `${name}.ts`), "utf8");
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  writeFileSync(join(work, `${name}.js`), out.outputText);
}
const require = createRequire(join(work, "x.js"));
const { POSTS, BLOG_AUTHOR, BLOG_DATE } = require(join(work, "blog.js"));
const { COMPARE, USE_CASES, GUIDES, TEMPLATES } = require(join(work, "resources.js"));
rmSync(work, { recursive: true, force: true });

// Relative links in the copy (for example "/pricing/") become absolute, so they work outside the site.
const abs = (text) => text.replace(/\]\((\/[^)\s]*)\)/g, (_, p) => `](${SITE_URL}${p})`);

function fromBlocks(blocks) {
  const lines = [];
  for (const b of blocks) {
    if (b.t === "answer" || b.t === "p") lines.push(abs(b.x), "");
    else if (b.t === "h2") lines.push(`## ${b.x}`, "");
    else if (b.t === "h3") lines.push(`### ${b.x}`, "");
    else if (b.t === "ul") lines.push(...b.items.map((i) => `- ${abs(i)}`), "");
    else if (b.t === "ol") lines.push(...b.items.map((i, n) => `${n + 1}. ${abs(i)}`), "");
    // Visual blocks are screenshots in the HTML. Keep their caption as text.
    else if (b.t === "visual") lines.push(`*${abs(b.caption)}*`, "");
  }
  return lines;
}

function fromSections(sections) {
  const lines = [];
  for (const s of sections) {
    lines.push(`## ${s.heading}`, "");
    for (const p of s.paragraphs ?? []) lines.push(abs(p), "");
    if (s.bullets?.length) lines.push(...s.bullets.map((i) => `- ${abs(i)}`), "");
    if (s.template) lines.push("```", s.template, "```", "");
  }
  return lines;
}

const DIRECTIVE = `> For an index of every page on this site, see ${SITE_URL}/llms.txt`;

function writeMd(relPath, lines) {
  const file = join(root, "public", relPath);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, lines.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n");
}

let count = 0;
for (const p of POSTS) {
  const lines = [
    `# ${p.title}`,
    "",
    `> ${p.description}`,
    "",
    `Canonical URL: ${SITE_URL}/blog/${p.slug}/`,
    `Published: ${p.date} by ${p.author ?? BLOG_AUTHOR}. Last checked: ${BLOG_DATE}.`,
    "",
    DIRECTIVE,
    "",
    "## TL;DR",
    "",
    ...p.tldr.map((t) => `- ${abs(t)}`),
    "",
    ...fromBlocks(p.body),
    "## FAQ",
    "",
    ...p.faq.flatMap((f) => [`### ${f.q}`, "", abs(f.a), ""]),
  ];
  writeMd(join("blog", `${p.slug}.md`), lines);
  count++;
}

for (const [dir, list] of [["compare", COMPARE], ["for", USE_CASES], ["guides", GUIDES], ["templates", TEMPLATES]]) {
  for (const r of list) {
    const lines = [
      `# ${r.title}`,
      "",
      `> ${r.description}`,
      "",
      `Canonical URL: ${SITE_URL}/${dir}/${r.slug}/`,
      "",
      DIRECTIVE,
      "",
      "## TL;DR",
      "",
      ...r.tldr.map((t) => `- ${abs(t)}`),
      "",
      abs(r.intro),
      "",
      ...fromSections(r.sections),
    ];
    writeMd(join(dir, `${r.slug}.md`), lines);
    count++;
  }
}

console.log(`build-markdown: wrote ${count} markdown files to public/`);
