import { articles, categories, hubs, howToSubs, tools, glossary, learningPaths, articlePath, publishedOf, updatedOf, HUB_OF_CATEGORY } from "@/lib/content";
import { abs } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const urls = new Set<string>(["/"]);
  for (const h of hubs) urls.add(`/${h.slug}/`);
  for (const s of howToSubs) urls.add(`/how-to/${s.slug}/`);
  const lastmod = new Map<string, string>();
  for (const a of articles) { urls.add(articlePath(a)); lastmod.set(articlePath(a), updatedOf(a)); }
  for (const c of categories) {
    const hub = HUB_OF_CATEGORY[c.slug];
    urls.add(`/${hub}/${c.slug}/`);
    for (const sub of c.subcategories) urls.add(`/${hub}/${c.slug}/${sub.slug}/`);
  }
  urls.add("/tools/");
  for (const t of tools) urls.add(`/tools/${t.slug}/`);
  urls.add("/glossary/");
  for (const g of glossary) urls.add(`/glossary/${g.slug}/`);
  urls.add("/learning-paths/");
  for (const p of learningPaths) urls.add(`/learning-paths/${p.slug}/`);
  for (const s of ["assistant", "about", "contact", "editorial-policy", "privacy-policy", "terms", "corrections-policy", "cookie-policy", "accessibility", "copyright", "authors"]) urls.add(`/${s}/`);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...urls].sort().map((u) => `  <url><loc>${abs(u)}</loc><lastmod>${lastmod.get(u) || "2026-12-26"}</lastmod></url>`).join("\n")}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
