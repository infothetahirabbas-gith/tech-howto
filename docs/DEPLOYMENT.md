# Deployment and Recovery

## Deploy
Vercel project `tech-howto` (framework Next.js, deployment protection off).
Production deploys upload the repository files and build with `npm run build`.
Environment variables come from `.env.example`; set real values only in Vercel
project settings, never in the repo.
## Verify
Plain production URL must return HTTP 200 logged out with hero text. Then check
a hub, an article, tools, glossary, admin, sitemap, robots and favicon.
Run `npm run qa` for the full sitemap crawl.
## Backup and recovery
Source of truth is the Git repository plus the structured content layer.
Database backups start when PostgreSQL is provisioned: enable provider backups
and test a restore before relying on them. Content exports are the JSON files in
`src/lib/data`. Rollback on Vercel: promote the previous production deployment.
