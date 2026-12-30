import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "../../../components/PageBanner";
import AnnouncementsFilterGrid, {
  type AnnouncementItemView,
} from "../../../components/AnnouncementsFilterGrid";
import { useTranslations } from "../../../i18n/translations";
import { fetchAnnouncements, fetchHomepage, resolveMediaUrl } from "../../../lib/api";
import { getPriorityLabels, mergeAnnouncements } from "../../../lib/announcements";
import { buildPageMetadata } from "../../../lib/seo";
import type { Announcement, LanguageCode } from "../../../types/cms";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ lang: string }>;
}

const copyByLang = {
  en: {
    pageTitle: "Announcements",
    subtitle:
      "Official public notices, circulars, and urgent advisories issued by the Harari Region Peace and Security Bureau.",
    newsBreadcrumb: "News & Events",
    eyebrow: "PUBLIC NOTICES",
    heading: "Official Announcements",
    lead: "Verified public notices, circulars, and safety directives published by the Bureau.",
    searchPlaceholder: "Search announcements...",
    allPriorities: "All Priorities",
    downloadLabel: "View Attachment",
    emptyFilter: "No announcements match your search or selected priority.",
    eventsCta: "View Upcoming Events",
    newsCta: "View Latest News",
  },
  om: {
    pageTitle: "Beeksisaalee",
    subtitle:
      "Beeksisaalee uummataa seera qabeessaa fi qajeelfamoota Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii irraa ba'an.",
    newsBreadcrumb: "Oduu & Taateewwan",
    eyebrow: "BEEKSISAA UUMMATAA",
    heading: "Beeksisaalee Seera Qabeessa",
    lead: "Beeksisaalee mirkanaa'an, qajeelfamootaa fi akeekkachiisaalee nageenyaa Biiroo irraa ba'an asitti argamu.",
    searchPlaceholder: "Beeksisa barbaadi...",
    allPriorities: "Sadarkaa Hunda",
    downloadLabel: "Sanada Ilaali",
    emptyFilter: "Beeksisni barbaacha ykn sadarkaa filatameen walsimu hin argamne.",
    eventsCta: "Taateewwan Dhufan Ilaali",
    newsCta: "Oduu Haaraa Ilaali",
  },
  am: {
    pageTitle: "ማስታወቂያዎች",
    subtitle:
      "በሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ የሚወጡ ይፋዊ የሕዝብ ማስታወቂያዎችና መመሪያዎች።",
    newsBreadcrumb: "ዜናና መርሃግብሮች",
    eyebrow: "ይፋዊ ማስታወቂያዎች",
    heading: "የቢሮው ማስታወቂያዎች",
    lead: "በቢሮው የሚወጡ የተረጋገጡ የሕዝብ ማስታወቂያዎች፣ መመሪያዎችና የደኅንነት ማሳሰቢያዎች።",
    searchPlaceholder: "ማስታወቂያዎችን ይፈልጉ...",
    allPriorities: "ሁሉም ደረጃዎች",
    downloadLabel: "አባሪውን ይመልከቱ",
    emptyFilter: "ከፍለጋዎ ወይም ከተመረጠው ደረጃ ጋር የሚዛመድ ማስታወቂያ አልተገኘም።",
    eventsCta: "መጪ መርሃግብሮችን ይመልከቱ",
    newsCta: "ወቅታዊ ዜናዎችን ይመልከቱ",
  },
} as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const copy = copyByLang[lang];
  return buildPageMetadata({
    lang,
    path: "/announcements",
    title: copy.pageTitle,
    description: copy.subtitle,
  });
}

export default async function AnnouncementsPage({ params }: PageProps) {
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
    ...(annRes.data?.results ?? []),
    ...(homeRes.data?.announcements ?? []),
  ];

  const announcements = mergeAnnouncements(combined, lang);
  const priorityLabels = getPriorityLabels(lang);

  function formatDate(iso: string | null | undefined): string {
    if (!iso) return "";
    const parsed = new Date(iso);
    if (Number.isNaN(parsed.getTime())) return "";
    return parsed.toLocaleDateString(lang === "am" ? "am-ET" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  const viewItems: AnnouncementItemView[] = announcements.map((item) => ({
    slug: item.slug,
    title: item.translation?.title || item.slug,
    desc: item.translation?.description || "",
    priority: item.priority || "normal",
    formattedDate: formatDate(item.published_at),
    category: item.category || "",
    fileUrl: resolveMediaUrl(item.attachment),
  }));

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

          {viewItems.length > 0 ? (
            <AnnouncementsFilterGrid
              items={viewItems}
              searchPlaceholder={copy.searchPlaceholder}
              allPrioritiesLabel={copy.allPriorities}
              downloadLabel={copy.downloadLabel}
              priorityLabels={priorityLabels}
              emptyFilterMessage={copy.emptyFilter}
            />
          ) : (
            <div className={styles.emptyCmsBox} role="status">
              <p>{t("cms.emptyAnnouncements")}</p>
              {annRes.offline && <p className={styles.offlineNote}>{t("cms.offlineNote")}</p>}
            </div>
          )}

          <div className={styles.relatedActions}>
            <Link href={`${base}/events`} className="primary-button">
              {copy.eventsCta} →
            </Link>
            <Link href={`${base}/news`} className={styles.outlineButton}>
              {copy.newsCta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
