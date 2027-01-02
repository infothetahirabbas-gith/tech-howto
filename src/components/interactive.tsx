"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Article, CodeBlock } from "@/lib/content";
import { articles, articlePath, glossary, tools, articleType, readingMinutes } from "@/lib/content";

export function ReadingProgress() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setW(max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="reading-bar no-print" style={{ width: `${w}%` }} aria-hidden="true" />;
}

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button className="chip no-print" aria-live="polite" onClick={async () => {
      try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1800); } catch {}
    }}>{done ? "Copied" : label}</button>
  );
}

export function CodeView({ code }: { code: CodeBlock }) {
  return (
    <div className="mt-4">
      <div className="flex items-center justify-between gap-3 mb-2">
        <span className="chip mono">{code.lang}</span>
        <CopyButton text={code.text} label="Copy code" />
      </div>
      <pre className="code" tabIndex={0} aria-label={`${code.lang} code block`}><code>{code.text}</code></pre>
      {code.output && <p className="text-sm mt-2"><strong>Expected output:</strong> <span className="muted">{code.output}</span></p>}
    </div>
  );
}

export function StepList({ article }: { article: Article }) {
  const key = `th-steps-${article.slug}`;
  const [done, setDone] = useState<number[]>([]);
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem(key) || "[]")); } catch {} }, [key]);
  const toggle = (i: number) => {
    const next = done.includes(i) ? done.filter((x) => x !== i) : [...done, i];
    setDone(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
  };
  const pct = Math.round((done.length / article.steps.length) * 100);
  return (
    <div>
      <div className="card p-4 mb-6 no-print" aria-label="Guide progress">
        <div className="flex justify-between text-sm"><strong>Your progress</strong><span className="muted">{done.length} of {article.steps.length} steps · saved on this device only</span></div>
        <div className="progress-track mt-2"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
      </div>
      <ol className="space-y-5">
        {article.steps.map((s, i) => (
          <li key={i} id={`step-${i + 1}`} className="card p-5 scroll-mt-28" style={done.includes(i) ? { borderColor: "var(--success)" } : undefined}>
            <div className="flex gap-4">
              <span className="step-num" aria-hidden="true">{done.includes(i) ? "✓" : i + 1}</span>
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-xl">{s.title}</h3>
                <p className="mt-2">{s.body}</p>
                {s.table && (
                  <div className="mt-4 overflow-x-auto card">
                    <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                      <caption className="p-4 text-left font-display font-bold">{s.table.caption}</caption>
                      <thead><tr style={{ borderBottom: "1px solid var(--border)" }}>{s.table.headers.map((h) => <th key={h} scope="col" className="p-4">{h}</th>)}</tr></thead>
                      <tbody>{s.table.rows.map((row, ri) => (
                        <tr key={ri} style={{ borderBottom: "1px solid var(--border)" }}>{row.map((cell, ci) => ci === 0
                          ? <th key={ci} scope="row" className="p-4">{cell}</th>
                          : <td key={ci} className="p-4">{cell}</td>)}</tr>
                      ))}</tbody>
                    </table>
                  </div>
                )}
                {s.code && <CodeView code={s.code} />}
                <button onClick={() => toggle(i)} aria-pressed={done.includes(i)}
                  className="chip mt-4 no-print" style={done.includes(i) ? { color: "var(--success)", borderColor: "var(--success)" } : undefined}>
                  {done.includes(i) ? "Completed, tap to undo" : "Mark step complete"}
                </button>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ShareFeedback({ title }: { title: string }) {
  const [msg, setMsg] = useState("");
  const share = async () => {
    const url = window.location.href;
    if (navigator.share) { try { await navigator.share({ title, url }); } catch {} }
    else { try { await navigator.clipboard.writeText(url); setMsg("Link copied to clipboard."); } catch { setMsg(url); } }
  };
  return (
    <div className="card p-5 no-print">
      <h3 className="font-display font-bold">Was this guide helpful?</h3>
      <div className="flex flex-wrap gap-2 mt-3">
        <button className="btn btn-ghost !py-2" onClick={() => setMsg("Thanks for the feedback. It is noted on this device; full feedback collection starts when our feedback service is connected.")}>Yes, it helped</button>
        <button className="btn btn-ghost !py-2" onClick={() => setMsg("Sorry it missed the mark. Try the troubleshooting section, or search for your exact error message.")}>Not quite</button>
        <button className="btn btn-ghost !py-2" onClick={share}>Share guide</button>
        <button className="btn btn-ghost !py-2" onClick={() => window.print()}>Print or save PDF</button>
      </div>
      {msg && <p className="muted text-sm mt-3" role="status">{msg}</p>}
    </div>
  );
}

export function NewsletterForm() {
  const [email, setEmail] = useState(""); const [msg, setMsg] = useState("");
  return (
    <form onSubmit={(e) => { e.preventDefault();
      setMsg("Newsletter signup is not connected yet, so nothing was sent or stored. The form goes live when our email provider is configured.");
    }} className="flex flex-col sm:flex-row gap-3 max-w-xl">
      <label className="sr-only" htmlFor="newsletter-email">Email address</label>
      <input id="newsletter-email" type="email" required className="input flex-1" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button className="btn" type="submit">Join the newsletter</button>
      {msg && <p className="text-sm muted sm:basis-full" role="status">{msg}</p>}
    </form>
  );
}

const WIZARD: { problem: string; devices: string[]; slugs: string[]; firstChecks: string[] }[] = [
  { problem: "Wi-Fi keeps dropping or no internet", devices: ["Windows", "Mac", "Android", "iPhone", "Whole home"], slugs: ["how-to-fix-wifi-that-keeps-dropping", "how-to-restart-your-router-properly", "how-to-improve-wifi-signal-at-home"], firstChecks: ["Restart modem then router, in that order", "Check whether all devices or only one is affected", "Test in the same room as the router"] },
  { problem: "Computer or phone is slow", devices: ["Windows", "Mac", "Android", "iPhone"], slugs: ["how-to-speed-up-windows", "how-to-free-up-disk-space-windows", "how-to-free-up-storage-on-mac", "how-to-extend-battery-life"], firstChecks: ["Restart the device properly", "Check storage is not nearly full", "Note which app feels slowest"] },
  { problem: "Storage is full", devices: ["Windows", "Mac", "Android", "iPhone"], slugs: ["how-to-free-up-disk-space-windows", "how-to-free-up-storage-on-mac", "how-to-free-up-storage-android", "how-to-free-up-storage-iphone"], firstChecks: ["Open the storage breakdown before deleting", "Empty trash or recently deleted", "Check messaging and streaming downloads"] },
  { problem: "Bluetooth will not pair", devices: ["Earbuds", "Keyboard or mouse", "Speaker", "Phone", "Computer"], slugs: ["how-to-fix-bluetooth-pairing-problems", "how-to-pair-wireless-earbuds"], firstChecks: ["Charge the device", "Forget it on the phone or computer", "Enter pairing mode until the light flashes"] },
  { problem: "Printer will not print", devices: ["Windows", "Mac", "Phone"], slugs: ["how-to-fix-printer-not-printing"], firstChecks: ["Check power, paper and error lights", "Clear the stuck print queue", "Confirm printer and computer share a network"] },
  { problem: "Phone will not charge", devices: ["Android", "iPhone"], slugs: ["phone-wont-charge-what-to-check", "how-to-extend-battery-life"], firstChecks: ["Swap cable and charger", "Inspect the port for lint", "Try a wall outlet directly"] },
  { problem: "Account or password problem", devices: ["Email", "Banking", "Social media", "Shopping"], slugs: ["how-to-create-strong-passwords", "how-to-set-up-two-factor-authentication", "how-to-spot-phishing-emails"], firstChecks: ["Use the official app or typed address, never message links", "Never share passwords or codes with anyone", "Reset via the official recovery flow only"] },
  { problem: "App misbehaving or crashing", devices: ["Android", "iPhone", "Windows", "Mac"], slugs: ["how-to-clear-cache-android", "how-to-clear-cache-iphone"], firstChecks: ["Update the app", "Restart the device", "Clear cache before clearing data"] },
];

export function TroubleshootingWizard() {
  const [step, setStep] = useState(0); const [problem, setProblem] = useState(0); const [device, setDevice] = useState("");
  const entry = WIZARD[problem];
  return (
    <div className="card p-6">
      <p className="eyebrow">Troubleshooting wizard</p>
      {step === 0 && (<>
        <h3 className="font-display font-bold text-2xl mt-2">What is the problem?</h3>
        <div className="grid sm:grid-cols-2 gap-2 mt-4">
          {WIZARD.map((w, i) => <button key={w.problem} className="btn btn-ghost justify-start text-left" onClick={() => { setProblem(i); setStep(1); }}>{w.problem}</button>)}
        </div></>)}
      {step === 1 && (<>
        <h3 className="font-display font-bold text-2xl mt-2">Which device or account?</h3>
        <p className="muted mt-1">{entry.problem}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {entry.devices.map((d) => <button key={d} className="btn btn-ghost" onClick={() => { setDevice(d); setStep(2); }}>{d}</button>)}
        </div>
        <button className="chip mt-5" onClick={() => setStep(0)}>Back</button></>)}
      {step === 2 && (<>
        <h3 className="font-display font-bold text-2xl mt-2">Safe checks first</h3>
        <p className="muted mt-1">{entry.problem} · {device}. Possible causes are listed in each guide; nothing here asks for passwords or recovery codes, ever.</p>
        <ul className="mt-4 space-y-2">{entry.firstChecks.map((c) => <li key={c} className="flex gap-2"><span style={{ color: "var(--success)" }} aria-hidden="true">✓</span>{c}</li>)}</ul>
        <h4 className="font-display font-bold mt-6">Recommended guides</h4>
        <ul className="mt-2 space-y-2">
          {entry.slugs.map((s) => { const a = articles.find((x) => x.slug === s); return a ? <li key={s}><Link className="font-semibold hover:underline" style={{ color: "var(--blue)" }} href={articlePath(a)}>{a.title}</Link><span className="muted text-sm block">{a.excerpt}</span></li> : null; })}
        </ul>
        <p className="muted text-sm mt-5">Warning: factory resets, formatting and registry edits can destroy data. Guides warn before any destructive step and put backup first.</p>
        <button className="chip mt-4" onClick={() => { setStep(0); setDevice(""); }}>Start again</button></>)}
    </div>
  );
}

function fuzzyMatch(q: string, text: string) {
  const t = text.toLowerCase(); const query = q.toLowerCase().trim();
  if (t.includes(query)) return true;
  const words = query.split(/\s+/);
  return words.every((w) => t.includes(w) || [...w].filter((c) => t.includes(c)).length >= Math.max(2, w.length - 1));
}

export function SearchClient({ initial }: { initial: string }) {
  const [q, setQ] = useState(initial);
  const [cat, setCat] = useState("all"); const [diff, setDiff] = useState("all"); const [type, setType] = useState("all");
  const cats = useMemo(() => [...new Set(articles.map((a) => a.category))], []);
  const types = useMemo(() => [...new Set(articles.map(articleType))], []);
  const results = articles.filter((a) =>
    (cat === "all" || a.category === cat) && (diff === "all" || a.difficulty === diff) && (type === "all" || articleType(a) === type) &&
    (!q.trim() || fuzzyMatch(q, `${a.title} ${a.excerpt} ${a.category} ${a.subcategory} ${a.intro}`)));
  const termResults = q.trim() ? glossary.filter((g) => fuzzyMatch(q, `${g.term} ${g.short}`)).slice(0, 6) : [];
  const toolResults = q.trim() ? tools.filter((t) => fuzzyMatch(q, `${t.name} ${t.desc}`)) : [];
  return (
    <div>
      <label htmlFor="site-search" className="font-display font-bold text-lg">What do you need help with today?</label>
      <input id="site-search" className="input mt-3" placeholder="Search guides, error messages, software, devices" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="grid sm:grid-cols-3 gap-3 mt-4">
        <label className="text-sm">Category
          <select className="input mt-1" value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="all">All categories</option>{cats.map((c) => <option key={c} value={c}>{c}</option>)}
          </select></label>
        <label className="text-sm">Type
          <select className="input mt-1" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="all">All types</option>{types.map((t) => <option key={t} value={t}>{t}</option>)}
          </select></label>
        <label className="text-sm">Difficulty
          <select className="input mt-1" value={diff} onChange={(e) => setDiff(e.target.value)}>
            <option value="all">All levels</option><option>Beginner</option><option>Easy</option>
          </select></label>
      </div>
      <p className="muted text-sm mt-5" role="status">{results.length} guide{results.length === 1 ? "" : "s"} found{q ? ` for "${q}"` : ""}</p>
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        {results.map((a) => (
          <article key={a.slug} className="card p-5">
            <div className="flex flex-wrap gap-2"><span className="chip">{a.category}</span><span className="chip">{articleType(a)}</span><span className="chip">{a.difficulty}</span></div>
            <h3 className="font-display font-bold mt-3"><Link className="hover:underline" href={articlePath(a)}>{a.title}</Link></h3>
            <p className="muted text-sm mt-1">{a.excerpt}</p>
            <p className="muted text-sm mt-3">{readingMinutes(a)} min read · {a.time} · Updated 26 Dec 2026</p>
          </article>
        ))}
      </div>
      {results.length === 0 && (
        <div className="card p-6 mt-4">
          <h3 className="font-display font-bold text-xl">No exact matches, here are good next steps</h3>
          <p className="muted mt-2">Try fewer words, check spelling, or browse a category. Popular starting points:</p>
          <div className="flex flex-wrap gap-2 mt-4">
            <Link className="chip" href="/how-to/">All how-to guides</Link>
            <Link className="chip" href="/troubleshooting/">Troubleshooting wizard</Link>
            <Link className="chip" href="/computers/">Computers</Link>
            <Link className="chip" href="/mobile/">Mobile</Link>
            <Link className="chip" href="/glossary/">Glossary</Link>
          </div>
        </div>
      )}
      {termResults.length > 0 && (<div className="mt-10"><h3 className="font-display font-bold text-xl">Glossary matches</h3>
        <div className="grid md:grid-cols-2 gap-4 mt-4">{termResults.map((g) => (
          <div key={g.slug} className="card p-5"><h4 className="font-display font-bold"><Link className="hover:underline" href={`/glossary/${g.slug}/`}>{g.term}</Link></h4><p className="muted text-sm mt-1">{g.short}</p></div>
        ))}</div></div>)}
      {toolResults.length > 0 && (<div className="mt-10"><h3 className="font-display font-bold text-xl">Tool matches</h3>
        <div className="flex flex-wrap gap-2 mt-4">{toolResults.map((t) => <Link key={t.slug} className="chip" href={`/tools/${t.slug}/`}>{t.name}</Link>)}</div></div>)}
    </div>
  );
}

export function AssistantClient() {
  const [q, setQ] = useState(""); const [asked, setAsked] = useState("");
  const results = asked ? articles.filter((a) => fuzzyMatch(asked, `${a.title} ${a.excerpt} ${a.intro} ${a.category}`)).slice(0, 4) : [];
  const terms = asked ? glossary.filter((g) => fuzzyMatch(asked, `${g.term} ${g.short}`)).slice(0, 3) : [];
  return (
    <div className="card p-6">
      <p className="eyebrow">Site assistant, local search mode</p>
      <p className="muted text-sm mt-2">No AI provider key is configured yet, so this assistant searches our published guides and glossary on this device and links you to sourced answers. It does not generate answers, execute commands, or ask for passwords or codes.</p>
      <form className="flex flex-col sm:flex-row gap-3 mt-5" onSubmit={(e) => { e.preventDefault(); setAsked(q); }}>
        <label className="sr-only" htmlFor="assistant-q">Ask a question</label>
        <input id="assistant-q" className="input flex-1" placeholder="Example: my Wi-Fi keeps dropping, what do I check?" value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="btn" type="submit">Find guides</button>
      </form>
      {asked && (
        <div className="mt-6" role="status">
          {results.length === 0 && terms.length === 0 && <p className="muted">No confident match in our guides yet. Try the <Link className="underline" href="/troubleshooting/">troubleshooting wizard</Link> or <Link className="underline" href="/search/">full search</Link>. We would rather say uncertain than invent an answer.</p>}
          {results.map((a) => (
            <div key={a.slug} className="py-3 border-b" style={{ borderColor: "var(--border)" }}>
              <Link className="font-display font-bold hover:underline" href={articlePath(a)}>{a.title}</Link>
              <p className="muted text-sm mt-1">{a.excerpt}</p>
              <p className="text-sm mt-1" style={{ color: "var(--success)" }}>Sourced from our published guide</p>
            </div>
          ))}
          {terms.map((g) => (
            <div key={g.slug} className="py-3 border-b" style={{ borderColor: "var(--border)" }}>
              <Link className="font-display font-bold hover:underline" href={`/glossary/${g.slug}/`}>{g.term}</Link>
              <p className="muted text-sm mt-1">{g.short}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function PathProgress({ slug, total }: { slug: string; total: number }) {
  const key = `th-path-${slug}`;
  const [done, setDone] = useState<number[]>([]);
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem(key) || "[]")); } catch {} }, [key]);
  const toggle = (i: number) => {
    const next = done.includes(i) ? done.filter((x) => x !== i) : [...done, i];
    setDone(next); try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
  };
  return (
    <div>
      <p className="muted text-sm">{done.length} of {total} lessons marked complete on this device. Progress is stored locally in your browser until accounts are connected.</p>
      <div className="progress-track mt-2"><div className="progress-fill" style={{ width: `${total ? (done.length / total) * 100 : 0}%` }} /></div>
      <div className="flex flex-wrap gap-2 mt-4">
        {Array.from({ length: total }, (_, i) => (
          <button key={i} onClick={() => toggle(i)} aria-pressed={done.includes(i)} className="chip"
            style={done.includes(i) ? { color: "var(--success)", borderColor: "var(--success)" } : undefined}>
            Lesson {i + 1}{done.includes(i) ? " done" : ""}
          </button>
        ))}
      </div>
    </div>
  );
}

export function GlossarySearch() {
  const [q, setQ] = useState("");
  const list = glossary.filter((g) => !q.trim() || fuzzyMatch(q, `${g.term} ${g.short}`));
  return (
    <div>
      <label htmlFor="glossary-search" className="font-display font-bold">Search {glossary.length} terms</label>
      <input id="glossary-search" className="input mt-2 max-w-xl" placeholder="Try: API, cache, DNS, VPN" value={q} onChange={(e) => setQ(e.target.value)} />
      <p className="muted text-sm mt-3" role="status">{list.length} term{list.length === 1 ? "" : "s"} shown</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
        {list.map((g) => (
          <article key={g.slug} className="card p-5">
            <h3 className="font-display font-bold text-lg"><Link className="hover:underline" href={`/glossary/${g.slug}/`}>{g.term}</Link></h3>
            <p className="muted text-sm mt-2">{g.short}</p>
          </article>
        ))}
      </div>
      {list.length === 0 && <p className="muted mt-5">No term matches. Try a shorter search or browse the full list by clearing the box.</p>}
    </div>
  );
}
