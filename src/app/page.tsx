import Link from "next/link";
import { articles, categories, hubs, articlesInHub, editorPicks, learningPaths, tools, glossary, popularSearches, articleBySlug } from "@/lib/content";
import { ArticleCard, SectionHead } from "@/components/ui";
import { NewsletterForm, TroubleshootingWizard } from "@/components/interactive";
import { Logo } from "@/components/chrome";

const pick = (slugs: string[]) => slugs.map(articleBySlug).filter(Boolean) as typeof articles;
function CardRow({ slugs }: { slugs: string[] }) {
  return <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{pick(slugs).map((a) => <ArticleCard key={a.slug} a={a} />)}</div>;
}

export default function Home() {
  const latest = [...articles].sort((x, y) => (y.published || "2026-12-26").localeCompare(x.published || "2026-12-26")).slice(0, 6);
  return (
    <>
      {/* 1 Hero + 2 Smart search */}
      <section className="relative overflow-hidden">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="wrap relative py-16 md:py-24 grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-3">
            <p className="eyebrow rise">Technology Made Simple. Problems Solved. Skills Built.</p>
            <h1 className="font-display font-bold text-5xl md:text-7xl mt-4 rise rise-1">Understand Technology. <span style={{ color: "var(--blue)" }}>Master Every Step.</span></h1>
            <p className="muted text-lg md:text-xl mt-5 max-w-2xl rise rise-2">Explore practical technology guides, expert tutorials, software tips, and clear solutions to everyday digital problems.</p>
            <div className="flex flex-wrap gap-3 mt-8 rise rise-3">
              <Link className="btn" href="/how-to/">Explore How-to Guides</Link>
              <Link className="btn btn-ghost" href="/troubleshooting/">Find a Solution</Link>
            </div>
            <form action="/search/" method="get" className="mt-10 max-w-xl rise rise-3" role="search">
              <label htmlFor="hero-search" className="font-display font-bold">What do you need help with today?</label>
              <div className="flex gap-2 mt-2">
                <input id="hero-search" name="q" className="input flex-1" placeholder="Fix a slow Windows computer" />
                <button className="btn" type="submit">Search</button>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {["Transfer data to a new iPhone", "Learn JavaScript", "Set up a Wi-Fi router", "Find the right AI tool"].map((s) => (
                  <Link key={s} href={`/search/?q=${encodeURIComponent(s)}`} className="chip">{s}</Link>
                ))}
              </div>
            </form>
          </div>
          <div className="lg:col-span-2 hidden lg:block" aria-hidden="true">
            <div className="card p-6 floaty" style={{ boxShadow: "var(--shadow)" }}>
              <div className="flex items-center gap-3"><Logo size={44} /><div>
                <p className="font-display font-bold">Guide progress</p>
                <p className="muted text-sm">How to Fix Wi-Fi That Keeps Dropping</p></div></div>
              <div className="progress-track mt-5"><div className="progress-fill" style={{ width: "71%" }} /></div>
              <ul className="mt-5 space-y-2.5 text-sm">
                {["Restart modem and router properly", "Check if it is one device or all", "Move closer and test", "Reduce interference"].map((s, i) => (
                  <li key={s} className="flex gap-2"><span style={{ color: i < 3 ? "var(--success)" : "var(--muted)" }}>{i < 3 ? "✓" : "○"}</span>{s}</li>
                ))}
              </ul>
              <p className="muted text-sm mt-5"><span className="pulse-dot inline-block w-2 h-2 rounded-full mr-2" style={{ background: "var(--success)" }} />{articles.length} guides · {tools.length} free tools · {glossary.length} glossary terms</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Browse by category */}
      <section className="wrap py-14">
        <SectionHead eyebrow="Browse by category" title="Start with your device or topic" desc="Eleven hubs covering computers, mobile, software, internet, AI, coding, security and more. Every hub lists real, published guides." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {hubs.filter((h) => h.slug !== "reviews").map((h) => (
            <Link key={h.slug} href={`/${h.slug}/`} className="card p-5 block">
              <h3 className="font-display font-bold text-lg">{h.name}</h3>
              <p className="muted text-sm mt-1">{h.tagline}</p>
              <p className="text-sm mt-3 font-semibold" style={{ color: "var(--blue)" }}>{articlesInHub(h).length} guides</p>
            </Link>
          ))}
          <Link href="/tools/" className="card p-5 block">
            <h3 className="font-display font-bold text-lg">Free Tools</h3>
            <p className="muted text-sm mt-1">Password checker, JSON formatter, unit converter and more, all local.</p>
            <p className="text-sm mt-3 font-semibold" style={{ color: "var(--blue)" }}>{tools.length} tools</p>
          </Link>
        </div>
      </section>

      {/* 4 Solve a tech problem */}
      <section className="wrap py-14">
        <SectionHead eyebrow="Solve a tech problem" title="Something broken? Start with the wizard" desc="Pick the problem and device. Safe checks first, then the exact guides, with destructive steps warned." href="/troubleshooting/" linkLabel="All troubleshooting" />
        <TroubleshootingWizard />
      </section>

      {/* 5 Popular (editorial picks, no fake counts) + 18 Editor's picks merged */}
      <section className="wrap py-14">
        <SectionHead eyebrow="Editor's picks" title="Guides our editors recommend first" desc="Chosen by the editorial team for usefulness, not by invented popularity counts." href="/how-to/" linkLabel="All guides" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{editorPicks.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
      </section>

      {/* 6 Latest guides */}
      <section className="wrap py-14">
        <SectionHead eyebrow="Latest guides" title="Recently published" desc="Newest additions to the library, dated honestly." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{latest.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
      </section>

      {/* 7 Windows and Mac */}
      <section className="wrap py-14">
        <SectionHead eyebrow="Windows and Mac" title="Computer guides that pay off daily" href="/computers/" linkLabel="Computers hub" />
        <CardRow slugs={["how-to-speed-up-windows", "how-to-free-up-storage-on-mac", "how-to-take-a-screenshot-on-windows"]} />
      </section>

      {/* 8 Mobile tips */}
      <section className="wrap py-14">
        <SectionHead eyebrow="Mobile tips" title="Android and iPhone essentials" href="/mobile/" linkLabel="Mobile hub" />
        <CardRow slugs={["how-to-clear-cache-android", "how-to-free-up-storage-iphone", "how-to-back-up-iphone-photos"]} />
      </section>

      {/* 9 Software and apps */}
      <section className="wrap py-14">
        <SectionHead eyebrow="Software and apps" title="PDFs, documents and productivity" href="/software-apps/" linkLabel="Software hub" />
        <CardRow slugs={["how-to-convert-pdf-to-word", "how-to-compress-a-pdf", "keyboard-shortcuts-everyone-should-know"]} />
      </section>

      {/* 10 AI made simple */}
      <section className="wrap py-14">
        <SectionHead eyebrow="AI made simple" title="Use AI well, verify what it says" href="/ai-technology/" linkLabel="AI hub" />
        <CardRow slugs={["how-to-write-better-ai-prompts", "how-to-fact-check-ai-answers", "ai-vs-machine-learning-explained"]} />
      </section>

      {/* 11 Learn coding */}
      <section className="wrap py-14">
        <SectionHead eyebrow="Learn coding" title="Real code, explained line by line" href="/coding-development/" linkLabel="Coding hub" />
        <CardRow slugs={["learn-html-and-css-basics", "javascript-first-steps", "python-basics-for-beginners"]} />
      </section>

      {/* 12 Internet and networking */}
      <section className="wrap py-14">
        <SectionHead eyebrow="Internet and networking" title="Wi-Fi fixed, signal improved" href="/internet-networking/" linkLabel="Internet hub" />
        <CardRow slugs={["how-to-fix-wifi-that-keeps-dropping", "how-to-find-your-wifi-password", "how-to-improve-wifi-signal-at-home"]} />
      </section>

      {/* 13 Security and privacy */}
      <section className="wrap py-14">
        <SectionHead eyebrow="Security and privacy" title="Protect accounts without the fear tactics" href="/security-privacy/" linkLabel="Security hub" />
        <CardRow slugs={["how-to-set-up-two-factor-authentication", "how-to-create-strong-passwords", "how-to-spot-phishing-emails"]} />
      </section>

      {/* 14 Reviews and comparisons */}
      <section className="wrap py-14">
        <SectionHead eyebrow="Reviews and comparisons" title="Evidence-led, method stated" desc="Research-based comparisons on documented features. No invented testing, benchmarks or prices." href="/comparisons/" linkLabel="All comparisons" />
        <CardRow slugs={["password-managers-compared", "web-browsers-compared"]} />
      </section>

      {/* 15 Beginner learning paths */}
      <section className="wrap py-14">
        <SectionHead eyebrow="Beginner learning paths" title="Learn in order, track progress locally" href="/learning-paths/" linkLabel="All paths" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {learningPaths.map((p) => (
            <Link key={p.slug} href={`/learning-paths/${p.slug}/`} className="card p-5 block">
              <span className="chip">{p.level}</span>
              <h3 className="font-display font-bold text-lg mt-3">{p.name}</h3>
              <p className="muted text-sm mt-1">{p.desc}</p>
              <p className="text-sm mt-3 font-semibold" style={{ color: "var(--blue)" }}>{p.lessons.length} lessons</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 16 Expert guides + 17 Technology explained */}
      <section className="wrap py-14">
        <SectionHead eyebrow="Technology explained" title="How it actually works" desc="Explainers for the concepts behind the guides: internet, APIs, DNS, cloud and AI." href="/resources/" linkLabel="Resources" />
        <CardRow slugs={["how-the-internet-works", "what-is-an-api", "dns-explained"]} />
      </section>

      {/* Tools strip */}
      <section className="wrap py-14">
        <SectionHead eyebrow="Free tools" title="Useful tools, zero uploads" desc="Every tool runs in your browser. Passwords and text you enter never leave your device." href="/tools/" linkLabel="All tools" />
        <div className="flex flex-wrap gap-2">
          {tools.map((t) => <Link key={t.slug} href={`/tools/${t.slug}/`} className="chip !py-2 !px-4 !text-sm">{t.name}</Link>)}
        </div>
        <p className="muted text-sm mt-6">Popular searches: {popularSearches.map((s, i) => (
          <span key={s}>{i > 0 ? " · " : ""}<Link className="underline" href={`/search/?q=${encodeURIComponent(s)}`}>{s}</Link></span>
        ))}</p>
        <p className="muted text-sm mt-3">{categories.length} topic categories · {articles.length} published guides · {glossary.length} glossary terms · Updated 26 Dec 2026</p>
      </section>

      {/* 19 Newsletter */}
      <section className="wrap py-14">
        <div className="card p-8 md:p-10">
          <p className="eyebrow">Newsletter</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl mt-2">Make Technology Easier to Understand</h2>
          <p className="muted mt-3 max-w-2xl">One practical guide and one explained concept, in plain English. Signup opens when our email provider is connected; the form below is honest about that status and stores nothing until then.</p>
          <div className="mt-6"><NewsletterForm /></div>
        </div>
      </section>

      {/* 20 Final CTA */}
      <section className="wrap py-14 pb-4 text-center">
        <h2 className="font-display font-bold text-4xl md:text-5xl">Fix it. Learn it. Do it step by step.</h2>
        <p className="muted mt-4 max-w-xl mx-auto">Start with a problem to solve or a skill to build. Every guide is free, dated and written to be followed on a real device.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <Link className="btn" href="/how-to/">Explore How-to Guides</Link>
          <Link className="btn btn-ghost" href="/learning-paths/">Start a Learning Path</Link>
        </div>
      </section>
    </>
  );
}
