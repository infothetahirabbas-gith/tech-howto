// QA: crawl sitemap, verify status, unique titles, em dash zero, alt attributes.
const base = process.env.QA_BASE || "https://tech-howto.vercel.app";
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
console.log(`Sitemap URLs: ${urls.length}`);
let broken = 0, emDash = 0, altMissing = 0;
const titles = new Map();
const queue = [...urls];
async function worker() {
  while (queue.length) {
    const url = queue.shift();
    try {
      const res = await fetch(url);
      const body = await res.text();
      if (res.status !== 200) { broken++; console.log("BROKEN", res.status, url); }
      if (body.includes("\u2014")) { emDash++; console.log("EM DASH", url); }
      const title = (body.match(/<title>([^<]+)<\/title>/) || [])[1] || "";
      if (titles.has(title)) console.log("DUP TITLE", title, url, titles.get(title));
      titles.set(title, url);
      for (const img of body.matchAll(/<img[^>]*>/g)) if (!/alt=/.test(img[0])) altMissing++;
    } catch (e) { broken++; console.log("ERROR", url, e.message); }
  }
}
await Promise.all(Array.from({ length: 8 }, worker));
console.log(`Checked ${urls.length} URLs | broken ${broken} | em dash pages ${emDash} | alt missing ${altMissing} | unique titles ${titles.size}`);
process.exit(broken || emDash || altMissing ? 1 : 0);
