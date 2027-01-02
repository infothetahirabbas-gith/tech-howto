import categoriesJson from "./data/categories.json";
import articlesA from "./data/articles-a.json";
import articlesB from "./data/articles-b.json";
import articlesC from "./data/articles-c.json";
import articlesD from "./data/articles-d.json";
import articlesE from "./data/articles-e.json";
import articlesF from "./data/articles-f.json";
const articlesJson = [...articlesA, ...articlesB, ...articlesC, ...articlesD, ...articlesE, ...articlesF];
import glossaryJson from "./data/glossary.json";

export type Subcategory = { slug: string; name: string; description: string; tasks: string[] };
export type Category = { slug: string; name: string; icon: string; tagline: string; description: string; subcategories: Subcategory[] };
export type CodeBlock = { lang: string; text: string; output?: string };
export type StepTable = { caption: string; headers: string[]; rows: string[][] };
export type Step = { title: string; body: string; code?: CodeBlock; table?: StepTable };
export type Article = {
  slug: string; title: string; category: string; subcategory: string; type?: string;
  excerpt: string; metaDescription?: string; intro: string; need: string[]; time: string; difficulty: string;
  steps: Step[]; tips: string[]; troubleshooting: string[]; faqs: { q: string; a: string }[];
  thumbnail?: string; thumbnailAlt?: string; published?: string; updated?: string;
  sources?: { label: string; url: string }[]; related?: string[];
};
export type GlossaryTerm = { term: string; slug: string; short: string; detail: string; example: string; related: string[] };

export const categories = categoriesJson as Category[];
export const articles = articlesJson as Article[];
export const glossary = glossaryJson as GlossaryTerm[];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
export const articlesInCategory = (slug: string) => articles.filter((a) => a.category === slug);
export const articlesInSubcategory = (cat: string, sub: string) =>
  articles.filter((a) => a.category === cat && a.subcategory === sub);

// PRD hub architecture: each content category lives under one hub URL.
export const HUB_OF_CATEGORY: Record<string, string> = {
  windows: "computers", macos: "computers", android: "mobile", "iphone-ios": "mobile",
  "internet-wifi": "internet-networking", "software-apps": "software-apps",
  "ai-tools": "ai-technology", productivity: "software-apps", troubleshooting: "troubleshooting",
  "security-privacy": "security-privacy", gadgets: "how-to", coding: "coding-development",
  explainers: "resources", comparisons: "comparisons",
};
export const articlePath = (a: Article) => `/${HUB_OF_CATEGORY[a.category] || "how-to"}/${a.slug}/`;
export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);

