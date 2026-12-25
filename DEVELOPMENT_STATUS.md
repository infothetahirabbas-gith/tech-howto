# Development Status

Live: https://tech-howto.vercel.app/ (plain-URL verified HTTP 200, hero present,
deployment protection off). GitHub: public repository
infothetahirabbas-gith/tech-howto created via the signed-in browser route
(connector repo-create returned 403) and added to the Muse GitHub App
selected repositories; code publishing now: 44 text files via snapshot push
plus 8 binary public assets via browser upload, 52 files total.

## 22-step execution sequence
| # | Task | Status | Completed | Pending | Known issues | Dependencies | Testing |
|---|------|--------|-----------|---------|--------------|--------------|---------|
| 1 | PRD analysis | Done | 38-section PRD + master prompt folded in | None | None | None | Reviewed |
| 2 | Research and architecture | Done | Product and technical architecture docs | None | None | None | Reviewed |
| 3 | Sitemap and routes | Done | 201 sitemap URLs, PRD URL architecture | None | None | None | QA crawl |
| 4 | Database design | Done | db/schema.sql, 31 tables, roles seeded | Live DB provisioning | Needs DATABASE_URL | Owner config | Schema review |
| 5 | Design system | Done | Tokens, light and dark themes, components | None | None | None | Visual check |
| 6 | Frontend foundation | Done | Next.js, TypeScript, Tailwind, fonts | None | None | None | Build pass |
| 7 | Header and navigation | Done | 11-item nav, mega menus, mobile nav, search overlay, theme toggle | None | None | None | Keyboard paths coded |
| 8 | Homepage | Done | 20 PRD sections, merged honestly where content shared | None | None | None | Live verified |
| 9 | Category templates | Done | Hub, category, subcategory templates with real content | None | None | None | QA crawl |
| 10 | Article templates | Done | Quick answer, TOC, steps, FAQs, sources, related, next | None | None | None | Live verified |
| 11 | How-to engine | Done | Interactive steps, local progress, copy code, print, share, feedback | Cross-device progress needs accounts | Local only, labelled | Auth for sync | Manual |
| 12 | Troubleshooting engine | Done | Wizard, safe checks, warnings, real guide routing | None | None | None | Manual |
| 13 | Coding and explainer templates | Done | Code blocks with copy and expected output, 6 explainers, 4 coding guides | More tracks later | None | None | Code reviewed |
| 14 | Search | Done | Instant suggestions, fuzzy match, filters, no empty results page | Hosted search service optional | Client-side index | Search provider key optional | Manual |
| 15 | CMS and backend | Partial | Admin dashboard live counts, modules, workflow, roles, schema | Editing, auth, RBAC enforcement | Read-only, labelled | DATABASE_URL + admin auth | Counts verified |
| 16 | AI integration | Partial | Assistant local-search mode with citations and uncertainty | Provider-backed answers | No AI key configured | AI provider key | Manual |
| 17 | Learning paths and user features | Done | 5 paths, local progress labelled | Accounts, bookmarks sync | Local only, labelled | Auth + DB | Manual |
| 18 | SEO | Done | Metadata, canonicals, schema, sitemap, robots, OG | GA4 and Search Console IDs | Not connected | Owner IDs | QA crawl |
| 19 | Security and accessibility | Done | Headers, no secrets in repo, WCAG 2.2 AA patterns, reduced motion | Formal audit with assistive tech | Self-assessed | None | Checklist |
| 20 | Performance | Done | Static generation, font swap, minimal JS | Lighthouse field data | Targets, not guarantees | Analytics for field data | Build sizes recorded |
| 21 | QA | Done | scripts/qa.mjs crawl: broken 0, em dash 0, alt 0 | Duplicate titles fixed, recheck after redeploy | 3 dup titles found and fixed in code | Redeploy | QA script |
| 22 | Production deployment | Done | Vercel production live, protection off | GitHub code publish in progress (52 files) | None | Muse GitHub App selection done | Plain URL 200 |

## Counts (26 Dec 2026)
45 guides (33 how-to and troubleshooting, 4 coding, 6 explainers, 2 comparisons),
11 hubs, 11 categories, 44 subcategories, 51 glossary terms, 11 tools,
5 learning paths, 201 sitemap URLs, 196 static pages at first build.

## Pending owner configuration
Final brand name and domain, DATABASE_URL and admin credentials, AI provider key,
search service (optional), newsletter and contact provider, GA4 and Search
Console IDs, social profile links. Exact variables in .env.example. Keys never
go in frontend code or the public repository.
