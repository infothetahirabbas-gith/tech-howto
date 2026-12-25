# Database Schema

PostgreSQL schema in `db/schema.sql`, Prisma-ready. Entities: users, roles,
user_roles, authors, categories, subcategories, articles, article_versions,
content_blocks, tutorials, tutorial_steps, code_snippets, images, sources, tags,
article_tags, collections, learning_paths, lessons, user_progress, bookmarks,
reviews, products, comparisons, faqs, feedback, newsletter_subscribers,
search_logs, redirects, seo_metadata, audit_logs.
Conventions: UUID primary keys, unique slugs, foreign keys with cascade rules,
created_at/updated_at timestamps, indexes on slugs, category ids, status and
published dates. Migrations: apply `db/schema.sql` as migration 0001 in a fresh
database; future changes ship as numbered migration files, never edits in place.
Until DATABASE_URL is configured, the structured content layer is authoritative
and the admin dashboard is read-only.
