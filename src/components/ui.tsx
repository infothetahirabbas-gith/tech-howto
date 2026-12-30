import Link from "next/link";
import type { Article } from "@/lib/content";
import { articlePath, articleType, categoryBySlug, readingMinutes } from "@/lib/content";

export function Breadcrumbs({ items }: { items: [string, string][] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm muted flex flex-wrap items-center gap-1.5">
      <Link href="/" className="hover:underline">Home</Link>
      {items.map(([label, href], i) => (
        <span key={href + label} className="flex items-center gap-1.5">
          <span aria-hidden="true">/</span>
          {i === items.length - 1 ? <span aria-current="page" style={{ color: "var(--text)" }}>{label}</span>
            : <Link href={href} className="hover:underline">{label}</Link>}
        </span>
      ))}
    </nav>
  );
}

export function ArticleCard({ a }: { a: Article }) {
  const cat = categoryBySlug(a.category);
  return (
    <article className="card p-5 flex flex-col h-full">
      {a.thumbnail && (
        <Link href={articlePath(a)} className="block -mx-5 -mt-5 mb-4 overflow-hidden" style={{ borderRadius: "14px 14px 0 0" }}>
          <img src={a.thumbnail} alt={a.thumbnailAlt || a.title} width={1200} height={630} loading="lazy" className="w-full h-auto block" />
        </Link>
      )}
      <div className="flex flex-wrap gap-2">
        <span className="chip" style={{ color: "var(--violet)", fontWeight: 600 }}>{cat?.name || a.category}</span>
        <span className="chip">{articleType(a)}</span>
        <span className="chip">{a.difficulty}</span>
      </div>
      <h3 className="font-display font-bold text-lg mt-3">
        <Link href={articlePath(a)} className="hover:underline">{a.title}</Link>
      </h3>
      <p className="muted text-sm mt-2 flex-1">{a.excerpt}</p>
      <p className="muted text-sm mt-4">{readingMinutes(a)} min read · {a.time}</p>
    </article>
  );
}

export function SectionHead({ eyebrow, title, desc, href, linkLabel }: { eyebrow: string; title: string; desc?: string; href?: string; linkLabel?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="font-display font-bold text-3xl md:text-4xl mt-2">{title}</h2>
        {desc && <p className="muted mt-2">{desc}</p>}
      </div>
      {href && <Link href={href} className="btn btn-ghost !py-2.5">{linkLabel || "View all"}</Link>}
    </div>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
