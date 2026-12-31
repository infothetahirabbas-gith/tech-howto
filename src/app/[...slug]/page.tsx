import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  articles, categories, categoryBySlug, articlesInCategory, articlesInSubcategory,
  hubs, hubBySlug, articlesInHub, howToSubs, tools, glossary, learningPaths,
  articleBySlug, articlePath, articleType, readingMinutes, relatedArticles, nextArticle,
  sourcesFor, AUTHOR, PUBLISHED, publishedOf, publishedLabel, HUB_OF_CATEGORY, type Article,
} from "@/lib/content";
import { site, abs } from "@/lib/site";
import { ArticleCard, Breadcrumbs, SectionHead, JsonLd } from "@/components/ui";
import { StepList, ShareFeedback, ReadingProgress, TroubleshootingWizard, AssistantClient, PathProgress, GlossarySearch, NewsletterForm } from "@/components/interactive";
import { ToolWidget } from "@/components/tools";

const STATIC_PAGES: Record<string, { title: string; desc: string; body: [string, string][] }> = {
  about: { title: "About Tech / How-to", desc: "Who we are, what we publish and how we work.",
    body: [["What we do", "Tech / How-to publishes step-by-step technology guides, explainers, comparisons, learning paths and free browser tools. Our promise is simple: Technology Made Simple. Problems Solved. Skills Built."],
    ["How we work", "Guides are written from official documentation and verified behaviour of current software versions. Where menus vary by version or brand, we say so. We never invent statistics, prices, reviews, test results or credentials."],
    ["Who writes", "Content is published under the Tech / How-to Editorial Team byline until individual author profiles are established. We would rather use an honest team byline than fabricate expert personas."],
    ["Corrections", "Technology changes. When a guide becomes inaccurate we update it and note the change. See our Corrections Policy for how to report an error."]] },
  contact: { title: "Contact", desc: "How to reach the Tech / How-to editorial team.",
    body: [["Getting in touch", "Our contact form and public email are being set up alongside our newsletter provider. Until then, corrections and suggestions can be noted through the feedback controls on each guide, which we review as the feedback service is connected."],
    ["What to include", "For guide corrections, include the guide title, your device and software version, and what you saw instead. That detail lets us reproduce and fix quickly."],
    ["What we cannot do", "We cannot provide one-to-one device repair, account recovery, or help bypassing security on accounts you do not own. Official support channels for your device or service are the right route for those."]] },
  "editorial-policy": { title: "Editorial Policy", desc: "Our standards for accuracy, sourcing, reviews and independence.",
    body: [["Accuracy first", "Official documentation is our first source, followed by vendor support pages and reputable technical references. Tutorials are checked against current software behaviour, and version differences are noted."],
    ["No fabrication", "We never invent statistics, prices, testimonials, test results, screenshots or author credentials. Comparisons based on research rather than hands-on testing are labelled research-based."],
    ["Independence", "Editorial content is separate from advertising. Sponsored material, if ever published, will be clearly labelled. Affiliate links, where used, are disclosed and never decide rankings."],
    ["Security content", "Security guides are defensive and lawful: protecting accounts, spotting scams and recovering access through official channels. We do not publish instructions to break into accounts or systems."],
    ["Updates", "Guides carry real publish and update dates. When software changes materially, we revise the guide rather than leaving stale steps live."]] },
  "privacy-policy": { title: "Privacy Policy", desc: "What data this site collects, in plain English.",
    body: [["What we collect now", "This site currently runs without accounts, comments or a connected newsletter provider. Tools and progress tracking run locally in your browser; data you type into tools is never sent to our servers."],
    ["Local storage", "Theme preference, guide step progress and learning path progress are stored in your browser local storage on your device. Clearing browser data removes them."],
    ["Analytics", "Analytics is not yet connected. When it is, we will use privacy-conscious measurement, update this policy before activation, and avoid collecting unnecessary personal data."],
    ["Third parties", "Fonts are served through our hosting platform. External links lead to sites with their own policies. We do not sell personal data."],
    ["Changes", "Material changes to this policy will be reflected here with an updated date before new collection begins."]] },
  terms: { title: "Terms of Use", desc: "The terms for using Tech / How-to guides and tools.",
    body: [["Using our guides", "Guides are general information, not professional advice for your specific situation. Follow steps carefully, back up important data before system changes, and stop if your device behaves differently than described."],
    ["Your responsibility", "You are responsible for actions taken on your devices and accounts. Warnings before destructive steps, such as factory resets or formatting, are there to be heeded."],
    ["Content ownership", "Site content is owned by Tech / How-to unless otherwise stated. Short quotations with attribution and a link are welcome; wholesale copying is not."],
    ["Availability", "We aim for accurate, available content but cannot guarantee uninterrupted service or that every step matches every software version."]] },
  "corrections-policy": { title: "Corrections Policy", desc: "How we fix errors and how to report them.",
    body: [["Our commitment", "When we get something wrong, we fix it in the guide and update the date. Significant corrections are noted in the guide so readers can see what changed."],
    ["Reporting an error", "Use the feedback controls on the guide, including your device, software version and what happened. Screenshots of error messages help, with personal details cropped out."],
    ["Response", "Safety-affecting errors, such as a step that could delete data, are prioritised. Other corrections are batched into regular guide reviews."]] },
  "cookie-policy": { title: "Cookie Policy", desc: "Cookies and local storage used by this site.",
    body: [["Current use", "This site does not set advertising or tracking cookies. Browser local storage holds your theme choice and guide progress on your own device."],
    ["Future changes", "If analytics or advertising is introduced, this policy will be updated and consent requested where required before non-essential cookies are set."]] },
  accessibility: { title: "Accessibility Statement", desc: "Our commitment to WCAG 2.2 AA and how to report barriers.",
    body: [["Our standard", "We build to WCAG 2.2 AA: semantic HTML, keyboard navigation with visible focus, labelled controls, sufficient contrast in light and dark themes, alt text for meaningful images and reduced-motion support."],
    ["Known limitations", "Some interactive tools are visual by nature; each provides text results and keyboard-operable controls. We test with keyboard navigation and screen reader landmarks as part of QA."],
    ["Feedback", "If any page is hard to use with assistive technology, tell us via the guide feedback controls with the page address and technology used, and we will prioritise a fix."]] },
  copyright: { title: "Copyright", desc: "Ownership and reuse of Tech / How-to content.",
    body: [["Ownership", "Articles, guides, glossary definitions and site design are copyright Tech / How-to unless credited otherwise. Product names and trademarks belong to their owners and are used for identification only."],
    ["Reuse", "You may quote short excerpts with attribution and a link to the original guide. Republishing full guides, scraping for republication, or removing attribution is not permitted without written permission."]] },
  authors: { title: "Authors", desc: "Who writes Tech / How-to guides.",
    body: [["Editorial team byline", "Guides are currently published under the Tech / How-to Editorial Team. We use a team byline honestly rather than inventing individual expert personas, credentials or review histories."],
    ["How authorship will evolve", "As named authors and technical reviewers join, each will get a profile here with real background, areas of coverage and a list of their guides. Reviewer roles in our workflow include technical verification and editorial review before publication."],
    ["Accountability", "Every guide shows its author line, publish date and update date, and corrections follow our Corrections Policy."]] },
};

