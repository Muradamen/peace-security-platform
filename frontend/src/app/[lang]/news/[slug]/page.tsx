import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "../../../../components/PageBanner";
import { languages, useTranslations } from "../../../../i18n/translations";
import { fetchNews, fetchNewsArticle, resolveMediaUrl } from "../../../../lib/api";
import {
  formatArticleDate,
  getFallbackNewsArticle,
  getFallbackNewsArticles,
} from "../../../../lib/newsArticles";
import { buildCanonicalUrl, buildPageMetadata, getSiteOrigin, safeJsonLd, SITE_NAME_BY_LANG } from "../../../../lib/seo";
import type { LanguageCode } from "../../../../types/cms";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

const labelsByLang = {
  en: {
    backCta: "← Back to All News & Events",
    attachmentsTitle: "Official Attachments",
    galleryTitle: "Event Photographs",
    publishedFallback: "Official Update",
  },
  om: {
    backCta: "← Gara Oduu fi Taateewwan Hundaatti Deebi'i",
    attachmentsTitle: "Maxxansaalee Seera Qabeessa",
    galleryTitle: "Suuraalee Sagantichaa",
    publishedFallback: "Oduu Seera Qabeessa",
  },
  am: {
    backCta: "← ወደ ሁሉም ዜናዎችና መርሃግብሮች ይመለሱ",
    attachmentsTitle: "ይፋዊ አባሪ ሰነዶች",
    galleryTitle: "የመርሃ ግብሩ ፎቶዎች",
    publishedFallback: "ይፋዊ መረጃ",
  },
} as const;

export async function generateStaticParams() {
  const params: Array<{ lang: string; slug: string }> = [];
  const seen = new Set<string>();

  for (const lang of Object.keys(languages) as LanguageCode[]) {
    const res = await fetchNews({ lang });
    if (res.data?.results?.length) {
      for (const article of res.data.results) {
        const key = `${lang}:${article.slug}`;
        if (!seen.has(key)) {
          seen.add(key);
          params.push({ lang, slug: article.slug });
        }
      }
    }

    for (const fallbackArticle of getFallbackNewsArticles(lang)) {
      const key = `${lang}:${fallbackArticle.slug}`;
      if (!seen.has(key)) {
        seen.add(key);
        params.push({ lang, slug: fallbackArticle.slug });
      }
    }
  }

  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const freshRes = await fetchNewsArticle(slug, lang);
  const article = freshRes.data || getFallbackNewsArticle(slug, lang);
  const img = resolveMediaUrl(article?.featured_image) || "/images/post.jpg";
  return buildPageMetadata({
    lang,
    path: `/news/${slug}`,
    title: article?.translation?.title || t("nav.news"),
    description: article?.translation?.excerpt || t("site.subtitle"),
    image: img,
    type: "article",
  });
}

export default async function NewsArticlePage({ params }: PageProps) {
  const { lang: rawLang, slug } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const labels = labelsByLang[lang] || labelsByLang.en;

  const freshRes = await fetchNewsArticle(slug, lang);
  const article = freshRes.data || getFallbackNewsArticle(slug, lang);
  const featuredImg = resolveMediaUrl(article?.featured_image);
  const paragraphs = (article?.translation?.body || "").split(/\n\n+/).filter(Boolean);
  const origin = getSiteOrigin();
  const articleJsonLd = article
    ? {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: article.translation?.title || article.slug,
        description: article.translation?.excerpt || "",
        image: featuredImg
          ? [featuredImg.startsWith("http") ? featuredImg : `${origin}${featuredImg}`]
          : [`${origin}/images/post.jpg`],
        datePublished: article.published_at || undefined,
        dateModified: article.updated_at || article.published_at || undefined,
        inLanguage: lang,
        mainEntityOfPage: buildCanonicalUrl(`/${lang}/news/${article.slug}`),
        publisher: {
          "@type": "GovernmentOrganization",
          name: SITE_NAME_BY_LANG[lang] || SITE_NAME_BY_LANG.en,
          logo: {
            "@type": "ImageObject",
            url: `${origin}/images/bureau-emblem.jpeg`,
          },
        },
      }
    : null;

  return (
    <>
      {articleJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(articleJsonLd) }}
        />
      )}
      <PageBanner
        title={article?.translation?.title || t("nav.news")}
        eyebrow={article?.category?.name || t("nav.news")}
        lang={lang}
        breadcrumbs={[{ label: t("nav.news"), href: `/${lang}/news` }]}
      />

      <section className="section">
        <div className={`container ${styles.articleContainer}`}>
          <div className={styles.articleMeta}>
            <span className={styles.badge}>{article?.category?.name || t("nav.news")}</span>
            <time>
              {formatArticleDate(
                article?.published_at,
                lang,
                labels.publishedFallback,
                article?.slug
              )}
            </time>
          </div>

          {featuredImg && (
            <figure className={styles.featuredFigure}>
              <img
                src={featuredImg}
                alt={article?.featured_image_alt || article?.translation?.title || ""}
                decoding="async"
                referrerPolicy="no-referrer"
              />
              {article?.featured_image_alt && (
                <figcaption className={styles.featuredCaption}>
                  {article.featured_image_alt}
                </figcaption>
              )}
            </figure>
          )}

          <div className={styles.articleBody}>
            {paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {article?.gallery_images && article.gallery_images.length > 0 && (
            <div className={styles.articleGallerySection}>
              <h3>{labels.galleryTitle}</h3>
              <div className={styles.articleGalleryGrid}>
                {article.gallery_images.map((item, idx) => {
                  const imgUrl = resolveMediaUrl(item.image);
                  return (
                    imgUrl && (
                      <figure
                        key={`${imgUrl}-${idx}`}
                        className={`${styles.featuredFigure} ${styles.galleryItemFigure}`}
                      >
                        <img
                          src={imgUrl}
                          alt={
                            item.alt_text || item.caption || article.translation?.title || ""
                          }
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                        />
                        {item.caption && (
                          <figcaption className={styles.featuredCaption}>
                            {item.caption}
                          </figcaption>
                        )}
                      </figure>
                    )
                  );
                })}
              </div>
            </div>
          )}

          {article?.attachments && article.attachments.length > 0 && (
            <div className={styles.attachmentsBox}>
              <h3>{labels.attachmentsTitle}</h3>
              <ul>
                {article.attachments.map((att, idx) => (
                  <li key={`${att.title}-${idx}`}>
                    <a
                      href={resolveMediaUrl(att.file) || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      {att.title} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className={styles.articleFooter}>
            <Link className="text-link" href={`/${lang}/news`}>
              {labels.backCta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
