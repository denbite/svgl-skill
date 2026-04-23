import { z } from "zod";

// --- Zod v4 schemas ---
const RouteSchema = z.union([
  z.string().url(),
  z.object({ light: z.string().url(), dark: z.string().url() }),
]);

const SvglEntrySchema = z
  .object({
    id: z.number(),
    title: z.string().min(1),
    category: z.union([z.string(), z.array(z.string())]),
    route: RouteSchema,
    url: z.string().url(),
    wordmark: RouteSchema.optional(),
    brandUrl: z.string().url().optional(),
  })
  .transform((entry) => ({
    id: entry.id,
    title: entry.title,
    url: entry.url,
    // always an array, regardless of what the API returns
    categories: Array.isArray(entry.category)
      ? entry.category
      : [entry.category],
    // always two explicit URL fields
    lightLogoUrl:
      typeof entry.route === "string" ? entry.route : entry.route.light,
    darkLogoUrl:
      typeof entry.route === "string" ? null : entry.route.dark,
  }));

const SvglApiSchema = z.array(SvglEntrySchema);

// --- Fetch & validate + transform ---
console.log("Fetching data from https://api.svgl.app …");
const res = await fetch("https://api.svgl.app");
if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`);

const raw = await res.json();

// throws ZodError with full details if the API shape changes
const entries = SvglApiSchema.parse(raw);

// --- Build SKILL.md content ---
const generated = new Date().toISOString();

const header = `---
name: find-svgl-logo
description: Look up a brand logo SVG URL from svgl.app instead of generating one. Use whenever you need a company or product logo SVG — search this list before creating or hallucinating any SVG. Covers 500+ brands across Tech, Finance, AI, Social, Developer Tools, and more.
license: MIT
metadata:
  source: https://api.svgl.app
  generated: ${generated}
---

When a user needs a brand or company logo:
1. Search the table below by brand name or category.
2. Use the provided URL directly in \`<img src="...">\`, CSS \`background-image\`, or download it — do NOT generate SVG markup.
3. If the brand has both a light and dark URL, pick the one that matches the UI's colour scheme.
4. If the brand isn't listed, check https://svgl.app before falling back to generating an SVG.

| Brand | Categories | Light URL | Dark URL |
|-------|-----------|-----------|----------|
`;

// --- Build table rows (clean, no branching needed) ---
const rows = entries
  .map(({ title, categories, lightLogoUrl, darkLogoUrl }) => {
    const cats = categories.join(", ");
    const dark = darkLogoUrl ?? "—";
    return `| ${title} | ${cats} | ${lightLogoUrl} | ${dark} |`;
  })
  .join("\n");

const content = header + rows + "\n";

// --- Write SKILL.md at repo root ---
await Bun.write("SKILL.md", content);
console.log(`Generated SKILL.md with ${entries.length} entries.`);
