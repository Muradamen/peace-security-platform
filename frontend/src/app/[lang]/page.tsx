import type { Metadata } from "next";
import Link from "next/link";
import HeroSlider from "../../components/HeroSlider";
import NewsCard from "../../components/NewsCard";
import PartnerSlider from "../../components/PartnerSlider";
import HomepageGalleryShowcase from "../../components/HomepageGalleryShowcase";
import HomepageContactForm from "../../components/HomepageContactForm";
import FacebookPageEmbed from "../../components/FacebookPageEmbed";
import BackToTop from "../../components/BackToTop";
import { useTranslations } from "../../i18n/translations";
import {
  API_BASE_URL,
  fetchHomepage,
  OFFICIAL_FACEBOOK_URL,
  resolveMediaUrl,
  sanitizeUrl,
} from "../../lib/api";
import { HOMEPAGE_COPY } from "../../lib/homepageCopy";
import { resolveInstitutionalIdentity } from "../../lib/institutional";
import { formatArticleDate, mergeNewsArticles } from "../../lib/newsArticles";
import { getPriorityLabels, mergeAnnouncements, mergeEvents } from "../../lib/announcements";
import { mergePublications } from "../../lib/publications";
import { mergePartners } from "../../lib/partners";
import { HARARI_POLICE_FACEBOOK_URL } from "../../lib/emergencyContacts";
import { buildPageMetadata } from "../../lib/seo";
import type { LanguageCode } from "../../types/cms";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const identity = resolveInstitutionalIdentity(lang);
  return buildPageMetadata({
    lang,
    path: "/",
    title: identity.bureauName,
    description: identity.tagline,
    image: "/images/harar.jpg",
  });
}

