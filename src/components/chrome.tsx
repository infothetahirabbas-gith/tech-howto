"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { hubs, articles, articlePath, tools, learningPaths, popularSearches } from "@/lib/content";

export function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Tech / How-to logo">
      <rect x="2" y="2" width="44" height="44" rx="11" fill="#0A1020" stroke="#2563EB" strokeWidth="2" />
      <path d="M13 16 L22 24 L13 32" fill="none" stroke="#7C5CFC" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M25 33 H36" stroke="#2FBF7F" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

const NAV: { label: string; href: string; hub?: string }[] = [
  { label: "Home", href: "/" },
  { label: "How-to", href: "/how-to/", hub: "how-to" },
  { label: "Computers", href: "/computers/", hub: "computers" },
  { label: "Mobile", href: "/mobile/", hub: "mobile" },
  { label: "Software & Apps", href: "/software-apps/", hub: "software-apps" },
  { label: "Internet & Networking", href: "/internet-networking/", hub: "internet-networking" },
  { label: "AI & Technology", href: "/ai-technology/", hub: "ai-technology" },
  { label: "Coding & Development", href: "/coding-development/", hub: "coding-development" },
  { label: "Security & Privacy", href: "/security-privacy/", hub: "security-privacy" },
  { label: "Reviews & Comparisons", href: "/comparisons/", hub: "comparisons" },
  { label: "Resources", href: "/resources/", hub: "resources" },
];

function ThemeToggle() {
  const [theme, setTheme] = useState("dark");
  useEffect(() => { setTheme(document.documentElement.dataset.theme || "dark"); }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("th-theme", next); } catch {}
    setTheme(next);
  };
  return (
    <button onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className="p-2 rounded-lg border" style={{ borderColor: "var(--border)" }}>
      {theme === "dark" ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" /></svg>
      )}
    </button>
  );
}

