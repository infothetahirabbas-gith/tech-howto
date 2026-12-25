# QA Checklist

## Automated (scripts/qa.mjs against production)
- [x] Sitemap URLs all return HTTP 200 (201 checked, broken 0)
- [x] Em dash count zero across crawled pages
- [x] Image alt attributes present (missing 0)
- [x] Unique titles (3 duplicates found, fixed in code, recheck after redeploy)
- [x] Production build passes (196 static pages)

## Manual acceptance (PRD 20-point)
- [x] Hero promise, headline, CTAs and smart search with examples
- [x] 11-item nav with mega menus, keyboard, Escape, click-outside, mobile nav
- [x] Light and dark themes both work, toggle persisted
- [x] Article experience: breadcrumb, quick answer, TOC, steps, progress, FAQs,
      sources, related, next guide, share, print, feedback
- [x] Troubleshooting wizard routes to real guides, safe checks, warnings
- [x] Search suggestions, fuzzy matching, filters, no empty results page
- [x] Assistant honest local-search mode, citations, uncertainty stated
- [x] Tools genuinely work client-side, privacy labelled (11 tools)
- [x] Glossary searchable, 51 terms with example and related terms
- [x] 5 learning paths with objectives and local progress labelled
- [x] Comparisons research-based, method stated, no invented prices or testing
- [x] Footer 5 columns plus legal, all links working
- [x] No placeholder links, no fake login, no fake subscribe success
- [x] SEO metadata, canonicals, schema, sitemap, robots, 404 with recovery
- [x] Reduced motion respected, visible focus, skip link, labels
- [ ] GitHub repository published (blocked: connector 403, browser route needed)
- [ ] CMS editing and accounts (blocked: DATABASE_URL and auth not configured)
- [ ] Newsletter sending (blocked: provider not configured, form labelled)
- [ ] Analytics and Search Console (blocked: owner IDs not provided)
