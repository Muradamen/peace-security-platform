import type { Metadata } from "next";
import PageBanner from "../../../components/PageBanner";
import LatestNewsCarousel from "../../../components/LatestNewsCarousel";
import NewsFilterGrid, { type NewsGridItem } from "../../../components/NewsFilterGrid";
import { useTranslations } from "../../../i18n/translations";
import { fetchNews, fetchNewsCategories, OFFICIAL_FACEBOOK_URL } from "../../../lib/api";
import { formatArticleDate, mergeNewsArticles } from "../../../lib/newsArticles";
import type { LanguageCode } from "../../../types/cms";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ lang: string }>;
}

const labelsByLang = {
  en: {
    subtitle:
      "Official announcements, peace-building activities, and public updates from the Bureau.",
    carouselEyebrow: "LATEST DISPATCHES",
    carouselHeading: "Featured & Latest News",
    allStoriesHeading: "All Bureau News & Updates",
    searchPlaceholder: "Search news and announcements...",
    allCategories: "All Categories",
    readMore: "Read More →",
    publishedFallback: "Published",
  },
  om: {
    subtitle:
      "Beeksisaalee seera qabeessa, hojiiwwan ijaarsa nagaa fi odeeffannoo haaraa Biiroo irraa.",
    carouselEyebrow: "ODUU HAARAA",
    carouselHeading: "Oduuwwan Ijoo fi Haaraa",
    allStoriesHeading: "Oduu fi Odeeffannoo Biiroo Hunda",
    searchPlaceholder: "Oduu fi beeksisaalee barbaadi...",
    allCategories: "Ramaddii Hunda",
    readMore: "Dabalata Dubbisi →",
    publishedFallback: "Maxxanfame",
  },
  am: {
    subtitle: "ይፋዊ ማስታወቂያዎች፣ የሰላም ግንባታ እንቅስቃሴዎችና የቢሮው ወቅታዊ ዜናዎች።",
    carouselEyebrow: "ወቅታዊ ዜናዎች",
    carouselHeading: "ዋና ዋና እና ወቅታዊ ዜናዎች",
    allStoriesHeading: "ሁሉም የቢሮው ዜናዎች",
    searchPlaceholder: "ዜናዎችንና ማስታወቂያዎችን ይፈልጉ...",
    allCategories: "ሁሉም ምድቦች",
    readMore: "ሙሉውን ያንብቡ →",
    publishedFallback: "የታተመ",
  },
} as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const labels = labelsByLang[lang] || labelsByLang.en;
  return {
    title: t("nav.news"),
    description: labels.subtitle,
  };
}

export default async function NewsPage({ params }: PageProps) {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const base = `/${lang}`;
  const labels = labelsByLang[lang] || labelsByLang.en;

  const [newsRes, catRes] = await Promise.all([
    fetchNews({ lang }),
    fetchNewsCategories(lang),
  ]);

  const cmsArticles = newsRes.data?.results ?? [];
  const articles = mergeNewsArticles(cmsArticles, lang);

  const cmsCategories = catRes.data?.results ?? [];
  const categoryNames =
    cmsCategories.length > 0
      ? cmsCategories.map((c) => c.name)
      : Array.from(new Set(articles.map((a) => a.category.name).filter(Boolean)));

  const gridItems: NewsGridItem[] = articles.map((article) => ({
    slug: article.slug,
    title: article.translation?.title || article.slug,
    date: formatArticleDate(
      article.published_at,
      lang,
      labels.publishedFallback,
      article.slug
    ),
    category: article.category?.name || "News",
    excerpt: article.translation?.excerpt || "",
    href: `${base}/news/${article.slug}`,
    imageUrl: article.featured_image,
    imageAlt: article.featured_image_alt || article.translation?.title || article.slug,
  }));

  return (
    <>
      <PageBanner title={t("nav.news")} subtitle={labels.subtitle} lang={lang} />

      <section className="section">
        <div className="container">
          {articles.length > 0 && (
            <LatestNewsCarousel
              articles={articles}
              lang={lang}
              eyebrow={labels.carouselEyebrow}
              heading={labels.carouselHeading}
              readMoreLabel={labels.readMore}
              publishedFallback={labels.publishedFallback}
              allStoriesHeading={labels.allStoriesHeading}
            />
          )}

          <NewsFilterGrid
            items={gridItems}
            categories={categoryNames}
            searchPlaceholder={labels.searchPlaceholder}
            allCategoriesLabel={labels.allCategories}
            readMoreLabel={labels.readMore}
            emptyMessage={t("cms.emptyNews")}
            offlineNote={newsRes.offline ? t("cms.offlineNote") : null}
          />

          <div className={styles.socialFeedBox}>
            <div>
              <h3>{t("social.title")}</h3>
              <p>{t("social.desc")}</p>
            </div>
            <a
              className="primary-button"
              href={OFFICIAL_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("social.facebookCta")} ↗
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
