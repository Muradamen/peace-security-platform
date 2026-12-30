import type { Metadata } from "next";
import PageBanner from "../../../components/PageBanner";
import SearchClient, { type LocalSearchItem } from "../../../components/SearchClient";
import { getSearchableSections } from "../../../data/navigation";
import { API_BASE_URL } from "../../../lib/api";
import { getFallbackNewsArticles } from "../../../lib/newsArticles";
import { getFallbackAnnouncements, getFallbackEvents } from "../../../lib/announcements";
import { getFallbackPublications } from "../../../lib/publications";
import { getFaqCopy } from "../../../lib/faq";
import { buildPageMetadata } from "../../../lib/seo";
import type { LanguageCode } from "../../../types/cms";

interface PageProps {
  params: Promise<{ lang: string }>;
}

const copyByLang: Record<
  LanguageCode,
  {
    pageTitle: string;
    bannerSubtitle: string;
    placeholder: string;
    submitLabel: string;
    clearLabel: string;
    sectionBadge: string;
    emptyText: string;
    initialPrompt: string;
    quickSearchTitle: string;
    resultsCount: string;
    filterAriaLabel: string;
    types: {
      all: string;
      news: string;
      announcement: string;
      event: string;
      publication: string;
      faq: string;
      page: string;
    };
    suggestions: string[];
  }
