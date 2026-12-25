import type { Metadata } from "next";
import Link from "next/link";
import { articles, categories, hubs, tools, glossary, learningPaths } from "@/lib/content";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Content management dashboard for Tech / How-to.",
  robots: { index: false, follow: false },
};

const MODULES = ["Articles", "Categories", "Authors", "Reviews", "Comparisons", "Glossary", "Learning Paths", "Media", "SEO", "Redirects", "Newsletter", "Feedback", "Audit Log"];
const WORKFLOW = ["Idea", "Research", "Outline", "Draft", "Technical Verification", "Editorial Review", "SEO and Accessibility Review", "Publish", "Monitor", "Update"];
const ROLES = ["Super Admin", "Administrator", "Editor-in-Chief", "Managing Editor", "Author", "Technical Reviewer", "SEO Editor", "Contributor"];

export default function Admin() {
  const subcats = categories.reduce((n, c) => n + c.subcategories.length, 0);
  const stats: [string, number][] = [
    ["Published guides", articles.length], ["Hubs", hubs.length], ["Categories", categories.length],
    ["Subcategories", subcats], ["Glossary terms", glossary.length], ["Tools", tools.length],
    ["Learning paths", learningPaths.length],
  ];
  return (
    <div className="wrap py-12">
      <p className="eyebrow">Admin</p>
      <h1 className="font-display font-bold text-4xl md:text-5xl mt-2">Content Dashboard</h1>
      <div className="card p-5 mt-6" style={{ borderColor: "var(--warning)" }}>
        <p><strong>Read-only mode.</strong> Counts below are live from the structured content layer. Editing, accounts and role enforcement activate when DATABASE_URL and admin authentication are configured. No fake login is offered until then.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {stats.map(([k, v]) => (
          <div key={k} className="card p-5 text-center">
            <p className="font-display font-bold text-4xl">{v}</p>
            <p className="muted text-sm mt-1">{k}</p>
          </div>
        ))}
      </div>
      <section className="mt-12">
        <h2 className="font-display font-bold text-2xl">Modules</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {MODULES.map((m) => (
            <div key={m} className="card p-5">
              <h3 className="font-display font-bold">{m}</h3>
              <p className="muted text-sm mt-1">Read-only until database and auth are configured.</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-12 grid lg:grid-cols-2 gap-8">
        <div className="card p-6">
          <h2 className="font-display font-bold text-2xl">Editorial workflow</h2>
          <ol className="mt-4 space-y-2">
            {WORKFLOW.map((w, i) => <li key={w} className="flex gap-3"><span className="step-num !w-7 !h-7 text-sm" aria-hidden="true">{i + 1}</span>{w}</li>)}
          </ol>
        </div>
        <div className="card p-6">
          <h2 className="font-display font-bold text-2xl">Roles</h2>
          <div className="flex flex-wrap gap-2 mt-4">{ROLES.map((r) => <span key={r} className="chip !py-2 !px-3">{r}</span>)}</div>
          <p className="muted text-sm mt-4">Roles are defined in the database schema and enforced server-side once authentication is connected. See the repository docs for setup.</p>
          <div className="flex flex-wrap gap-2 mt-5">
            <Link className="chip" href="/how-to/">View published guides</Link>
            <Link className="chip" href="/sitemap.xml">Sitemap</Link>
            <Link className="chip" href="/editorial-policy/">Editorial policy</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