export default async function HomePage({ params }: PageProps) {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const base = `/${lang}`;
  const copy = HOMEPAGE_COPY[lang] || HOMEPAGE_COPY.en;

  const homepageRes = await fetchHomepage(lang);
  const cms = homepageRes.data;
  const isOffline = homepageRes.offline;
  const identity = resolveInstitutionalIdentity(lang, cms?.site);

  const heroSlides = cms?.hero_slides ?? [];
  const leadershipPage = cms?.leadership_message ?? null;
  const latestNews = mergeNewsArticles(cms?.latest_news, lang);
  const announcements = mergeAnnouncements(cms?.announcements, lang).slice(0, 3);
  const upcomingEvents = mergeEvents(cms?.upcoming_events, lang).slice(0, 3);
  const priorityLabels = getPriorityLabels(lang);
  const partners = mergePartners(cms?.partners, lang);
  const publications = mergePublications(cms?.publications, lang).slice(0, 4);
  const galleryAlbums = cms?.gallery_albums ?? [];
  const socialLinks = cms?.social_links ?? [];
  const contactInfo = cms?.contact ?? null;

  function formatDate(iso: string | null | undefined, fallback = ""): string {
    if (!iso) return fallback;
    const parsed = new Date(iso);
    if (Number.isNaN(parsed.getTime())) return fallback;
    return parsed.toLocaleDateString(
      lang === "om" ? "en-US" : lang === "am" ? "am-ET" : "en-US",
      {
        year: "numeric",
        month: "short",
        day: "numeric",
      }
    );
  }

  function formatFileSize(bytes: number | null | undefined): string {
    if (!bytes || bytes <= 0) return "";
    if (bytes < 1024) return `${bytes} B`;
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(0)} KB`;
    return `${(kb / 1024).toFixed(1)} MB`;
  }

  const leadershipPortrait =
    resolveMediaUrl(leadershipPage?.featured_image) ||
    copy.leadershipSection.bureauHeadPhoto;
  const leadershipTitle =
    leadershipPage?.translation?.title || copy.leadershipSection.bureauHeadName;
  const leadershipSubtitle =
    leadershipPage?.translation?.subtitle || copy.leadershipSection.bureauHeadTitle;
  const leadershipQuote =
    leadershipPage?.translation?.description ||
    leadershipPage?.translation?.content ||
    "";

  const leadArticle = latestNews[0] ?? null;
  const secondaryArticles = latestNews.slice(1, 4);

  const primarySocialUrl =
    socialLinks.find((s) => s.platform.toLowerCase().includes("facebook"))?.url ||
    OFFICIAL_FACEBOOK_URL;

  const galleryPhotos =
    galleryAlbums.length > 0
      ? galleryAlbums.map((album) => ({
          image:
            resolveMediaUrl(album.cover_image) ||
            resolveMediaUrl(album.photos?.[0]?.image) ||
            "/images/harar.jpg",
          alt: album.translation?.title || album.slug,
          title: album.translation?.title || album.slug,
          caption: album.translation?.description || album.category,
        }))
      : copy.gallerySection.items.map((item) => ({
          image: item.image,
          alt: item.alt,
          title: item.title,
          caption: item.caption,
        }));

  return (
    <>
      <HeroSlider
        slides={heroSlides}
        lang={lang}
        offline={isOffline}
        identity={identity}
      />

      {/* 3. About the Bureau */}
      <section
        id="about-bureau"
        className="section"
        aria-labelledby="section-about-heading"
      >
        <div className={`container ${styles.aboutGrid}`}>
          <div>
            <span className="section-label">{copy.aboutSection.eyebrow}</span>
            <h2 id="section-about-heading">
              {cms?.about_page?.translation?.title || copy.aboutSection.heading}
            </h2>

            {cms?.about_page?.translation?.description ? (
              <p className={styles.aboutLeadParagraph}>
                {cms.about_page.translation.description}
              </p>
            ) : null}

            <div className={styles.aboutParagraphs}>
              {copy.aboutSection.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className={styles.mvInlineGrid}>
              <article className={`card ${styles.mvMiniCard}`}>
                <span className="section-label">{copy.aboutSection.visionLabel}</span>
                <p>{copy.aboutSection.visionBody}</p>
              </article>
              <article className={`card ${styles.mvMiniCard}`}>
                <span className="section-label">{copy.aboutSection.missionLabel}</span>
                <p>{copy.aboutSection.missionBody}</p>
              </article>
            </div>

            <div className={styles.inlineLinks}>
              <Link className="primary-button" href={`${base}/about`}>
                {copy.aboutSection.readMoreCta} →
              </Link>
              <Link className={styles.outlineButton} href={`${base}/structure`}>
                {copy.aboutSection.structureCta}
              </Link>
            </div>
          </div>

          <figure className={styles.aboutLogoShowcase}>
            <div className={styles.aboutLogoStage}>
              <div className={styles.aboutLogoKicker}>
                <span className={styles.aboutLogoRule} />
                <span className={styles.aboutLogoEyebrow}>
                  {copy.aboutSection.logoEyebrow}
                </span>
                <span className={styles.aboutLogoRule} />
              </div>

              <div className={styles.aboutLogoPlinth}>
                <img
                  src={identity.logoUrl || copy.aboutSection.image}
                  alt={copy.aboutSection.imageAlt}
                  width={240}
                  height={240}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </div>

              <p className={styles.aboutLogoMotto}>{identity.mottoInline}</p>
            </div>

            <figcaption className={styles.aboutLogoMeta}>
              <div className={styles.aboutLogoIdentity}>
                <strong>{identity.bureauName}</strong>
                <span>{copy.aboutSection.imageCaption}</span>
              </div>

              <dl className={styles.aboutLogoSpecs}>
                <div className={styles.aboutSpecItem}>
                  <dt>{copy.aboutSection.establishedLabel}</dt>
                  <dd className={styles.tabularNums}>
                    {copy.aboutSection.establishedValue}
                  </dd>
                </div>
                <div className={styles.aboutSpecItem}>
                  <dt>{copy.aboutSection.jurisdictionLabel}</dt>
                  <dd>{copy.aboutSection.jurisdictionValue}</dd>
                </div>
                <div className={styles.aboutSpecItem}>
                  <dt>{copy.aboutSection.seatLabel}</dt>
                  <dd>{copy.aboutSection.seatValue}</dd>
                </div>
              </dl>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 4. Three Central Institutional Pillars */}
      <section
        id="core-pillars"
        className="section bg-light"
        aria-labelledby="section-pillars-heading"
      >
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{copy.pillarsSection.eyebrow}</span>
            <h2 id="section-pillars-heading">{copy.pillarsSection.heading}</h2>
            <p>{copy.pillarsSection.lead}</p>
          </div>

          <div className="grid-3">
            {copy.pillarsSection.cards.map((card) => (
              <article key={card.title} className={`card ${styles.pillarVisualCard}`}>
                <div className={styles.pillarPhotoWrap}>
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className={styles.pillarCardBody}>
                  <div className={styles.pillarIconBox} aria-hidden="true">
                    {card.icon === "handshake" && (
                      <svg viewBox="0 0 24 24">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    )}
                    {card.icon === "messages" && (
                      <svg viewBox="0 0 24 24">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        <path d="M8 10h8M8 14h4" />
                      </svg>
                    )}
                    {card.icon === "shield" && (
                      <svg viewBox="0 0 24 24">
                        <path d="M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" />
                        <circle cx="12" cy="11" r="2.5" />
                      </svg>
                    )}
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <Link className={`text-link ${styles.cardLink}`} href={`${base}${card.path}`}>
                    {card.ctaLabel} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Message from the Bureau Head */}
      <section
        id="leadership-message"
        className="section"
        aria-labelledby="section-leadership-heading"
      >
        <div className="container">
          <div className={`card ${styles.leadershipPanel}`}>
            <div className={styles.leadershipMedia}>
              <img
                src={leadershipPortrait}
                alt={
                  leadershipPage?.translation?.title ||
                  copy.leadershipSection.bureauHeadAlt
                }
                className={styles.leadershipPortrait}
                loading="lazy"
                decoding="async"
              />
              <div className={styles.leadershipPortraitMeta}>
                <strong>{leadershipTitle}</strong>
                <span>{leadershipSubtitle}</span>
              </div>
            </div>

            <div className={styles.leadershipBody}>
              <div className={styles.leadershipMetaRow}>
                <span className="section-label">{copy.leadershipSection.eyebrow}</span>
                {leadershipPage && (
                  <>
                    <span className={styles.metaSep} aria-hidden="true">
                      ·
                    </span>
                    <span className={styles.metaNote}>
                      {copy.leadershipSection.verifiedBadge}
                    </span>
                  </>
                )}
              </div>
              <h2 id="section-leadership-heading">
                {copy.leadershipSection.heading}
              </h2>
              <p className={styles.leadershipRole}>
                {copy.leadershipSection.officeLabel}
              </p>

              {leadershipQuote ? (
                <blockquote className={styles.leadershipQuote}>
                  {leadershipQuote}
                </blockquote>
              ) : (
                <div
                  className={`official-notice ${styles.leadershipCmsNotice}`}
                  role="status"
                >
                  {copy.leadershipSection.emptyNotice}
                </div>
              )}

              <div
                className={styles.leadershipHierarchyPreview}
                aria-label={copy.leadershipSection.hierarchyLabel}
              >
                <span className={styles.hierarchyPreviewLabel}>
                  {copy.leadershipSection.hierarchyLabel}
                </span>
                <ol className={styles.hierarchyPreviewList}>
                  {copy.leadershipSection.hierarchyTiers.map((tier) => (
                    <li key={tier.level}>
                      <span className={styles.hierarchyTierTag}>{tier.level}</span>
                      <span>{tier.title}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className={styles.inlineLinks}>
                <Link className="primary-button" href={`${base}/message-from-head`}>
                  {copy.leadershipSection.readMoreCta} →
                </Link>
                <Link className={styles.outlineButton} href={`${base}/leadership`}>
                  {copy.leadershipSection.viewLeadershipCta} →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Our Institutional Responsibilities */}
      <section
        id="responsibilities"
        className="section bg-light"
        aria-labelledby="section-responsibilities-heading"
      >
        <div className="container">
          <div className="section-heading">
            <span className="section-label">
              {copy.responsibilitiesSection.eyebrow}
            </span>
            <h2 id="section-responsibilities-heading">
              {copy.responsibilitiesSection.heading}
            </h2>
            <p>{copy.responsibilitiesSection.lead}</p>
          </div>

          <div className="grid-3">
            {copy.responsibilitiesSection.items.map((item) => (
              <article key={item.code} className={`card ${styles.responsibilityCard}`}>
                <div className={styles.responsibilityThumb}>
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className={styles.responsibilityCode}>{item.code}</span>
                </div>
                <div className={styles.responsibilityBody}>
                  <div className={styles.responsibilityTitleRow}>
                    <span className={styles.responsibilityIcon} aria-hidden="true">
                      {item.icon === "peace" && (
                        <svg viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 3v18M12 12l6.3 6.3M12 12l-6.3 6.3" />
                        </svg>
                      )}
                      {item.icon === "shield" && (
                        <svg viewBox="0 0 24 24">
                          <path d="M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" />
                        </svg>
                      )}
                      {item.icon === "mediation" && (
                        <svg viewBox="0 0 24 24">
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                      )}
                      {item.icon === "community" && (
                        <svg viewBox="0 0 24 24">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                      )}
                      {item.icon === "emergency" && (
                        <svg viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="9" />
                          <polyline points="12 7 12 12 15.5 14" />
                        </svg>
                      )}
                      {item.icon === "education" && (
                        <svg viewBox="0 0 24 24">
                          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                        </svg>
                      )}
                    </span>
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.description}</p>
                  <Link className={`text-link ${styles.cardLink}`} href={`${base}${item.path}`}>
                    {copy.responsibilitiesSection.readMoreCta} →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <p className={styles.legalDisclaimer}>
            {copy.responsibilitiesSection.disclaimer}
          </p>
        </div>
      </section>

      {/* 7. Stakeholder Collaboration */}
      <section
        id="stakeholders"
        className="section"
        aria-labelledby="section-stakeholders-heading"
      >
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{copy.stakeholdersSection.eyebrow}</span>
            <h2 id="section-stakeholders-heading">
              {copy.stakeholdersSection.heading}
            </h2>
            <p>{copy.stakeholdersSection.lead}</p>
          </div>

          <div className={styles.stakeholdersGrid}>
            {copy.stakeholdersSection.groups.map((group) => (
              <article key={group.code} className={`card ${styles.stakeholderCard}`}>
                <span className={styles.serviceCode}>{group.code}</span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </article>
            ))}
          </div>

          <PartnerSlider
            partners={partners}
            lang={lang}
            heading={copy.stakeholdersSection.verifiedPartnersLabel}
            visitSiteLabel={copy.stakeholdersSection.visitSite}
          />
        </div>
      </section>

      {/* 8. Latest News and Updates */}
      <section
        id="latest-news"
        className="section bg-light"
        aria-labelledby="section-news-heading"
      >
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{copy.newsSection.eyebrow}</span>
            <h2 id="section-news-heading">{copy.newsSection.heading}</h2>
            <p>{copy.newsSection.lead}</p>
          </div>

          {leadArticle ? (
            <div className={styles.editorialNewsLayout}>
              <article className={`card ${styles.featuredStoryCard}`}>
                {resolveMediaUrl(leadArticle.featured_image) && (
                  <Link
                    href={`${base}/news/${leadArticle.slug}`}
                    className={styles.featuredStoryThumb}
                  >
                    <img
                      src={resolveMediaUrl(leadArticle.featured_image)!}
                      alt={
                        leadArticle.featured_image_alt ||
                        leadArticle.translation?.title ||
                        leadArticle.slug
                      }
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </Link>
                )}
                <div className={styles.featuredStoryBody}>
                  <div className={styles.metaLine}>
                    <span className={styles.metaCategory}>
                      {leadArticle.category?.name || copy.newsSection.categoryFallback}
                    </span>
                    <span className={styles.metaSep} aria-hidden="true">
                      ·
                    </span>
                    <time>
                      {formatArticleDate(
                        leadArticle.published_at,
                        lang,
                        copy.newsSection.publishedFallback,
                        leadArticle.slug
                      )}
                    </time>
                  </div>
                  <h3>
                    <Link href={`${base}/news/${leadArticle.slug}`}>
                      {leadArticle.translation?.title || leadArticle.slug}
                    </Link>
                  </h3>
                  <p>{leadArticle.translation?.excerpt}</p>
                  <Link className="text-link" href={`${base}/news/${leadArticle.slug}`}>
                    {copy.newsSection.readMoreCta} →
                  </Link>
                </div>
              </article>

              {secondaryArticles.length > 0 && (
                <div className={styles.secondaryStoriesGrid}>
                  {secondaryArticles.map((article) => (
                    <NewsCard
                      key={article.slug}
                      title={article.translation?.title || article.slug}
                      date={formatArticleDate(
                        article.published_at,
                        lang,
                        copy.newsSection.publishedFallback,
                        article.slug
                      )}
                      category={
                        article.category?.name || copy.newsSection.categoryFallback
                      }
                      excerpt={article.translation?.excerpt || ""}
                      href={`${base}/news/${article.slug}`}
                      imageUrl={article.featured_image}
                      imageAlt={
                        article.featured_image_alt ||
                        article.translation?.title ||
                        article.slug
                      }
                      readMoreLabel={`${copy.newsSection.readMoreCta} →`}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className={styles.emptyCmsBox} role="status">
              <p>{t("cms.emptyNews")}</p>
              {isOffline && (
                <p className={styles.offlineSubnote}>{t("cms.offlineNote")}</p>
              )}
            </div>
          )}

          <div className={styles.sectionFooterActions}>
            <Link className="primary-button" href={`${base}/news`}>
              {copy.newsSection.viewAllCta} →
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Announcements and Events */}
      <section
        id="announcements-events"
        className="section"
        aria-labelledby="section-announcements-heading"
      >
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{copy.announcementsSection.eyebrow}</span>
            <h2 id="section-announcements-heading">
              {copy.announcementsSection.heading}
            </h2>
            <p>{copy.announcementsSection.lead}</p>
          </div>

          <div className="grid-2">
            <div className={`card ${styles.publicInfoPanel}`}>
              <div className={styles.panelHeader}>
                <h3>{copy.announcementsSection.announcementsTitle}</h3>
              </div>

              {announcements.length > 0 ? (
                <ul className={styles.infoList}>
                  {announcements.map((item) => (
                    <li key={item.slug}>
                      <div className={styles.infoItemHead}>
                        <span className={styles.metaCategory}>
                          {priorityLabels[item.priority] || priorityLabels.normal}
                        </span>
                        <span className={styles.metaSep} aria-hidden="true">
                          ·
                        </span>
                        <time>{formatDate(item.published_at)}</time>
                      </div>
                      <strong>{item.translation?.title || item.slug}</strong>
                      <p>{item.translation?.description}</p>
                      {item.attachment && (
                        <a
                          href={resolveMediaUrl(item.attachment) || "#"}
                          className="text-link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {copy.announcementsSection.viewDetailsCta} ↗
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.emptyInlineMsg}>{t("cms.emptyAnnouncements")}</p>
              )}
            </div>

            <div className={`card ${styles.publicInfoPanel}`}>
              <div className={styles.panelHeader}>
                <h3>{copy.announcementsSection.eventsTitle}</h3>
              </div>

              {upcomingEvents.length > 0 ? (
                <ul className={styles.infoList}>
                  {upcomingEvents.map((ev) => (
                    <li key={ev.slug}>
                      <div className={styles.infoItemHead}>
                        <time>
                          {formatDate(
                            ev.event_date || ev.published_at,
                            copy.announcementsSection.dateTba
                          )}
                        </time>
                        {ev.event_location && (
                          <>
                            <span className={styles.metaSep} aria-hidden="true">
                              ·
                            </span>
                            <span>{ev.event_location}</span>
                          </>
                        )}
                      </div>
                      <strong>{ev.translation?.title || ev.slug}</strong>
                      <p>{ev.translation?.description}</p>
                      {ev.attachment && (
                        <a
                          href={resolveMediaUrl(ev.attachment) || "#"}
                          className="text-link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {copy.announcementsSection.viewDetailsCta} ↗
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.emptyInlineMsg}>
                  {copy.announcementsSection.emptyEvents}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Publications and Official Documents */}
      <section
        id="publications"
        className="section bg-light"
        aria-labelledby="section-publications-heading"
      >
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{copy.publicationsSection.eyebrow}</span>
            <h2 id="section-publications-heading">
              {copy.publicationsSection.heading}
            </h2>
            <p>{copy.publicationsSection.lead}</p>
          </div>

          <div className={styles.pubCategoriesStrip}>
            {copy.publicationsSection.categoriesList.map((cat) => (
              <Link
                key={cat}
                href={`${base}/publications`}
                className={styles.pubCategoryTile}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                <span>{cat}</span>
              </Link>
            ))}
          </div>

          {publications.length > 0 ? (
            <div className="grid-2">
              {publications.map((pub) => {
                const fileUrl = resolveMediaUrl(pub.document_file);
                const sizeLabel = formatFileSize(pub.file_size_bytes);
                return (
                  <article key={pub.slug} className={`card ${styles.pubCard}`}>
                    <div className={styles.metaLine}>
                      <span className={styles.metaCategory}>
                        {pub.category_display}
                      </span>
                      {pub.published_at && (
                        <>
                          <span className={styles.metaSep} aria-hidden="true">
                            ·
                          </span>
                          <time>{formatDate(pub.published_at)}</time>
                        </>
                      )}
                      <span className={styles.metaSep} aria-hidden="true">
                        ·
                      </span>
                      <span>{sizeLabel || copy.publicationsSection.formatLabel}</span>
                    </div>
                    <h3>{pub.translation?.title || pub.slug}</h3>
                    <p>{pub.translation?.description}</p>
                    {fileUrl && (
                      <a
                        href={fileUrl}
                        className={`text-link ${styles.cardLink}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {copy.publicationsSection.downloadCta} ↗
                      </a>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className={styles.emptyCmsBox} role="status">
              <p>{t("cms.emptyPublications")}</p>
            </div>
          )}

          <div className={styles.sectionFooterActions}>
            <Link className="primary-button" href={`${base}/publications`}>
              {copy.publicationsSection.viewAllCta} →
            </Link>
          </div>
        </div>
      </section>

      {/* 11. Public Awareness — Building a Culture of Peace */}
      <section
        id="public-awareness"
        className={`section ${styles.awarenessBand}`}
        aria-labelledby="section-awareness-heading"
      >
        <div className={`container ${styles.awarenessGrid}`}>
          <div className={styles.awarenessCopy}>
            <span className="section-label light-label">
              {copy.awarenessSection.eyebrow}
            </span>
            <h2 id="section-awareness-heading">{copy.awarenessSection.heading}</h2>
            <p className={styles.awarenessLead}>{copy.awarenessSection.lead}</p>

            <ul className={styles.awarenessThemesList}>
              {copy.awarenessSection.themes.map((theme) => (
                <li key={theme.title}>
                  <strong>{theme.title}</strong>
                  <p>{theme.desc}</p>
                </li>
              ))}
            </ul>

            <Link
              className="primary-button white-button"
              href={`${base}/community-engagement`}
            >
              {copy.awarenessSection.ctaLabel} →
            </Link>
          </div>

          <figure className={styles.awarenessMedia}>
            <img
              src={copy.awarenessSection.image}
              alt={copy.awarenessSection.imageAlt}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      {/* 12. Interactive Photo Gallery */}
      <section
        id="photo-gallery"
        className="section bg-light"
        aria-labelledby="section-gallery-heading"
      >
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{copy.gallerySection.eyebrow}</span>
            <h2 id="section-gallery-heading">{copy.gallerySection.heading}</h2>
            <p>{copy.gallerySection.lead}</p>
          </div>

          <HomepageGalleryShowcase
            photos={galleryPhotos}
            openLightboxLabel={copy.gallerySection.openLightboxLabel}
            closeLabel={copy.gallerySection.closeLabel}
            prevLabel={copy.gallerySection.prevLabel}
            nextLabel={copy.gallerySection.nextLabel}
          />

          <div className={styles.sectionFooterActions}>
            <Link className="primary-button" href={`${base}/gallery`}>
              {copy.gallerySection.viewGalleryCta} →
            </Link>
          </div>
        </div>
      </section>

      {/* 13. Official Facebook Page Embed */}
      <FacebookPageEmbed
        lang={lang}
        pageUrl={primarySocialUrl}
        bureauName={identity.bureauName}
        logoUrl={identity.logoUrl || "/images/bureau-emblem.jpeg"}
        policePageUrl={HARARI_POLICE_FACEBOOK_URL}
        surface="white"
      />

      {/* 14. Contact and Public Communication */}
      <section
        id="contact-communication"
        className="section bg-light"
        aria-labelledby="section-contact-heading"
      >
        <div className={`container ${styles.contactSectionGrid}`}>
          <div>
            <span className="section-label">{copy.contactSection.eyebrow}</span>
            <h2 id="section-contact-heading">{copy.contactSection.heading}</h2>
            <p className={styles.contactLead}>{copy.contactSection.lead}</p>

            <div className={styles.contactCardsStack}>
              <div className={`card ${styles.contactInfoTile}`}>
                <strong>{copy.contactSection.addressLabel}</strong>
                <p>
                  {contactInfo?.office_address || copy.contactSection.defaultAddress}
                </p>
              </div>

              <div className={`card ${styles.contactInfoTile}`}>
                <strong>{copy.contactSection.hoursLabel}</strong>
                <p>{contactInfo?.office_hours || copy.contactSection.defaultHours}</p>
              </div>

              <div className={`card ${styles.contactInfoTile}`}>
                <strong>{copy.contactSection.phoneEmailLabel}</strong>
                {contactInfo?.primary_phone || contactInfo?.official_email ? (
                  <p>
                    {contactInfo.primary_phone && (
                      <span>
                        {contactInfo.primary_phone}
                        <br />
                      </span>
                    )}
                    {contactInfo.official_email && (
                      <span>{contactInfo.official_email}</span>
                    )}
                  </p>
                ) : (
                  <p>{copy.contactSection.verifiedContactPending}</p>
                )}
              </div>

              <div className={`card ${styles.contactInfoTile}`}>
                <strong>{copy.contactSection.socialLabel}</strong>
                <p>
                  <a
                    href={sanitizeUrl(primarySocialUrl, OFFICIAL_FACEBOOK_URL)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    {copy.contactSection.facebookCta} ↗
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className={`card ${styles.homepageFormCard}`}>
            <h3>{copy.contactSection.formTitle}</h3>
            <HomepageContactForm
              apiBaseUrl={API_BASE_URL}
              lang={lang}
              nameLabel={copy.contactSection.nameLabel}
              emailLabel={copy.contactSection.emailLabel}
              subjectLabel={copy.contactSection.subjectLabel}
              subjectPlaceholder={copy.contactSection.subjectPlaceholder}
              subjects={copy.contactSection.subjects}
              messageLabel={copy.contactSection.messageLabel}
              submitLabel={copy.contactSection.submitLabel}
              submittingLabel={copy.contactSection.submittingLabel}
              successMessage={copy.contactSection.successMessage}
              errorMessage={copy.contactSection.errorMessage}
              offlineFormMessage={copy.contactSection.offlineFormMessage}
              networkErrorMessage={copy.contactSection.networkErrorMessage}
              validationMessage={copy.contactSection.validationMessage}
            />
          </div>
        </div>
      </section>

      <BackToTop label={copy.backToTopLabel} />
    </>
  );
}
