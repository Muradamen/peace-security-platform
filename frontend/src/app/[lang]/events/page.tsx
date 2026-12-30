import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "../../../components/PageBanner";
import { useTranslations } from "../../../i18n/translations";
import { fetchAnnouncements, fetchHomepage, resolveMediaUrl } from "../../../lib/api";
import { mergeEvents } from "../../../lib/announcements";
import { buildPageMetadata } from "../../../lib/seo";
import type { Announcement, LanguageCode } from "../../../types/cms";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ lang: string }>;
}

const copyByLang = {
  en: {
    pageTitle: "Upcoming Events",
    subtitle:
      "Scheduled public consultations, peace forums, community dialogues, and institutional programs across Harari Region.",
    newsBreadcrumb: "News & Events",
    eyebrow: "CALENDAR & FORUMS",
    heading: "Scheduled Public Events",
    lead: "Upcoming conferences, awareness sessions, and regional peace forums coordinated by the Bureau.",
    emptyMessage: "No scheduled upcoming events are currently posted in the Bureau calendar.",
    dateTba: "Date TBA",
    locationLabel: "Location",
    detailsLabel: "Event Notice",
    galleryCta: "Explore Media Gallery",
    announcementsCta: "View Announcements",
  },
  om: {
    pageTitle: "Taateewwan Dhufan",
    subtitle:
      "Mariiwwan uummataa, waltajjiiwwan nagaa fi sagantaalee dhaabbataa Naannoo Hararii keessatti karoorfaman.",
    newsBreadcrumb: "Oduu & Taateewwan",
    eyebrow: "KALANDARII & WALTAJJIIWWAN",
    heading: "Taateewwan Karoorfaman",
    lead: "Konfiransiiwwan dhufan, sagantaaleen hubannoo fi mariiwwan nagaa Biiroon qindeessu asitti mul'atu.",
    emptyMessage: "Yeroo ammaa taateewwan haaraa galmeeffaman hin jiran.",
    dateTba: "Guyyaan ni beeksifama",
    locationLabel: "Iddoo",
    detailsLabel: "Beeksisa Taatee",
    galleryCta: "Kuusaa Miidiyaa Ilaali",
    announcementsCta: "Beeksisaalee Ilaali",
  },
  am: {
    pageTitle: "መጪ መርሃግብሮች",
    subtitle:
      "በሐረሪ ክልል የሚካሄዱ የሕዝብ ምክክር መድረኮች፣ የሰላም ጉባኤዎችና ተቋማዊ መርሃግብሮች።",
    newsBreadcrumb: "ዜናና መርሃግብሮች",
    eyebrow: "የመርሃግብር ቀን መቁጠሪያ",
    heading: "መጪ የሕዝብ መርሃግብሮች",
    lead: "በቢሮው የሚዘጋጁ መጪ ጉባኤዎች፣ የግንዛቤ መድረኮችና ክልላዊ የሰላም ውይይቶች።",
    emptyMessage: "በአሁኑ ጊዜ የተመዘገበ መጪ መርሃግብር የለም።",
    dateTba: "ቀኑ ይገለጻል",
    locationLabel: "ቦታ",
    detailsLabel: "የመርሃግብር መረጃ",
    galleryCta: "የሚዲያ ማዕከልን ይመልከቱ",
    announcementsCta: "ማስታወቂያዎችን ይመልከቱ",
  },
} as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const copy = copyByLang[lang];
  return buildPageMetadata({
    lang,
    path: "/events",
    title: copy.pageTitle,
    description: copy.subtitle,
  });
}

export default async function EventsPage({ params }: PageProps) {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const base = `/${lang}`;
  const copy = copyByLang[lang];

  const [annRes, homeRes] = await Promise.all([
    fetchAnnouncements({ lang }),
    fetchHomepage(lang),
  ]);

  const combined: Announcement[] = [
    ...(homeRes.data?.upcoming_events ?? []),
    ...(annRes.data?.results ?? []),
  ];

  const events = mergeEvents(combined, lang);

  function formatDate(iso: string | null | undefined, fallback = ""): string {
    if (!iso) return fallback;
    const parsed = new Date(iso);
    if (Number.isNaN(parsed.getTime())) return fallback;
    return parsed.toLocaleDateString(lang === "am" ? "am-ET" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  return (
    <>
      <PageBanner
        title={copy.pageTitle}
        subtitle={copy.subtitle}
        lang={lang}
        breadcrumbs={[{ label: copy.newsBreadcrumb, href: `${base}/news` }]}
      />

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{copy.eyebrow}</span>
            <h2>{copy.heading}</h2>
            <p>{copy.lead}</p>
          </div>

          {events.length > 0 ? (
            <div className="grid-2">
              {events.map((ev) => {
                const title = ev.translation?.title || ev.slug;
                const desc = ev.translation?.description || "";
                const fileUrl = resolveMediaUrl(ev.attachment);
                return (
                  <article key={ev.slug} className={`card ${styles.eventCard}`}>
                    <div className={styles.eventMeta}>
                      <time>{formatDate(ev.event_date || ev.published_at, copy.dateTba)}</time>
                      {ev.event_location && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>
                            {copy.locationLabel}: {ev.event_location}
                          </span>
                        </>
                      )}
                    </div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                    {fileUrl && (
                      <a
                        href={fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`text-link ${styles.eventLink}`}
                      >
                        {copy.detailsLabel} ↗
                      </a>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className={styles.emptyCmsBox} role="status">
              <p>{copy.emptyMessage}</p>
              {annRes.offline && <p className={styles.offlineNote}>{t("cms.offlineNote")}</p>}
            </div>
          )}

          <div className={styles.relatedActions}>
            <Link href={`${base}/gallery`} className="primary-button">
              {copy.galleryCta} →
            </Link>
            <Link href={`${base}/announcements`} className={styles.outlineButton}>
              {copy.announcementsCta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