> = {
  en: {
    pageTitle: "Search Portal",
    bannerSubtitle:
      "Search news, announcements, upcoming events, publications, FAQs, and official Bureau sections.",
    placeholder: "Search news, notices, events, publications, FAQ...",
    submitLabel: "Search",
    clearLabel: "Clear",
    sectionBadge: "Official Bureau Portal Section",
    emptyText: "No matching results found. Try another keyword or select All.",
    initialPrompt:
      "Search across official news, public notices, regional events, publications, FAQs, and portal pages.",
    quickSearchTitle: "Popular Searches",
    resultsCount: "results found",
    filterAriaLabel: "Filter search results by type",
    types: {
      all: "All",
      news: "News",
      announcement: "Announcements",
      event: "Events",
      publication: "Publications",
      faq: "FAQ",
      page: "Pages",
    },
    suggestions: ["991", "Peace", "Police", "Training", "Checklist", "Harari"],
  },
  om: {
    pageTitle: "Barbaacha Marsariitii",
    bannerSubtitle:
      "Oduu, beeksisaalee, taateewwan, maxxansaalee, gaaffilee fi fuulota Biiroo hunda keessa barbaadaa.",
    placeholder: "Oduu, beeksisa, taatee, maxxansa, gaaffii barbaadaa...",
    submitLabel: "Barbaadi",
    clearLabel: "Haqi",
    sectionBadge: "Kutaa Marsariitii Seera Qabeessa Biiroo",
    emptyText: "Bu'aan barbaacha keessan walsimu hin argamne. Jecha biraa yaalaa.",
    initialPrompt:
      "Oduuwwan, beeksisaalee uummataa, taateewwan dhufan, maxxansaalee, gaaffilee fi fuulota Biiroo keessa barbaadaa.",
    quickSearchTitle: "Barbaachaalee Beekamoo",
    resultsCount: "bu'aawwan argaman",
    filterAriaLabel: "Bu'aa barbaachaa gosaan calali",
    types: {
      all: "Hunda",
      news: "Oduu",
      announcement: "Beeksisaalee",
      event: "Taateewwan",
      publication: "Maxxansaalee",
      faq: "Gaaffilee",
      page: "Fuulota",
    },
    suggestions: ["991", "Nagaa", "Poolisii", "Leenjii", "Marii", "Hararii"],
  },
  am: {
    pageTitle: "የድረ-ገጽ ፍለጋ",
    bannerSubtitle:
      "ዜናዎችን፣ ማስታወቂያዎችን፣ መርሃግብሮችን፣ ህትመቶችን፣ ተደጋጋሚ ጥያቄዎችንና የቢሮውን ገጾች ይፈልጉ።",
    placeholder: "ዜና፣ ማስታወቂያ፣ መርሃግብር፣ ሰነድ ወይም ጥያቄ ይፈልጉ...",
    submitLabel: "ፈልግ",
    clearLabel: "አጽዳ",
    sectionBadge: "ይፋዊ የቢሮው ድረ-ገጽ ክፍል",
    emptyText: "ከፍለጋዎ ጋር የሚዛመድ ውጤት አልተገኘም። ሌላ ቃል ይሞክሩ።",
    initialPrompt:
      "በዜናዎች፣ በሕዝብ ማስታወቂያዎች፣ በመጪ መርሃግብሮች፣ በህትመቶች፣ በተደጋጋሚ ጥያቄዎችና በገጾች ውስጥ ይፈልጉ።",
    quickSearchTitle: "ተደጋጋሚ ፍለጋዎች",
    resultsCount: "ውጤቶች ተገኝተዋል",
    filterAriaLabel: "የፍለጋ ውጤቶችን በዓይነት ያጣሩ",
    types: {
      all: "ሁሉም",
      news: "ዜና",
      announcement: "ማስታወቂያዎች",
      event: "መርሃግብሮች",
      publication: "ህትመቶች",
      faq: "ጥያቄዎች",
      page: "ገጾች",
    },
    suggestions: ["991", "ሰላም", "ፖሊስ", "ሥልጠና", "ውይይት", "ሐረሪ"],
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const copy = copyByLang[lang] || copyByLang.en;
  return buildPageMetadata({
    lang,
    path: "/search",
    title: copy.pageTitle,
    description: copy.bannerSubtitle,
  });
}

export default async function SearchPage({ params }: PageProps) {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const base = `/${lang}`;
  const copy = copyByLang[lang] || copyByLang.en;

  const searchableSections = getSearchableSections(lang);
  const articles = getFallbackNewsArticles(lang);
  const announcements = getFallbackAnnouncements(lang);
  const events = getFallbackEvents(lang);
  const publications = getFallbackPublications(lang);
  const faqCopy = getFaqCopy(lang);

  const localIndex: LocalSearchItem[] = [
    ...articles.map((a) => ({
      key: `news:${a.slug}`,
      type: "news" as const,
      title: a.translation?.title || a.slug,
      description: a.translation?.excerpt || "",
      searchText: `${a.translation?.body || ""} ${(a.tags || []).join(" ")}`,
      meta: a.category?.name || "",
      href: `${base}/news/${encodeURIComponent(a.slug)}`,
    })),
    ...announcements.map((item) => ({
      key: `announcement:${item.slug}`,
      type: "announcement" as const,
      title: item.translation?.title || item.slug,
      description: item.translation?.description || "",
      meta: item.category || "",
      href: `${base}/announcements`,
    })),
    ...events.map((ev) => ({
      key: `event:${ev.slug}`,
      type: "event" as const,
      title: ev.translation?.title || ev.slug,
      description: ev.translation?.description || "",
      meta: ev.event_location || ev.category || "",
      href: `${base}/events`,
    })),
    ...publications.map((pub) => ({
      key: `publication:${pub.slug}`,
      type: "publication" as const,
      title: pub.translation?.title || pub.slug,
      description: pub.translation?.description || "",
      meta: pub.category_display || "",
      href: `${base}/publications?category=${encodeURIComponent(pub.category)}#archive`,
    })),
    ...faqCopy.faqs.map((faq) => ({
      key: `faq:${faq.id}`,
      type: "faq" as const,
      title: faq.question,
      description: faq.answer,
      meta: faqCopy.pageTitle,
      href: `${base}/faq#${faq.id}`,
    })),
    ...searchableSections.map((sec) => ({
      key: `page:${sec.href}`,
      type: "page" as const,
      title: sec.title,
      description: copy.sectionBadge,
      searchText: sec.href,
      href: sec.href,
    })),
  ];

  return (
    <>
      <PageBanner title={copy.pageTitle} subtitle={copy.bannerSubtitle} lang={lang} />

      <section className="section">
        <SearchClient
          apiBaseUrl={API_BASE_URL}
          lang={lang}
          base={base}
          labels={{
            placeholder: copy.placeholder,
            submitLabel: copy.submitLabel,
            clearLabel: copy.clearLabel,
            emptyText: copy.emptyText,
            initialPrompt: copy.initialPrompt,
            quickSearchTitle: copy.quickSearchTitle,
            resultsCount: copy.resultsCount,
            sectionBadge: copy.sectionBadge,
            filterAriaLabel: copy.filterAriaLabel,
            types: copy.types,
            suggestions: copy.suggestions,
          }}
          localIndex={localIndex}
        />
      </section>
    </>
  );
}
