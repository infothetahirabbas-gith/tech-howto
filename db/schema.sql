-- Tech / How-to PostgreSQL schema (migration 0001). Prisma-ready.
-- Apply to a fresh database. Future changes ship as new numbered migrations.
create extension if not exists pgcrypto;

create table roles (id uuid primary key default gen_random_uuid(), slug text unique not null, name text not null, permissions jsonb not null default '[]');
create table users (id uuid primary key default gen_random_uuid(), email text unique not null, password_hash text, display_name text, is_active boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table user_roles (user_id uuid references users(id) on delete cascade, role_id uuid references roles(id) on delete cascade, primary key (user_id, role_id));
create table authors (id uuid primary key default gen_random_uuid(), user_id uuid references users(id), slug text unique not null, name text not null, bio text, credentials text, avatar_url text, created_at timestamptz not null default now());
create table categories (id uuid primary key default gen_random_uuid(), slug text unique not null, name text not null, hub text not null, description text, sort_order int not null default 0);
create table subcategories (id uuid primary key default gen_random_uuid(), category_id uuid not null references categories(id) on delete cascade, slug text not null, name text not null, description text, unique (category_id, slug));
create table articles (id uuid primary key default gen_random_uuid(), slug text unique not null, title text not null, description text, type text not null, status text not null default 'draft', category_id uuid references categories(id), subcategory_id uuid references subcategories(id), author_id uuid references authors(id), difficulty text, estimated_minutes int, supported_platforms text[], version_note text, prerequisites text[], required_tools text[], safety_warnings text[], published_at timestamptz, updated_at timestamptz not null default now(), created_at timestamptz not null default now());
create index articles_status_published_idx on articles (status, published_at desc);
create index articles_category_idx on articles (category_id);
create table article_versions (id uuid primary key default gen_random_uuid(), article_id uuid not null references articles(id) on delete cascade, version int not null, snapshot jsonb not null, editor_id uuid references users(id), created_at timestamptz not null default now(), unique (article_id, version));
create table content_blocks (id uuid primary key default gen_random_uuid(), article_id uuid not null references articles(id) on delete cascade, sort_order int not null, block_type text not null, payload jsonb not null);
create index content_blocks_article_idx on content_blocks (article_id, sort_order);
create table tutorials (id uuid primary key default gen_random_uuid(), article_id uuid not null references articles(id) on delete cascade, quick_answer text, expected_outcome text);
create table tutorial_steps (id uuid primary key default gen_random_uuid(), tutorial_id uuid not null references tutorials(id) on delete cascade, sort_order int not null, heading text not null, explanation text, instruction text, expected_result text, warning text);
create table code_snippets (id uuid primary key default gen_random_uuid(), article_id uuid references articles(id) on delete cascade, language text not null, code text not null, expected_output text, version_requirement text);
create table images (id uuid primary key default gen_random_uuid(), url text not null, alt_text text not null, credit text, width int, height int, created_at timestamptz not null default now());
create table sources (id uuid primary key default gen_random_uuid(), article_id uuid not null references articles(id) on delete cascade, label text not null, url text not null, accessed_at date);
create table tags (id uuid primary key default gen_random_uuid(), slug text unique not null, name text not null);
create table article_tags (article_id uuid references articles(id) on delete cascade, tag_id uuid references tags(id) on delete cascade, primary key (article_id, tag_id));
create table collections (id uuid primary key default gen_random_uuid(), slug text unique not null, name text not null, description text);
create table learning_paths (id uuid primary key default gen_random_uuid(), slug text unique not null, name text not null, description text, level text, objectives text[]);
create table lessons (id uuid primary key default gen_random_uuid(), path_id uuid not null references learning_paths(id) on delete cascade, article_id uuid not null references articles(id), sort_order int not null, unique (path_id, sort_order));
create table user_progress (id uuid primary key default gen_random_uuid(), user_id uuid not null references users(id) on delete cascade, article_id uuid references articles(id), path_id uuid references learning_paths(id), completed_steps int[] not null default '{}', updated_at timestamptz not null default now());
create table bookmarks (user_id uuid references users(id) on delete cascade, article_id uuid references articles(id) on delete cascade, created_at timestamptz not null default now(), primary key (user_id, article_id));
create table products (id uuid primary key default gen_random_uuid(), slug text unique not null, name text not null, brand text, category text, documented_features jsonb);
create table reviews (id uuid primary key default gen_random_uuid(), article_id uuid not null references articles(id) on delete cascade, product_id uuid references products(id), method text not null check (method in ('hands-on','research-based')), verdict text, affiliate_disclosure boolean not null default false);
create table comparisons (id uuid primary key default gen_random_uuid(), article_id uuid not null references articles(id) on delete cascade, criteria jsonb not null, product_ids uuid[] not null);
create table faqs (id uuid primary key default gen_random_uuid(), article_id uuid references articles(id) on delete cascade, hub text, question text not null, answer text not null, sort_order int not null default 0);
create table feedback (id uuid primary key default gen_random_uuid(), article_id uuid references articles(id), helpful boolean, message text, created_at timestamptz not null default now());
create table newsletter_subscribers (id uuid primary key default gen_random_uuid(), email text unique not null, status text not null default 'pending', subscribed_at timestamptz, unsubscribed_at timestamptz);
create table search_logs (id uuid primary key default gen_random_uuid(), query text not null, results_count int, created_at timestamptz not null default now());
create table redirects (id uuid primary key default gen_random_uuid(), from_path text unique not null, to_path text not null, status_code int not null default 301);
create table seo_metadata (id uuid primary key default gen_random_uuid(), path text unique not null, title text, description text, canonical text, og_image text, noindex boolean not null default false);
create table audit_logs (id uuid primary key default gen_random_uuid(), user_id uuid references users(id), action text not null, entity text, entity_id uuid, detail jsonb, created_at timestamptz not null default now());
create index audit_logs_created_idx on audit_logs (created_at desc);

insert into roles (slug, name) values
 ('super-admin','Super Admin'),('administrator','Administrator'),('editor-in-chief','Editor-in-Chief'),
 ('managing-editor','Managing Editor'),('author','Author'),('technical-reviewer','Technical Reviewer'),
 ('seo-editor','SEO Editor'),('contributor','Contributor')
on conflict (slug) do nothing;