export type Hub = {
  slug: string; name: string; tagline: string; intro: string;
  categories: string[]; taxonomy: string[]; faqs: { q: string; a: string }[];
};
export const hubs: Hub[] = [
  { slug: "how-to", name: "How-to Guides", tagline: "Step-by-step answers to everyday tech tasks",
    intro: "Every practical guide on the site in one place: phones, computers, Wi-Fi, software, security and gadgets. Each guide gives a quick answer first, then numbered steps, tips and fixes when something differs on your device.",
    categories: ["gadgets"], taxonomy: ["Computer", "Mobile", "Software", "Internet", "AI Tools", "Security", "Social Media", "Email", "Photos and Video", "Files and Documents", "Printers and Devices", "Accounts", "Settings", "Backup", "Accessibility"],
    faqs: [{ q: "Are these guides free?", a: "Yes. Every guide is free to read, with no account required." }, { q: "What if my menus look different?", a: "Menus vary by version and brand. Guides note common variations, and the troubleshooting section covers the usual differences." }] },
  { slug: "computers", name: "Computers", tagline: "Windows, Mac, hardware and performance",
    intro: "Guides for Windows and Mac computers: speed, storage, screenshots, split screen and the settings that matter. Written for everyday users first, with deeper fixes when the simple ones are not enough.",
    categories: ["windows", "macos"], taxonomy: ["Windows", "Mac", "Linux", "Hardware", "Performance", "Storage", "Displays", "Keyboards and Mice", "Printers", "Laptops", "Desktops", "Accessories"],
    faqs: [{ q: "Windows 10 or 11?", a: "Guides match Windows 11 menus and note Windows 10 differences where they exist." }, { q: "Will speeding up my PC delete files?", a: "No. The performance steps clear temporary files and startup load, never personal documents." }] },
  { slug: "mobile", name: "Mobile", tagline: "Android, iPhone, apps and settings",
    intro: "Phone and tablet guides for Android and iPhone: storage, cache, screenshots, backups, battery and privacy. Brand differences are noted where Samsung, Pixel and iPhone menus diverge.",
    categories: ["android", "iphone-ios"], taxonomy: ["Android", "iPhone", "Apps", "Settings", "Troubleshooting", "Battery", "Camera and Photos", "Storage", "Accessories", "Tablets", "Wearables", "Carriers and Plans"],
    faqs: [{ q: "Do Android guides work on Samsung and Pixel?", a: "Yes, with brand notes where menu names differ between Samsung One UI and Pixel Android." }, { q: "Is clearing cache safe?", a: "Yes. Cache is temporary files apps rebuild. Clearing data is different and guides warn before that step." }] },
  { slug: "software-apps", name: "Software and Apps", tagline: "PDFs, documents, browsers and productivity",
    intro: "Everyday software tasks done safely: converting and compressing PDFs, document basics, browser fixes and productivity systems that stick. Private files stay off random converter websites.",
    categories: ["software-apps", "productivity"], taxonomy: ["Productivity", "Business", "Creative", "Browsers", "Utilities", "Documents", "Spreadsheets", "Email", "Cloud Storage", "Media Players", "Security Tools", "Developer Tools"],
    faqs: [{ q: "Are free converter websites safe?", a: "For public documents, generally. For contracts and IDs, guides show local methods that never upload your file." }] },
  { slug: "internet-networking", name: "Internet and Networking", tagline: "Wi-Fi, routers, browsers and connection fixes",
    intro: "Home internet help that starts simple: restart properly, place the router well, find passwords and tell a Wi-Fi problem from a provider problem before spending money.",
    categories: ["internet-wifi"], taxonomy: ["Wi-Fi", "Routers", "VPN", "Browsers", "Troubleshooting", "Broadband", "Mesh Systems", "Home Networking", "Speed", "Security", "Smart Home"],
    faqs: [{ q: "Wi-Fi or internet problem, how do I tell?", a: "Test another device and, if possible, a wired connection. The dropping Wi-Fi guide walks through the isolation checks in order." }] },
  { slug: "ai-technology", name: "AI and Technology", tagline: "AI tools used well, and checked",
    intro: "Honest AI guidance: prompts that get useful answers, fact-checking what chatbots claim, privacy boundaries, and explainers that separate capability from hype.",
    categories: ["ai-tools"], taxonomy: ["AI Tools", "Chatbots", "Automation", "Machine Learning", "Tutorials", "Image Generation", "Writing Tools", "Coding Assistants", "Voice AI", "AI Privacy", "AI in Apps", "Future Tech"],
    faqs: [{ q: "Can I trust AI answers?", a: "Treat them as drafts. The fact-checking guide shows a two-minute verification routine for anything important." }] },
  { slug: "coding-development", name: "Coding and Development", tagline: "HTML, JavaScript, Python, Git and beyond",
    intro: "Beginner-friendly coding guides with real, tested code you can copy: HTML and CSS, JavaScript, Python and Git with GitHub. Explanations before and after every code block, expected output included.",
    categories: ["coding"], taxonomy: ["HTML and CSS", "JavaScript", "Python", "React", "Next.js", "Node.js", "APIs", "TypeScript", "PHP", "WordPress", "Databases", "Git and GitHub", "Hosting and Deployment", "Debugging", "Career"],
    faqs: [{ q: "Which language first?", a: "For the web, HTML then CSS then JavaScript. For automation and data, Python. The learning path orders them for you." }] },
  { slug: "security-privacy", name: "Security and Privacy", tagline: "Passwords, two-factor and scam spotting",
    intro: "Defensive, practical security: strong unique passwords, two-factor authentication, phishing spotting and backups. No fear tactics, no offensive techniques, just the steps that protect real accounts.",
    categories: ["security-privacy"], taxonomy: ["Cybersecurity", "Passwords", "Privacy", "Malware", "Account Security", "Phishing", "Backups", "Browsers", "Mobile Security", "Home Network", "Identity", "Scams"],
    faqs: [{ q: "What protects me most, fastest?", a: "Unique passwords via a manager, two-factor on email and banking, and prompt updates. In that order." }] },
  { slug: "troubleshooting", name: "Troubleshooting", tagline: "When something breaks, start here",
    intro: "A calm, ordered approach to common failures: Bluetooth, printers, charging, Wi-Fi and crashing apps. Safe checks first, destructive actions warned, causes labelled possible versus confirmed.",
    categories: ["troubleshooting"], taxonomy: ["Bluetooth and Audio", "Printing", "Power and Charging", "Apps Crashing", "Wi-Fi", "Slow Devices", "Storage Full", "Login Problems"],
    faqs: [{ q: "Where do I start with any problem?", a: "Restart the device properly, check power and connections, then isolate whether one device or everything is affected. The wizard below routes you to the right guide." }] },
  { slug: "reviews", name: "Reviews", tagline: "Evidence-led, honest about method",
    intro: "Reviews here distinguish hands-on testing from research-based analysis and never invent performance, prices or experience. Where we have not tested a product ourselves, we say so and base comparisons on documented features.",
    categories: [], taxonomy: ["Phones", "Laptops", "Tablets", "Earbuds and Audio", "Routers", "Software", "Accessories", "Smart Home", "Wearables"],
    faqs: [{ q: "Do you accept payment for reviews?", a: "No. Sponsored content, if ever published, will be labelled and kept separate from editorial reviews. Affiliate links, where used, are disclosed." }] },
  { slug: "comparisons", name: "Comparisons", tagline: "Side-by-side, feature by feature",
    intro: "Comparisons built on documented features and clear criteria, not invented benchmarks. Prices change often, so we compare capabilities and tell you what to check before buying.",
    categories: ["comparisons"], taxonomy: ["Browsers", "Password Managers", "Cloud Storage", "Phones", "Laptops", "AI Tools", "VPNs", "Antivirus"],
    faqs: [{ q: "Why no prices in comparisons?", a: "Prices and plans change frequently and vary by region. We compare documented features and flag what to verify at purchase time." }] },
  { slug: "resources", name: "Resources", tagline: "Explainers, tools, glossary and learning paths",
    intro: "The reference shelf: technology explained in plain English, free browser tools that run locally, a searchable glossary and structured learning paths.",
    categories: ["explainers"], taxonomy: ["Explainers", "Tools", "Glossary", "Learning Paths", "Cheat Sheets", "Templates", "Checklists"],
    faqs: [{ q: "Do the tools upload my data?", a: "No. Every tool runs entirely in your browser. Nothing you type is sent to a server." }] },
];
export const hubBySlug = (slug: string) => hubs.find((h) => h.slug === slug);
export const articlesInHub = (hub: Hub) =>
  hub.slug === "how-to" ? articles.filter((a) => !["coding", "explainers", "comparisons"].includes(a.category))
  : articles.filter((a) => hub.categories.includes(a.category));

