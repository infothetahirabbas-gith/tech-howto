# Technical Architecture

Next.js App Router, React, TypeScript, Tailwind CSS 4. Static generation for all
content routes; search is client-side over the structured content layer with
fuzzy matching. Tools run entirely in the browser. Content blocks are structured
data, not hardcoded in one component.
Backend phase: PostgreSQL (schema in db/schema.sql), Prisma-ready, server-enforced
RBAC with roles Super Admin, Administrator, Editor-in-Chief, Managing Editor,
Author, Technical Reviewer, SEO Editor, Contributor. Editorial workflow: idea,
research, outline, draft, technical verification, editorial review, SEO and
accessibility review, publish, monitor, update.
AI assistant: grounded retrieval over published content with citations and
uncertainty labelling; rate limiting, abuse controls and privacy rules defined
before any provider key is connected; never executes user commands. Local-search
mode until then.
Analytics: privacy-conscious event architecture, no unnecessary personal data,
inactive until provider IDs are configured.
Security: secrets only in environment variables, never in frontend or repo;
security headers set in next.config; defensive security content only.
