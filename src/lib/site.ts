// Single source of truth for brand identity. Swap name/domain here when finalised.
export const site = {
  name: "Tech / How-to",
  shortName: "TechHowTo",
  tagline: "Fix it. Learn it. Do it step by step.",
  description:
    "Clear step-by-step tech guides for Windows, macOS, Android, iPhone, Wi-Fi, software, AI tools and everyday gadgets, plus free browser tools and a plain-English glossary.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://tech-howto.vercel.app",
  locale: "en_US",
};
export const abs = (path: string) => site.url.replace(/\/$/, "") + path;