// How-to sub-hubs required by PRD URL architecture, each with real content.
export const howToSubs = [
  { slug: "computer", name: "Computer How-to", cats: ["windows", "macos"], intro: "Step-by-step computer tasks: speed, storage, screenshots and window management on Windows and Mac." },
  { slug: "mobile", name: "Mobile How-to", cats: ["android", "iphone-ios"], intro: "Phone and tablet tasks: cache, storage, screenshots, backups and split screen on Android and iPhone." },
  { slug: "software", name: "Software How-to", cats: ["software-apps", "productivity"], intro: "Software tasks: PDFs, documents, shortcuts and file organisation, done with tools you already have." },
  { slug: "internet", name: "Internet How-to", cats: ["internet-wifi"], intro: "Internet tasks: fixing Wi-Fi, restarting routers properly, finding passwords and improving signal." },
  { slug: "ai-tools", name: "AI Tools How-to", cats: ["ai-tools"], intro: "AI tasks: better prompts and fact-checking answers before you rely on them." },
  { slug: "security", name: "Security How-to", cats: ["security-privacy"], intro: "Security tasks: two-factor setup, strong passwords and spotting phishing before it costs you." },
  { slug: "social-media", name: "Social Media How-to", cats: ["gadgets", "ai-tools"], intro: "Everyday device and app know-how that supports your social and messaging life: earbuds, battery and AI-assisted writing, checked properly." },
];