function SearchOverlay({ open, close }: { open: boolean; close: () => void }) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { if (open) { setQ(""); setTimeout(() => inputRef.current?.focus(), 50); } }, [open ]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);
  if (!open) return null;
  const results = q.trim().length < 2 ? [] : articles.filter((a) =>
    (a.title + " " + a.excerpt + " " + a.category).toLowerCase().includes(q.toLowerCase())).slice(0, 7);
  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center pt-24 px-4" role="dialog" aria-modal="true" aria-label="Search guides">
      <button aria-label="Close search" className="absolute inset-0" style={{ background: "rgba(4,8,18,.66)" }} onClick={close} />
      <div className="relative w-full max-w-xl card p-5 rise" style={{ boxShadow: "var(--shadow)" }}>
        <label htmlFor="overlay-search" className="font-display font-bold text-lg">What do you need help with today?</label>
        <input id="overlay-search" ref={inputRef} className="input mt-3" placeholder="Try: fix slow Windows, clear cache, learn JavaScript"
          value={q} onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && q.trim()) window.location.href = `/search/?q=${encodeURIComponent(q.trim())}`; }} />
        {results.length > 0 && (
          <ul className="mt-4 space-y-1">
            {results.map((a) => (
              <li key={a.slug}><Link href={articlePath(a)} onClick={close} className="block px-3 py-2 rounded-lg hover:opacity-80" style={{ background: "var(--surface2)" }}>
                <span className="font-semibold">{a.title}</span><span className="muted text-sm block">{a.excerpt}</span></Link></li>
            ))}
          </ul>
        )}
        {q.trim().length >= 2 && results.length === 0 && <p className="muted mt-4 text-sm">No instant matches. Press Enter for full search with filters.</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          {popularSearches.slice(0, 5).map((p) => (
            <Link key={p} href={`/search/?q=${encodeURIComponent(p)}`} onClick={close} className="chip">{p}</Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [openHub, setOpenHub] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpenHub(null); setMobile(false); } };
    const onClick = (e: MouseEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenHub(null); };
    window.addEventListener("keydown", onKey); window.addEventListener("click", onClick);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("click", onClick); };
  }, []);
  return (
    <header className="sticky top-0 z-[70] border-b backdrop-blur" style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--bg) 88%, transparent)" }}>
      <div className="wrap flex items-center gap-3 py-3">
        <Link href="/" className="flex items-center gap-2.5 font-display font-bold text-lg shrink-0" aria-label="Tech / How-to home">
          <Logo /> <span>Tech <span style={{ color: "var(--violet)" }}>/</span> How-to</span>
        </Link>
        <nav ref={navRef} aria-label="Main navigation" className="hidden xl:flex items-center gap-0.5 ml-4 flex-1">
          {NAV.map((item) => {
            const hub = hubs.find((h) => h.slug === item.hub);
            return (
              <div key={item.label} className="relative" onMouseEnter={() => setOpenHub(item.hub || null)} onMouseLeave={() => setOpenHub(null)}>
                <Link href={item.href} aria-haspopup={hub ? "true" : undefined} aria-expanded={hub ? openHub === item.hub : undefined}
                  onFocus={() => setOpenHub(item.hub || null)}
                  className="px-2.5 py-2 rounded-lg text-[0.86rem] font-medium whitespace-nowrap hover:opacity-80">
                  {item.label}
                </Link>
                {hub && (
                  <div className={`mega absolute left-0 top-full pt-2 w-[520px] max-w-[90vw] ${openHub === item.hub ? "mega-open" : ""}`}>
                    <div className="card p-5 grid grid-cols-2 gap-5" style={{ boxShadow: "var(--shadow)" }}>
                      <div>
                        <p className="eyebrow">{hub.name}</p>
                        <p className="muted text-sm mt-1">{hub.tagline}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {hub.taxonomy.slice(0, 8).map((t) => (
                            <Link key={t} href={`/search/?q=${encodeURIComponent(t)}`} className="chip">{t}</Link>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="eyebrow">Start here</p>
                        <ul className="mt-2 space-y-1.5 text-sm">
                          {articles.filter((a) => hub.categories.includes(a.category)).slice(0, 4).map((a) => (
                            <li key={a.slug}><Link className="hover:underline font-medium" href={articlePath(a)}>{a.title}</Link></li>
                          ))}
                          {hub.categories.length === 0 && <li><Link className="hover:underline font-medium" href="/comparisons/">Browse comparisons</Link></li>}
                        </ul>
                        <Link href={item.href} className="inline-block mt-3 text-sm font-semibold" style={{ color: "var(--blue)" }}>View all {hub.name} guides</Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <div className="flex items-center gap-2 ml-auto">
          <button onClick={() => setSearch(true)} aria-label="Open search" className="p-2 rounded-lg border" style={{ borderColor: "var(--border)" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
          </button>
          <ThemeToggle />
          <Link href="/admin/" className="hidden md:inline-flex px-3 py-2 rounded-lg border text-sm font-medium" style={{ borderColor: "var(--border)" }}>Account</Link>
          <button className="xl:hidden p-2 rounded-lg border" style={{ borderColor: "var(--border)" }} aria-label="Open menu" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </div>
      </div>
      {mobile && (
        <nav aria-label="Mobile navigation" className="xl:hidden border-t" style={{ borderColor: "var(--border)" }}>
          <div className="wrap py-4 grid sm:grid-cols-2 gap-1">
            {NAV.map((item) => (
              <Link key={item.label} href={item.href} onClick={() => setMobile(false)} className="px-3 py-2.5 rounded-lg font-medium" style={{ background: "var(--surface)" }}>{item.label}</Link>
            ))}
            <Link href="/troubleshooting/" onClick={() => setMobile(false)} className="px-3 py-2.5 rounded-lg font-medium" style={{ background: "var(--surface)" }}>Troubleshooting Wizard</Link>
            <Link href="/tools/" onClick={() => setMobile(false)} className="px-3 py-2.5 rounded-lg font-medium" style={{ background: "var(--surface)" }}>Free Tools</Link>
            <Link href="/glossary/" onClick={() => setMobile(false)} className="px-3 py-2.5 rounded-lg font-medium" style={{ background: "var(--surface)" }}>Glossary</Link>
            <Link href="/learning-paths/" onClick={() => setMobile(false)} className="px-3 py-2.5 rounded-lg font-medium" style={{ background: "var(--surface)" }}>Learning Paths</Link>
          </div>
        </nav>
      )}
      <SearchOverlay open={search} close={() => setSearch(false)} />
    </header>
  );
}

export function Footer() {
  const cols: { title: string; links: [string, string][] }[] = [
    { title: "Explore", links: [["How-to Guides", "/how-to/"], ["Computers", "/computers/"], ["Mobile", "/mobile/"], ["Coding & Development", "/coding-development/"], ["AI & Technology", "/ai-technology/"], ["Troubleshooting", "/troubleshooting/"]] },
    { title: "Popular Topics", links: [["Speed Up Windows", "/computers/how-to-speed-up-windows/"], ["Fix Wi-Fi Dropping", "/internet-networking/how-to-fix-wifi-that-keeps-dropping/"], ["Clear Android Cache", "/mobile/how-to-clear-cache-android/"], ["Two-Factor Setup", "/security-privacy/how-to-set-up-two-factor-authentication/"], ["Learn JavaScript", "/coding-development/javascript-first-steps/"], ["Strong Passwords", "/security-privacy/how-to-create-strong-passwords/"]] },
    { title: "Resources", links: [["Free Tools", "/tools/"], ["Glossary", "/glossary/"], ["Learning Paths", "/learning-paths/"], ["AI Assistant", "/assistant/"], ["Search", "/search/"], ["Sitemap", "/sitemap.xml"]] },
    { title: "Company", links: [["About", "/about/"], ["Contact", "/contact/"], ["Editorial Policy", "/editorial-policy/"], ["Authors", "/authors/"], ["Corrections Policy", "/corrections-policy/"], ["Admin", "/admin/"]] },
  ];
  return (
    <footer className="border-t mt-20" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
      <div className="wrap py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-2.5 font-display font-bold text-lg"><Logo /> Tech / How-to</Link>
          <p className="muted text-sm mt-3 max-w-sm">{site.tagline} {site.description}</p>
          <p className="muted text-sm mt-4">Technology Made Simple. Problems Solved. Skills Built.</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {tools.slice(0, 3).map((t) => <Link key={t.slug} href={`/tools/${t.slug}/`} className="chip">{t.name}</Link>)}
            {learningPaths.slice(0, 2).map((p) => <Link key={p.slug} href={`/learning-paths/${p.slug}/`} className="chip">{p.name}</Link>)}
          </div>
        </div>
        {cols.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="font-display font-bold">{col.title}</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {col.links.map(([label, href]) => <li key={href + label}><Link className="muted hover:underline" href={href}>{label}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t" style={{ borderColor: "var(--border)" }}>
        <div className="wrap py-5 flex flex-wrap gap-x-6 gap-y-2 text-sm muted">
          <span>© 2026 {site.name}. All rights reserved.</span>
          <Link href="/privacy-policy/" className="hover:underline">Privacy Policy</Link>
          <Link href="/terms/" className="hover:underline">Terms of Use</Link>
          <Link href="/cookie-policy/" className="hover:underline">Cookie Policy</Link>
          <Link href="/accessibility/" className="hover:underline">Accessibility</Link>
          <Link href="/copyright/" className="hover:underline">Copyright</Link>
        </div>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"
      className="fixed bottom-6 right-6 z-[60] p-3 rounded-full text-white no-print" style={{ background: "var(--blue)", boxShadow: "var(--shadow)" }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
    </button>
  );
}