const CATEGORY_ALIAS: Record<string, string> = { mac: "macos", iphone: "iphone-ios", wifi: "internet-wifi" };

export function generateStaticParams() {
  const params: { slug: string[] }[] = [];
  for (const h of hubs) params.push({ slug: [h.slug] });
  for (const s of howToSubs) params.push({ slug: ["how-to", s.slug] });
  for (const a of articles) params.push({ slug: [HUB_OF_CATEGORY[a.category], a.slug] });
  for (const c of categories) {
    const hub = HUB_OF_CATEGORY[c.slug];
    if (hub && hub !== c.slug) {
      params.push({ slug: [hub, c.slug] });
      for (const sub of c.subcategories) params.push({ slug: [hub, c.slug, sub.slug] });
    }
  }
  params.push({ slug: ["computers", "mac"] }, { slug: ["mobile", "iphone"] }, { slug: ["internet-networking", "wifi"] });
  params.push({ slug: ["tools"] });
  for (const t of tools) params.push({ slug: ["tools", t.slug] });
  params.push({ slug: ["glossary"] });
  for (const g of glossary) params.push({ slug: ["glossary", g.slug] });
  params.push({ slug: ["learning-paths"] });
  for (const p of learningPaths) params.push({ slug: ["learning-paths", p.slug] });
  params.push({ slug: ["assistant"] });
  for (const s of Object.keys(STATIC_PAGES)) params.push({ slug: [s] });
  const seen = new Set<string>();
  return params.filter((p) => { const k = p.slug.join("/"); if (seen.has(k)) return false; seen.add(k); return true; });
}

function resolve(slug: string[]) {
  const path = "/" + slug.join("/") + "/";
  if (slug.length === 1 && STATIC_PAGES[slug[0]]) return { kind: "static" as const, page: STATIC_PAGES[slug[0]], path };
  if (slug.length === 1 && slug[0] === "assistant") return { kind: "assistant" as const, path };
  if (slug.length === 1 && slug[0] === "tools") return { kind: "tools" as const, path };
  if (slug.length === 2 && slug[0] === "tools") { const t = tools.find((x) => x.slug === slug[1]); if (t) return { kind: "tool" as const, tool: t, path }; }
  if (slug.length === 1 && slug[0] === "glossary") return { kind: "glossary" as const, path };
  if (slug.length === 2 && slug[0] === "glossary") { const g = glossary.find((x) => x.slug === slug[1]); if (g) return { kind: "term" as const, term: g, path }; }
  if (slug.length === 1 && slug[0] === "learning-paths") return { kind: "paths" as const, path };
  if (slug.length === 2 && slug[0] === "learning-paths") { const p = learningPaths.find((x) => x.slug === slug[1]); if (p) return { kind: "path" as const, pathObj: p, path }; }
  if (slug.length === 2 && slug[0] === "how-to") { const s = howToSubs.find((x) => x.slug === slug[1]); if (s) return { kind: "howtosub" as const, sub: s, path }; }
  if (slug.length === 1) { const h = hubBySlug(slug[0]); if (h) return { kind: "hub" as const, hub: h, path }; }
  if (slug.length === 2) {
    const a = articleBySlug(slug[1]);
    if (a && HUB_OF_CATEGORY[a.category] === slug[0]) return { kind: "article" as const, article: a, path };
    const catSlug = CATEGORY_ALIAS[slug[1]] || slug[1];
    const cat = categoryBySlug(catSlug);
    if (cat && HUB_OF_CATEGORY[cat.slug] === slug[0]) return { kind: "category" as const, category: cat, path };
  }
  if (slug.length === 3) {
    const cat = categoryBySlug(CATEGORY_ALIAS[slug[1]] || slug[1]);
    const sub = cat?.subcategories.find((s) => s.slug === slug[2]);
    if (cat && sub && HUB_OF_CATEGORY[cat.slug] === slug[0]) return { kind: "subcategory" as const, category: cat, sub, path };
  }
  return null;
}

