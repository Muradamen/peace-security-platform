import type { Metadata } from "next";
import type { LanguageCode } from "../types/cms";

export const SITE_NAME_BY_LANG: Record<LanguageCode, string> = {
  en: "Harari Region Peace and Security Bureau",
  om: "Biiroo Bulchiinsa Nageenyaa fi Tasgabbii Naannoo Hararii",
  am: "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ",
};

export function getSiteOrigin(): string {
  const raw =
    process.env.APP_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://ais-pre-apijuouf64jyflkssp2qpj-546151832224.europe-west1.run.app";
  return raw.replace(/\/+$/, "");
}

export function buildCanonicalUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteOrigin()}${clean}`;
}

export function getOgLocale(lang: LanguageCode): string {
  if (lang === "om") return "om_ET";
  if (lang === "am") return "am_ET";
  return "en_US";
}

export function buildPageMetadata({
  lang,
  path,
  title,
  description,
  image = "/images/harar.jpg",
  type = "website",
}: {
  lang: LanguageCode;
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const fullPath = normalizedPath === "/" ? `/${lang}` : `/${lang}${normalizedPath}`;
  const siteName = SITE_NAME_BY_LANG[lang] || SITE_NAME_BY_LANG.en;
  const absoluteImage = image.startsWith("http")
    ? image
    : `${getSiteOrigin()}${image.startsWith("/") ? image : `/${image}`}`;

  return {
    title,
    description,
    alternates: {
      canonical: fullPath,
      languages: {
        en: normalizedPath === "/" ? "/en" : `/en${normalizedPath}`,
        om: normalizedPath === "/" ? "/om" : `/om${normalizedPath}`,
        am: normalizedPath === "/" ? "/am" : `/am${normalizedPath}`,
      },
    },
    openGraph: {
      type,
      locale: getOgLocale(lang),
      siteName,
      title: `${title} | ${siteName}`,
      description,
      url: buildCanonicalUrl(fullPath),
      images: [
        {
          url: absoluteImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteName}`,
      description,
      images: [absoluteImage],
    },
  };
}

export function safeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
