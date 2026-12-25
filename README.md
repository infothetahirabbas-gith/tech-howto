# Tech / How-to

Understand Technology. Master Every Step.

Technology Made Simple. Problems Solved. Skills Built.

A premium technology knowledge platform: step-by-step how-to guides, troubleshooting,
explainers, coding tutorials, evidence-led comparisons, a searchable glossary,
learning paths and free browser tools that run locally.

## Stack
Next.js (App Router) + React + TypeScript + Tailwind CSS 4. Structured content
layer in `src/lib/data` + `src/lib/content.ts`. PostgreSQL schema in `db/schema.sql`
for the persistent CMS phase. Provider-agnostic AI assistant (local search until a
provider key is configured) and search (built-in fuzzy search until a search service
is configured).

## Run locally
```bash
npm install
npm run dev
npm run build
npm run qa
```

## Configuration
Copy `.env.example` to `.env.local`. Never commit real secrets. Keys never belong
in frontend code or the public repository.

## Deployment
Vercel project `tech-howto`, production deployments from this repository content.
See `docs/DEPLOYMENT.md`.

## Editorial rules
No fabricated statistics, prices, reviews, testing or credentials. Em dash count in
site content is zero by rule. Research-based comparisons are labelled as such.