const T = (title: string): string | { absolute: string } => {
  if (title.length + 16 <= 65) return title;
  if (title.length <= 65) return { absolute: title };
  const cut = title.slice(0, 65);
  return { absolute: cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:|\-]+$/, "").trim() };
};

function HeroImg({ seed, article }: { seed: string; article?: Article }) {
  let h = 0; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const pool = articles.filter((a) => a.thumbnail);
  const pick = article?.thumbnail ? article : pool[h % pool.length];
  if (!pick?.thumbnail) return null;
  return <img src={pick.thumbnail} alt={pick.thumbnailAlt || pick.title} width={1200} height={630} loading="lazy" className="w-full h-auto mt-7" style={{ borderRadius: 14, border: "1px solid var(--border)" }} />;
}

const metaDesc = (desc: string, context: string) => {
  let d = desc.trim();
  if (d.length < 110) d = `${d.replace(/\.*$/, "")}. ${context} Step-by-step guidance, common mistakes and fixes, explained in plain English.`;
  if (d.length > 158) { const cut = d.slice(0, 158); const dot = cut.lastIndexOf(". "); d = dot > 90 ? cut.slice(0, dot + 1) : cut.slice(0, cut.lastIndexOf(" ")); }
  if (d.length < 110) d = `${d.replace(/\.*$/, "")}. Clear steps, common mistakes and fixes, explained in plain English for every version.`.slice(0, 158);
  return d;
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = resolve(slug);
  if (!r) return { title: "Page not found" };
  const base = { alternates: { canonical: r.path }, openGraph: { url: r.path, siteName: site.name, images: [{ url: "/og-image.png", width: 1200, height: 630, alt: site.name }] } };
  switch (r.kind) {
    case "article": return { ...base, title: T(r.article.title), description: metaDesc(r.article.metaDescription || r.article.excerpt, `Guide: ${r.article.title}.`), openGraph: { ...base.openGraph, type: "article", title: T(r.article.title), description: metaDesc(r.article.metaDescription || r.article.excerpt, `Guide: ${r.article.title}.`), images: [{ url: r.article.thumbnail || "/og-image.png", width: 1200, height: 630, alt: r.article.thumbnailAlt || r.article.title }] } };
    case "hub": return { ...base, title: T(`${r.hub.name} Guides`), description: metaDesc(r.hub.intro, `${r.hub.name} hub.`) };
    case "category": return { ...base, title: r.category.slug === HUB_OF_CATEGORY[r.category.slug] ? `${r.category.name} Topics and Subcategories` : `${r.category.name} Guides`, description: metaDesc(r.category.description, `${r.category.name} guides.`) };
    case "subcategory": return { ...base, title: T(`${r.sub.name} | ${r.category.name}`), description: metaDesc(r.sub.description, `${r.sub.name} in ${r.category.name}.`) };
    case "howtosub": return { ...base, title: r.sub.name, description: metaDesc(r.sub.intro, `${r.sub.name} guides.`) };
    case "tool": return { ...base, title: T(`${r.tool.name} (Free, Private)`), description: metaDesc(r.tool.desc, `Free private ${r.tool.name.toLowerCase()} that runs in your browser.`) };
    case "tools": return { ...base, title: T("Free Online Tools"), description: "Free browser tools: password strength checker, JSON formatter, Base64, colour converter, unit converter and more. Everything runs locally." };
    case "term": return { ...base, title: T(`What Is ${r.term.term}? Definition and Examples`), description: metaDesc(r.term.short, `Plain-English definition of ${r.term.term} with examples and related terms.`) };
    case "glossary": return { ...base, title: T("Technology Glossary"), description: `Plain-English definitions for ${glossary.length} technology terms, from API and cache to DNS, VPN and two-factor authentication.` };
    case "path": return { ...base, title: T(`${r.pathObj.name} Learning Path`), description: metaDesc(r.pathObj.desc, `${r.pathObj.name} learning path with ordered lessons.`) };
    case "paths": return { ...base, title: T("Learning Paths"), description: "Structured beginner learning paths: computer basics, web development, AI, cybersecurity and digital productivity." };
    case "assistant": return { ...base, title: T("Site Assistant"), description: "Search our published guides and glossary with the site assistant. Local search mode until an AI provider is connected." };
    case "static": return { ...base, title: T(r.page.title), description: metaDesc(r.page.desc, `${r.page.title} on Tech / How-to.`) };
  }
}