export const tools = [
  { slug: "password-strength-checker", name: "Password Strength Checker", desc: "Estimate password strength locally. Your password never leaves this browser tab." },
  { slug: "password-generator", name: "Password Generator", desc: "Generate strong random passwords with your device cryptographic random source." },
  { slug: "word-counter", name: "Word and Character Counter", desc: "Count words, characters, sentences and reading time as you type." },
  { slug: "json-formatter", name: "JSON Formatter and Validator", desc: "Format, validate and minify JSON with clear error messages." },
  { slug: "base64-encoder", name: "Base64 Encode and Decode", desc: "Convert text to and from Base64, including Unicode text." },
  { slug: "color-converter", name: "Color Picker and Converter", desc: "Pick a colour and convert between HEX, RGB and HSL." },
  { slug: "unit-converter", name: "Unit Converter", desc: "Convert length, weight, temperature and data sizes instantly." },
  { slug: "device-info", name: "Screen and Device Info", desc: "See your screen resolution, browser, platform and connection details." },
  { slug: "typing-speed-test", name: "Typing Speed Test", desc: "Measure words per minute and accuracy on a short passage." },
  { slug: "stopwatch-timer", name: "Stopwatch and Timer", desc: "A precise stopwatch with laps and a countdown timer." },
  { slug: "case-converter", name: "Text Case Converter", desc: "Convert text between upper, lower, title, sentence, camel and snake case." },
];

export type LearningPath = { slug: string; name: string; desc: string; level: string; lessons: string[]; objectives: string[] };
export const learningPaths: LearningPath[] = [
  { slug: "computer-basics", name: "Computer Basics", desc: "From slow PC to confident daily use: performance, files, shortcuts and safety essentials.", level: "Beginner",
    lessons: ["how-to-speed-up-windows", "keyboard-shortcuts-everyone-should-know", "how-to-organise-files-and-folders", "how-to-take-a-screenshot-on-windows", "how-to-create-strong-passwords"],
    objectives: ["Speed up and maintain a Windows PC", "Use core keyboard shortcuts", "Organise files so search finds them", "Protect accounts with strong passwords"] },
  { slug: "web-development", name: "Web Development", desc: "HTML, CSS, JavaScript, how websites work and Git: the foundation stack, in order.", level: "Beginner",
    lessons: ["how-websites-work", "learn-html-and-css-basics", "javascript-first-steps", "what-is-an-api", "git-and-github-basics"],
    objectives: ["Understand browser, server and database roles", "Build and style a web page", "Add JavaScript interactivity", "Version and publish code with Git and GitHub"] },
  { slug: "ai-for-beginners", name: "AI for Beginners", desc: "What AI is, how to prompt well and how to verify answers before trusting them.", level: "Beginner",
    lessons: ["ai-vs-machine-learning-explained", "how-to-write-better-ai-prompts", "how-to-fact-check-ai-answers", "what-is-an-api"],
    objectives: ["Distinguish AI, machine learning and chatbots", "Write structured prompts", "Fact-check AI output against sources"] },
  { slug: "cybersecurity-basics", name: "Cybersecurity Basics", desc: "Passwords, two-factor, phishing defence and backups: the personal security core.", level: "Beginner",
    lessons: ["how-to-create-strong-passwords", "how-to-set-up-two-factor-authentication", "how-to-spot-phishing-emails", "how-to-back-up-iphone-photos", "password-managers-compared"],
    objectives: ["Use unique passwords with a manager", "Enable two-factor everywhere important", "Spot and report phishing", "Keep verified backups"] },
  { slug: "digital-productivity", name: "Digital Productivity", desc: "Shortcuts, files, PDFs and AI assistance: everyday work, faster and calmer.", level: "Beginner",
    lessons: ["keyboard-shortcuts-everyone-should-know", "how-to-organise-files-and-folders", "how-to-convert-pdf-to-word", "how-to-compress-a-pdf", "how-to-write-better-ai-prompts"],
    objectives: ["Cut mouse dependence with shortcuts", "Maintain a simple file system", "Handle PDF tasks safely", "Draft faster with AI, verified"] },
];

