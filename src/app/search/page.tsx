import type { Metadata } from "next";
import { SearchClient } from "@/components/interactive";
import { Breadcrumbs } from "@/components/ui";
import { popularSearches } from "@/lib/content";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Search Guides, Tools and Glossary",
  description: "Search step-by-step tech guides by problem, device, software or error message, with category, type and difficulty filters.",
  alternates: { canonical: "/search/" },
  robots: { index: false, follow: true },
};

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  return (
    <div className="wrap py-12">
      <Breadcrumbs items={[["Search", "/search/"]]} />
      <h1 className="font-display font-bold text-4xl md:text-6xl mt-4">Search</h1>
      <div className="flex flex-wrap gap-2 mt-5">
        {popularSearches.map((s) => <Link key={s} href={`/search/?q=${encodeURIComponent(s)}`} className="chip">{s}</Link>)}
      </div>
      <div className="mt-8"><SearchClient initial={q || ""} /></div>
    </div>
  );
}
