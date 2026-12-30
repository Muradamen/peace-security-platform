import type { MetadataRoute } from "next";
import { getSiteOrigin } from "../lib/seo";
import { getFallbackNewsArticles } from "../lib/newsArticles";
import type { LanguageCode } from "../types/cms";

const LANGS: LanguageCode[] = ["en", "om", "am"];

const STATIC_PATHS = [
  "",
  "/about",
  "/about/history",
  "/mission-vision",
  "/leadership",
  "/message-from-head",
  "/departments",
  "/structure",
  "/institutions",
  "/peace-building",
  "/public-security",
  "/community-engagement",
  "/news",
  "/announcements",
  "/events",
  "/publications",
  "/gallery",
  "/faq",
  "/contact",
  "/search",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const path of STATIC_PATHS) {
    for (const lang of LANGS) {
      entries.push({
        url: `${origin}/${lang}${path}`,
        lastModified: now,
        changeFrequency: path === "" || path === "/news" || path === "/announcements" ? "weekly" : "monthly",
        priority: path === "" ? 1.0 : path === "/news" || path === "/contact" || path === "/faq" ? 0.8 : 0.6,
        alternates: {
          languages: {
            en: `${origin}/en${path}`,
            om: `${origin}/om${path}`,
            am: `${origin}/am${path}`,
          },
        },
      });
    }
  }

  for (const lang of LANGS) {
    for (const article of getFallbackNewsArticles(lang)) {
      entries.push({
        url: `${origin}/${lang}/news/${article.slug}`,
        lastModified: article.published_at ? new Date(article.published_at) : now,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: {
            en: `${origin}/en/news/${article.slug}`,
            om: `${origin}/om/news/${article.slug}`,
            am: `${origin}/am/news/${article.slug}`,
          },
        },
      });
    }
  }

  return entries;
}