export const articleType = (a: Article) =>
  a.type || (a.category === "troubleshooting" ? "troubleshooting" : a.category === "security-privacy" ? "security guide" : "tutorial");
export const readingMinutes = (a: Article) => {
  const words = JSON.stringify(a).split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
};
export const PUBLISHED = "2026-12-26";
export const publishedOf = (a: Article) => a.published || PUBLISHED;
export const publishedLabel = (a: Article) =>
  new Date(publishedOf(a) + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const updatedOf = (a: Article) => a.updated || publishedOf(a);
export const updatedLabel = (a: Article) =>
  new Date(updatedOf(a) + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const AUTHOR = "Tech / How-to Editorial Team";
export const sourcesFor = (a: Article): { label: string; url: string }[] => {
  if (a.sources && a.sources.length) return a.sources;
  const map: Record<string, { label: string; url: string }[]> = {
    windows: [{ label: "Microsoft Support", url: "https://support.microsoft.com" }],
    macos: [{ label: "Apple Support", url: "https://support.apple.com" }],
    android: [{ label: "Android Help", url: "https://support.google.com/android" }],
    "iphone-ios": [{ label: "Apple Support", url: "https://support.apple.com" }],
    coding: [{ label: "MDN Web Docs", url: "https://developer.mozilla.org" }, { label: "Python Documentation", url: "https://docs.python.org" }],
    "security-privacy": [{ label: "Have I Been Pwned", url: "https://haveibeenpwned.com" }],
    "internet-wifi": [{ label: "Wi-Fi Alliance", url: "https://www.wi-fi.org" }],
  };
  return map[a.category] || [{ label: "MDN Web Docs", url: "https://developer.mozilla.org" }];
};
export const relatedArticles = (a: Article, n = 3) => {
  const chosen = (a.related || []).map(articleBySlug).filter(Boolean) as Article[];
  if (chosen.length) return chosen.slice(0, n);
  const same = articles.filter((x) => x.slug !== a.slug && x.category === a.category);
  const hub = articles.filter((x) => x.slug !== a.slug && x.category !== a.category && HUB_OF_CATEGORY[x.category] === HUB_OF_CATEGORY[a.category]);
  return [...same, ...hub].slice(0, n);
};
export const nextArticle = (a: Article) => {
  const pool = articles.filter((x) => x.category === a.category);
  const i = pool.findIndex((x) => x.slug === a.slug);
  return pool[(i + 1) % pool.length];
};
export const editorPicks = ["how-to-fix-wifi-that-keeps-dropping", "how-to-set-up-two-factor-authentication", "how-to-speed-up-windows", "how-to-fact-check-ai-answers", "learn-html-and-css-basics", "how-to-clear-cache-android"]
  .map(articleBySlug).filter(Boolean) as Article[];
export const popularSearches = ["Fix a slow Windows computer", "Clear cache on Android", "Wi-Fi keeps dropping", "Screenshot on iPhone", "Two-factor authentication", "Convert PDF to Word", "Learn JavaScript", "Strong passwords"];