function Faqs({ faqs, id }: { faqs: { q: string; a: string }[]; id?: string }) {
  if (!faqs.length) return null;
  return (
    <section className="mt-12">
      <h2 id={id} className="font-display font-bold text-2xl">Frequently asked questions</h2>
      <div className="mt-4 space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="faq card p-5">
            <summary className="font-semibold cursor-pointer">{f.q}</summary>
            <p className="muted mt-2">{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </section>
  );
}

function HubPage({ hubSlug }: { hubSlug: string }) {
  const hub = hubBySlug(hubSlug)!;
  const list = articlesInHub(hub);
  const beginner = list.filter((a) => a.difficulty === "Beginner" || a.difficulty === "Easy").slice(0, 3);
  const cats = hub.categories.map(categoryBySlug).filter(Boolean);
  return (
    <div className="wrap py-12">
      <Breadcrumbs items={[[hub.name, `/${hub.slug}/`]]} />
      <h1 className="font-display font-bold text-4xl md:text-6xl mt-4">{hub.name}</h1>
      <p className="muted text-lg mt-4 max-w-3xl">{hub.intro}</p>
      <HeroImg seed={hub.slug} article={list[0]} />
      <form action="/search/" method="get" className="mt-7 max-w-xl flex gap-2" role="search">
        <label className="sr-only" htmlFor={`hub-search-${hub.slug}`}>Search {hub.name}</label>
        <input id={`hub-search-${hub.slug}`} name="q" className="input flex-1" placeholder={`Search ${hub.name.toLowerCase()} guides`} />
        <button className="btn" type="submit">Search</button>
      </form>
      {hub.slug === "troubleshooting" && <div className="mt-10"><TroubleshootingWizard /></div>}
      {hub.slug === "how-to" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
          {howToSubs.map((s) => <Link key={s.slug} href={`/how-to/${s.slug}/`} className="card p-5 block">
            <h2 className="font-display font-bold text-lg">{s.name}</h2><p className="muted text-sm mt-1">{s.intro}</p></Link>)}
        </div>
      )}
      {cats.length > 0 && (
        <section className="mt-12">
          <SectionHead eyebrow="Topics" title={`Explore ${hub.name} topics`} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cats.map((c) => c && (
              <div key={c.slug} className="card p-5">
                <h3 className="font-display font-bold text-lg"><Link className="hover:underline" href={`/${hub.slug}/${c.slug}/`}>{c.name}</Link></h3>
                <p className="muted text-sm mt-1">{c.tagline}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {c.subcategories.map((s) => <Link key={s.slug} href={`/${hub.slug}/${c.slug}/${s.slug}/`} className="chip">{s.name}</Link>)}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      <section className="mt-12">
        <SectionHead eyebrow="Guides" title={hub.slug === "reviews" ? "How our reviews work" : `All ${hub.name} guides`} desc={`${list.length} published guide${list.length === 1 ? "" : "s"} in this hub.`} />
        {hub.slug === "reviews" && (
          <div className="card p-6 max-w-3xl">
            <p>We publish comparisons only when we can base them on documented features and clear criteria. Hands-on testing is labelled as such; research-based analysis is labelled research-based. We never invent performance figures, prices or personal experience.</p>
            <p className="mt-3">Start with our current comparisons:</p>
            <div className="flex flex-wrap gap-2 mt-4">
              <Link className="chip" href="/comparisons/password-managers-compared/">Password Managers Compared</Link>
              <Link className="chip" href="/comparisons/web-browsers-compared/">Web Browsers Compared</Link>
              <Link className="chip" href="/editorial-policy/">Editorial Policy</Link>
            </div>
          </div>
        )}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
          {list.map((a) => <ArticleCard key={a.slug} a={a} />)}
        </div>
      </section>
      {beginner.length > 0 && hub.slug !== "how-to" && (
        <section className="mt-12">
          <SectionHead eyebrow="Beginner friendly" title="Start here if you are new" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{beginner.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
        </section>
      )}
      <div className="mt-12 flex flex-wrap gap-2">
        <span className="muted text-sm py-1">Related:</span>
        {hubs.filter((h) => h.slug !== hub.slug).slice(0, 6).map((h) => <Link key={h.slug} href={`/${h.slug}/`} className="chip">{h.name}</Link>)}
        <Link href="/tools/" className="chip">Free Tools</Link>
        <Link href="/glossary/" className="chip">Glossary</Link>
      </div>
      <Faqs faqs={hub.faqs} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: hub.name, description: hub.intro, url: abs(`/${hub.slug}/`) }} />
    </div>
  );
}

function ArticlePage({ a }: { a: Article }) {
  const hub = hubBySlug(HUB_OF_CATEGORY[a.category]);
  const cat = categoryBySlug(a.category);
  const related = relatedArticles(a);
  const next = nextArticle(a);
  const isHowTo = articleType(a) !== "explainer" && articleType(a) !== "comparison";
  return (
    <div className="wrap py-12">
      <ReadingProgress />
      <Breadcrumbs items={[[hub?.name || "Guides", `/${HUB_OF_CATEGORY[a.category]}/`], ...(cat ? [[cat.name, `/${HUB_OF_CATEGORY[a.category]}/${cat.slug}/`] as [string, string]] : []), [a.title, articlePath(a)]]} />
      <div className="grid lg:grid-cols-4 gap-10 mt-6">
        <article className="lg:col-span-3 max-w-3xl">
          <div className="flex flex-wrap gap-2">
            <span className="chip" style={{ color: "var(--violet)", fontWeight: 700 }}>{cat?.name || a.category}</span>
            <span className="chip">{articleType(a)}</span>
            <span className="chip">{a.difficulty}</span>
            <span className="chip">{readingMinutes(a)} min read</span>
            <span className="chip">Takes {a.time}</span>
          </div>
          <h1 className="font-display font-bold text-4xl md:text-5xl mt-4">{a.title}</h1>
          <p className="muted mt-4 text-sm">By <Link className="underline" href="/authors/">{AUTHOR}</Link> · Published {publishedLabel(a)} · Updated {publishedLabel(a)} · Menus may vary by version; variations are noted in the steps.</p>
          {a.thumbnail && <img src={a.thumbnail} alt={a.thumbnailAlt || a.title} fetchPriority="high" width={1200} height={630} className="w-full h-auto mt-7" style={{ borderRadius: 14, border: "1px solid var(--border)" }} />}
          <p className="text-lg mt-6">{a.intro}</p>
          <div className="card p-5 mt-7" style={{ borderColor: "var(--blue)" }}>
            <p className="eyebrow">Quick answer</p>
            <p className="mt-2">{a.excerpt}</p>
          </div>
          <div className="mt-8 overflow-x-auto card">
            <table className="w-full min-w-[480px] border-collapse text-left text-sm">
              <caption className="p-4 text-left font-display font-bold text-lg">Steps at a glance: {a.difficulty} difficulty, takes {a.time}</caption>
              <thead><tr style={{ borderBottom: "1px solid var(--border)" }}><th scope="col" className="p-4">Step</th><th scope="col" className="p-4">What you do</th></tr></thead>
              <tbody>
                {a.steps.map((step, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>
                    <th scope="row" className="p-4">{i + 1}</th>
                    <td className="p-4"><a className="underline" href={`#step-${i + 1}`}>{step.title}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <section className="mt-9" aria-label="What you need">
            <h2 id="what-you-need" className="font-display font-bold text-2xl">What you need</h2>
            <ul className="mt-3 space-y-2">
              {a.need.map((n) => <li key={n} className="flex gap-2"><span style={{ color: "var(--success)" }} aria-hidden="true">✓</span>{n}</li>)}
            </ul>
            <p className="muted text-sm mt-3">Safety: back up important data before system changes. Steps that can delete data are warned in place. Never share passwords or recovery codes with anyone.</p>
          </section>
          <section className="mt-10" aria-label="Steps">
            <h2 id="step-by-step" className="font-display font-bold text-2xl mb-5">{isHowTo ? "Step by step" : "In detail"}</h2>
            <StepList article={a} />
          </section>
          <section className="mt-10 card p-6">
            <h2 id="expected-outcome" className="font-display font-bold text-2xl">Expected outcome</h2>
            <p className="mt-2">After the final step, verify the result directly: {a.excerpt.charAt(0).toLowerCase() + a.excerpt.slice(1)} If the result differs, the troubleshooting notes below cover the common causes in order.</p>
          </section>
          {a.tips.length > 0 && (
            <section className="mt-10">
              <h2 id="tips-and-common-mistakes" className="font-display font-bold text-2xl">Tips and common mistakes</h2>
              <ul className="mt-3 space-y-2">{a.tips.map((t) => <li key={t} className="flex gap-2"><span aria-hidden="true" style={{ color: "var(--violet)" }}>•</span>{t}</li>)}</ul>
            </section>
          )}
          {a.troubleshooting.length > 0 && (
            <section className="mt-10">
              <h2 id="troubleshooting" className="font-display font-bold text-2xl">If it still does not work</h2>
              <ul className="mt-3 space-y-2">{a.troubleshooting.map((t) => <li key={t} className="flex gap-2"><span aria-hidden="true" style={{ color: "var(--warning)" }}>•</span>{t}</li>)}</ul>
              <p className="muted text-sm mt-4">Still stuck? Run the <Link className="underline" href="/troubleshooting/">troubleshooting wizard</Link> or search your exact error message in <Link className="underline" href="/search/">search</Link>.</p>
            </section>
          )}
          {a.troubleshooting.length > 0 && (
            <section className="mt-10">
              <h2 id="diagnosis-table" className="font-display font-bold text-2xl">Diagnosis table: check in this order</h2>
              <p className="muted text-sm mt-2">Work down the table and stop at the first check that changes the result. That tells you which step to repeat, instead of starting again from zero.</p>
              <div className="mt-4 overflow-x-auto card">
                <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                  <caption className="p-4 text-left font-display font-bold text-lg">Common causes for this guide, in check order</caption>
                  <thead><tr style={{ borderBottom: "1px solid var(--border)" }}><th scope="col" className="p-4">Order</th><th scope="col" className="p-4">Check this</th><th scope="col" className="p-4">Then</th></tr></thead>
                  <tbody>
                    {a.troubleshooting.map((t, i) => (
                      <tr key={t} style={{ borderBottom: "1px solid var(--border)" }}>
                        <th scope="row" className="p-4">{i + 1}</th>
                        <td className="p-4">{t}</td>
                        <td className="p-4">{i === a.troubleshooting.length - 1 ? "If it still fails, note your device and software version, then check the official source below." : "Fixed? Stop here. Not fixed? Move to the next check."}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <h3 className="font-display font-bold text-xl mt-8">Before you repeat the steps</h3>
              <ul className="mt-3 space-y-2">
                <li className="flex gap-2"><span aria-hidden="true" style={{ color: "var(--violet)" }}>•</span>Confirm you have everything listed under What you need: {a.need.join("; ").toLowerCase()}.</li>
                <li className="flex gap-2"><span aria-hidden="true" style={{ color: "var(--violet)" }}>•</span>Menus vary by version and brand. If a label differs, look for the closest matching option before giving up on a step.</li>
                <li className="flex gap-2"><span aria-hidden="true" style={{ color: "var(--violet)" }}>•</span>Back up important data before any step that deletes, resets or formats. That warning applies in every country and on every version.</li>
              </ul>
            </section>
          )}
          <Faqs faqs={[...a.faqs,
            ...(a.faqs.length < 6 ? [{ q: `How long does this take and how hard is it?`, a: `Plan for ${a.time}. We rate this guide ${a.difficulty.toLowerCase()} difficulty, and the steps above note where menus vary by version so you can adapt as you go.` }] : []),
            ...(a.faqs.length < 5 ? [{ q: `What do I need before I start?`, a: `You need: ${a.need.join("; ")}. Back up important data before system changes, and stop if your screen differs from a step until you find the matching option.` }] : []),
            ...(a.faqs.length < 4 && a.troubleshooting.length > 0 ? [{ q: `What if it does not work first time?`, a: `${a.troubleshooting[0]} The troubleshooting section above lists the common causes in the order worth checking.` }] : []),
          ]} id="faqs" />
          <section className="mt-10">
            <h2 id="sources" className="font-display font-bold text-2xl">Sources and further reading</h2>
            <ul className="mt-3 space-y-2">
              {sourcesFor(a).map((s) => <li key={s.url}><a className="underline" style={{ color: "var(--blue)" }} href={s.url} target="_blank" rel="noopener noreferrer">{s.label} (official documentation)</a></li>)}
              <li><Link className="underline" style={{ color: "var(--blue)" }} href="/editorial-policy/">How we research and verify guides</Link></li>
            </ul>
          </section>
          <div className="mt-10"><ShareFeedback title={a.title} /></div>
          {next && next.slug !== a.slug && (
            <div className="card p-6 mt-6">
              <p className="eyebrow">Next guide</p>
              <h3 className="font-display font-bold text-xl mt-2"><Link className="hover:underline" href={articlePath(next)}>{next.title}</Link></h3>
              <p className="muted text-sm mt-1">{next.excerpt}</p>
            </div>
          )}
        </article>
        <aside className="lg:col-span-1">
          <div className="lg:sticky lg:top-28 space-y-5">
            <details className="toc-dropdown card p-5 no-print">
              <summary className="font-display font-bold">
                Table of Contents <span className="toc-arrow" aria-hidden="true">&#9662;</span>
              </summary>
              <nav aria-label="Table of contents">
                <ul className="space-y-2 text-sm">
                  <li><a className="muted hover:underline" href="#what-you-need">What you need</a></li>
                  <li>
                    <a className="muted hover:underline" href="#step-by-step">{isHowTo ? "Step by step" : "In detail"}</a>
                    <ul className="space-y-2">
                      {a.steps.map((s, i) => <li key={i}><a className="muted hover:underline" href={`#step-${i + 1}`}>{i + 1}. {s.title}</a></li>)}
                    </ul>
                  </li>
                  <li><a className="muted hover:underline" href="#expected-outcome">Expected outcome</a></li>
                  {a.tips.length > 0 && <li><a className="muted hover:underline" href="#tips-and-common-mistakes">Tips and common mistakes</a></li>}
                  {a.troubleshooting.length > 0 && <li><a className="muted hover:underline" href="#troubleshooting">If it still does not work</a></li>}
                  {a.troubleshooting.length > 0 && <li><a className="muted hover:underline" href="#diagnosis-table">Diagnosis table</a></li>}
                  {a.faqs.length > 0 && <li><a className="muted hover:underline" href="#faqs">Frequently asked questions</a></li>}
                  <li><a className="muted hover:underline" href="#sources">Sources and further reading</a></li>
                  {related.length > 0 && <li><a className="muted hover:underline" href="#related-guides">Related guides</a></li>}
                </ul>
              </nav>
            </details>
            <div className="card p-5">
              <h3 className="font-display font-bold">Guide facts</h3>
              <dl className="text-sm mt-3 space-y-2">
                <div className="flex justify-between gap-3"><dt className="muted">Type</dt><dd className="capitalize">{articleType(a)}</dd></div>
                <div className="flex justify-between gap-3"><dt className="muted">Difficulty</dt><dd>{a.difficulty}</dd></div>
                <div className="flex justify-between gap-3"><dt className="muted">Time needed</dt><dd>{a.time}</dd></div>
                <div className="flex justify-between gap-3"><dt className="muted">Reading time</dt><dd>{readingMinutes(a)} min</dd></div>
                <div className="flex justify-between gap-3"><dt className="muted">Updated</dt><dd>{publishedLabel(a)}</dd></div>
              </dl>
            </div>
            <div className="card p-5 no-print">
              <h3 className="font-display font-bold">Make Technology Easier to Understand</h3>
              <p className="muted text-sm mt-2">Our newsletter opens when the email provider is connected.</p>
              <div className="mt-4"><NewsletterForm /></div>
            </div>
          </div>
        </aside>
      </div>
      {related.length > 0 && (
        <section id="related-guides" className="mt-16 scroll-mt-28">
          <SectionHead eyebrow="Related guides" title="Keep going" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{related.map((r) => <ArticleCard key={r.slug} a={r} />)}</div>
        </section>
      )}
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": isHowTo ? "HowTo" : "TechArticle", name: a.title, headline: a.title, description: a.excerpt,
            author: { "@type": "Organization", name: AUTHOR }, datePublished: publishedOf(a), dateModified: publishedOf(a), ...(a.thumbnail ? { image: abs(a.thumbnail) } : {}),
            mainEntityOfPage: abs(articlePath(a)),
            ...(isHowTo ? { totalTime: "PT15M", step: a.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.body, url: `${abs(articlePath(a))}#step-${i + 1}` })) } : {}) },
          { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
            { "@type": "ListItem", position: 2, name: hub?.name || "Guides", item: abs(`/${HUB_OF_CATEGORY[a.category]}/`) },
            { "@type": "ListItem", position: 3, name: a.title, item: abs(articlePath(a)) },
          ] },
        ],
      }} />
    </div>
  );
}

export default async function CatchAll({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const r = resolve(slug);
  if (!r) notFound();
  switch (r.kind) {
    case "hub": return <HubPage hubSlug={r.hub.slug} />;
    case "article": return <ArticlePage a={r.article} />;
    case "howtosub": {
      const list = articles.filter((a) => r.sub.cats.includes(a.category));
      return (
        <div className="wrap py-12">
          <Breadcrumbs items={[["How-to Guides", "/how-to/"], [r.sub.name, r.path]]} />
          <h1 className="font-display font-bold text-4xl md:text-6xl mt-4">{r.sub.name}</h1>
          <p className="muted text-lg mt-4 max-w-3xl">{r.sub.intro}</p>
          <HeroImg seed={r.sub.slug} article={list[0]} />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">{list.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
        </div>
      );
    }
    case "category": {
      const hub = HUB_OF_CATEGORY[r.category.slug];
      const list = articlesInCategory(r.category.slug);
      return (
        <div className="wrap py-12">
          <Breadcrumbs items={[[hubBySlug(hub)?.name || hub, `/${hub}/`], [r.category.name, r.path]]} />
          <h1 className="font-display font-bold text-4xl md:text-6xl mt-4">{r.category.name} Guides</h1>
          <p className="muted text-lg mt-4 max-w-3xl">{r.category.description}</p>
          <HeroImg seed={r.category.slug} article={list[0]} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {r.category.subcategories.map((s) => (
              <Link key={s.slug} href={`/${hub}/${r.category.slug}/${s.slug}/`} className="card p-5 block">
                <h2 className="font-display font-bold">{s.name}</h2><p className="muted text-sm mt-1">{s.description}</p>
                <p className="text-sm mt-3 font-semibold" style={{ color: "var(--blue)" }}>{articlesInSubcategory(r.category.slug, s.slug).length} guides</p>
              </Link>
            ))}
          </div>
          <section className="mt-12">
            <SectionHead eyebrow="Guides" title={`All ${r.category.name} guides`} />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{list.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
          </section>
        </div>
      );
    }
    case "subcategory": {
      const hub = HUB_OF_CATEGORY[r.category.slug];
      const list = articlesInSubcategory(r.category.slug, r.sub.slug);
      const fallback = articlesInCategory(r.category.slug).filter((a) => !list.includes(a)).slice(0, 3);
      return (
        <div className="wrap py-12">
          <Breadcrumbs items={[[hubBySlug(hub)?.name || hub, `/${hub}/`], [r.category.name, `/${hub}/${r.category.slug}/`], [r.sub.name, r.path]]} />
          <h1 className="font-display font-bold text-4xl md:text-6xl mt-4">{r.sub.name}</h1>
          <p className="muted text-lg mt-4 max-w-3xl">{r.sub.description} Part of our {r.category.name} coverage: {r.category.tagline.toLowerCase()}.</p>
          <HeroImg seed={r.sub.slug} article={list[0] || fallback[0]} />
          <div className="card p-6 mt-8 max-w-3xl">
            <h2 className="font-display font-bold text-xl">What you will learn here</h2>
            <ul className="mt-3 space-y-2">{r.sub.tasks.map((t) => <li key={t} className="flex gap-2"><span style={{ color: "var(--success)" }} aria-hidden="true">✓</span>{t}</li>)}</ul>
          </div>
          {list.length > 0 ? (
            <section className="mt-12"><SectionHead eyebrow="Guides" title={`${r.sub.name} guides`} />
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{list.map((a) => <ArticleCard key={a.slug} a={a} />)}</div></section>
          ) : (
            <section className="mt-12"><SectionHead eyebrow="Guides" title="Related guides while this topic grows" desc="Dedicated guides for this topic are in production. These related guides cover the closest tasks today." />
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{fallback.map((a) => <ArticleCard key={a.slug} a={a} />)}</div></section>
          )}
          <div className="mt-10 flex flex-wrap gap-2">
            {r.category.subcategories.filter((s) => s.slug !== r.sub.slug).map((s) => (
              <Link key={s.slug} href={`/${hub}/${r.category.slug}/${s.slug}/`} className="chip">{s.name}</Link>
            ))}
          </div>
        </div>
      );
    }
    case "tools":
      return (
        <div className="wrap py-12">
          <Breadcrumbs items={[["Free Tools", "/tools/"]]} />
          <h1 className="font-display font-bold text-4xl md:text-6xl mt-4">Free Online Tools</h1>
          <p className="muted text-lg mt-4 max-w-3xl">Every tool runs entirely in your browser. Nothing you type is uploaded, stored or tracked. No account, no limits.</p>
          <HeroImg seed="tools" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
            {tools.map((t) => <Link key={t.slug} href={`/tools/${t.slug}/`} className="card p-5 block">
              <h2 className="font-display font-bold text-lg">{t.name}</h2><p className="muted text-sm mt-1">{t.desc}</p></Link>)}
          </div>
        </div>
      );
    case "tool": {
      const others = tools.filter((t) => t.slug !== r.tool.slug).slice(0, 6);
      return (
        <div className="wrap py-12">
          <Breadcrumbs items={[["Free Tools", "/tools/"], [r.tool.name, r.path]]} />
          <h1 className="font-display font-bold text-4xl md:text-5xl mt-4">{r.tool.name}</h1>
          <p className="muted text-lg mt-3 max-w-3xl">{r.tool.desc}</p>
          <HeroImg seed={r.tool.slug} />
          <div className="mt-8 max-w-3xl"><ToolWidget slug={r.tool.slug} /></div>
          <section className="mt-12">
            <SectionHead eyebrow="More tools" title="Other free tools" />
            <div className="flex flex-wrap gap-2">{others.map((t) => <Link key={t.slug} href={`/tools/${t.slug}/`} className="chip !py-2 !px-4">{t.name}</Link>)}</div>
          </section>
          <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: r.tool.name, description: r.tool.desc, applicationCategory: "UtilitiesApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, url: abs(r.path) }} />
        </div>
      );
    }
    case "glossary":
      return (
        <div className="wrap py-12">
          <Breadcrumbs items={[["Glossary", "/glossary/"]]} />
          <h1 className="font-display font-bold text-4xl md:text-6xl mt-4">Technology Glossary</h1>
          <p className="muted text-lg mt-4 max-w-3xl">Plain-English definitions with examples and related terms. {glossary.length} terms and growing.</p>
          <HeroImg seed="glossary" />
          <div className="mt-8"><GlossarySearch /></div>
        </div>
      );
    case "term": {
      const relatedTerms = r.term.related.map((name) => glossary.find((g) => g.term === name)).filter(Boolean);
      const relGuides = articles.filter((a) => (a.title + a.excerpt).toLowerCase().includes(r.term.term.toLowerCase().split(" ")[0])).slice(0, 3);
      return (
        <div className="wrap py-12 max-w-4xl">
          <Breadcrumbs items={[["Glossary", "/glossary/"], [r.term.term, r.path]]} />
          <h1 className="font-display font-bold text-4xl md:text-6xl mt-4">What Is {r.term.term}?</h1>
          <HeroImg seed={r.term.slug} article={relGuides[0]} />
          <div className="card p-6 mt-7" style={{ borderColor: "var(--blue)" }}>
            <p className="eyebrow">Simple definition</p>
            <p className="text-lg mt-2">{r.term.short}</p>
          </div>
          <h2 className="font-display font-bold text-2xl mt-10">In more detail</h2>
          <p className="mt-3">{r.term.detail}</p>
          <h2 className="font-display font-bold text-2xl mt-10">Example</h2>
          <p className="mt-3">{r.term.example}</p>
          {relatedTerms.length > 0 && (<>
            <h2 className="font-display font-bold text-2xl mt-10">Related terms</h2>
            <div className="flex flex-wrap gap-2 mt-3">{relatedTerms.map((g) => g && <Link key={g.slug} href={`/glossary/${g.slug}/`} className="chip !py-2 !px-4">{g.term}</Link>)}</div>
          </>)}
          {relGuides.length > 0 && (
            <section className="mt-12"><SectionHead eyebrow="Related tutorials" title="See it in practice" />
              <div className="grid md:grid-cols-2 gap-4">{relGuides.map((a) => <ArticleCard key={a.slug} a={a} />)}</div></section>
          )}
          <JsonLd data={{ "@context": "https://schema.org", "@type": "DefinedTerm", name: r.term.term, description: r.term.short, url: abs(r.path), inDefinedTermSet: abs("/glossary/") }} />
        </div>
      );
    }
    case "paths":
      return (
        <div className="wrap py-12">
          <Breadcrumbs items={[["Learning Paths", "/learning-paths/"]]} />
          <h1 className="font-display font-bold text-4xl md:text-6xl mt-4">Learning Paths</h1>
          <p className="muted text-lg mt-4 max-w-3xl">Structured sequences of real guides with clear objectives. Progress is tracked locally on your device until accounts are connected.</p>
          <HeroImg seed="learning-paths" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
            {learningPaths.map((p) => <Link key={p.slug} href={`/learning-paths/${p.slug}/`} className="card p-5 block">
              <span className="chip">{p.level}</span>
              <h2 className="font-display font-bold text-lg mt-3">{p.name}</h2>
              <p className="muted text-sm mt-1">{p.desc}</p>
              <p className="text-sm mt-3 font-semibold" style={{ color: "var(--blue)" }}>{p.lessons.length} lessons</p></Link>)}
          </div>
        </div>
      );
    case "path": {
      const lessons = r.pathObj.lessons.map(articleBySlug).filter(Boolean) as Article[];
      return (
        <div className="wrap py-12 max-w-4xl">
          <Breadcrumbs items={[["Learning Paths", "/learning-paths/"], [r.pathObj.name, r.path]]} />
          <span className="chip mt-4">{r.pathObj.level}</span>
          <h1 className="font-display font-bold text-4xl md:text-6xl mt-3">{r.pathObj.name}</h1>
          <p className="muted text-lg mt-4">{r.pathObj.desc}</p>
          <HeroImg seed={r.pathObj.slug} article={lessons[0]} />
          <div className="card p-6 mt-8">
            <h2 className="font-display font-bold text-xl">What you will be able to do</h2>
            <ul className="mt-3 space-y-2">{r.pathObj.objectives.map((o) => <li key={o} className="flex gap-2"><span style={{ color: "var(--success)" }} aria-hidden="true">✓</span>{o}</li>)}</ul>
            <div className="mt-6"><PathProgress slug={r.pathObj.slug} total={lessons.length} /></div>
          </div>
          <ol className="mt-10 space-y-4">
            {lessons.map((a, i) => (
              <li key={a.slug} className="card p-5 flex gap-4">
                <span className="step-num" aria-hidden="true">{i + 1}</span>
                <div>
                  <h2 className="font-display font-bold text-lg"><Link className="hover:underline" href={articlePath(a)}>{a.title}</Link></h2>
                  <p className="muted text-sm mt-1">{a.excerpt}</p>
                  <p className="muted text-sm mt-2">{a.difficulty} · {readingMinutes(a)} min read · {a.time}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      );
    }
    case "assistant":
      return (
        <div className="wrap py-12 max-w-4xl">
          <Breadcrumbs items={[["Site Assistant", "/assistant/"]]} />
          <h1 className="font-display font-bold text-4xl md:text-6xl mt-4">Site Assistant</h1>
          <p className="muted text-lg mt-4">Ask in plain words. Answers come from our published guides with links, or an honest uncertain when we have not covered it.</p>
          <HeroImg seed="assistant" />
          <div className="mt-8"><AssistantClient /></div>
        </div>
      );
    case "static":
      return (
        <div className="wrap py-12 max-w-3xl">
          <Breadcrumbs items={[[r.page.title, r.path]]} />
          <h1 className="font-display font-bold text-4xl md:text-6xl mt-4">{r.page.title}</h1>
          <p className="muted mt-3">Last updated 26 Dec 2026.</p>
          <HeroImg seed={r.page.title} />
          {r.page.body.map(([h, p]) => (
            <section key={h} className="mt-9">
              <h2 className="font-display font-bold text-2xl">{h}</h2>
              <p className="mt-2">{p}</p>
            </section>
          ))}
        </div>
      );
  }
}
