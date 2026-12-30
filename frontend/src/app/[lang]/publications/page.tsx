import type { Metadata } from "next";
import PageBanner from "../../../components/PageBanner";
import PublicationsFilterGrid, {
  type PublicationCardView,
} from "../../../components/PublicationsFilterGrid";
import { useTranslations } from "../../../i18n/translations";
import { fetchPublications, resolveMediaUrl } from "../../../lib/api";
import { mergePublications } from "../../../lib/publications";
import { buildPageMetadata } from "../../../lib/seo";
import type { LanguageCode } from "../../../types/cms";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ lang: string }>;
}

const copyByLang: Record<
  LanguageCode,
  {
    subtitle: string;
    sectionLabel: string;
    sectionTitle: string;
    sectionLead: string;
    allTab: string;
    reportsTab: string;
    policiesTab: string;
    guidelinesTab: string;
    downloadLabel: string;
    archiveRefLabel: string;
    noMatchesText: string;
    categories: Array<{ key: string; badge: string; title: string; desc: string }>;
  }
> = {
  en: {
    subtitle:
      "Official reports, laws & policies, guidelines, and public information documents from the Bureau.",
    sectionLabel: "DOCUMENT ARCHIVE",
    sectionTitle: "Publications, Reports & Guidelines",
    sectionLead:
      "Access official publications, laws, policies, and administrative guidelines issued by the Harari Region Peace and Security Bureau.",
    allTab: "All Documents",
    reportsTab: "Reports",
    policiesTab: "Laws & Policies",
    guidelinesTab: "Guidelines & Documents",
    downloadLabel: "Download Official Document ↗",
    archiveRefLabel: "Document reference available in archive",
    noMatchesText:
      "No published documents currently match this category filter. Select All Documents to view every category.",
    categories: [
      {
        key: "report",
        badge: "Reports",
        title: "Strategic Plans & Annual Reports",
        desc: "Institutional performance summaries, regional peace and security strategy documents, and annual public reports.",
      },
      {
        key: "policy",
        badge: "Laws & Policies",
        title: "Regional Peace & Security Laws & Policies",
        desc: "Constitutional frameworks, regional proclamations, directives, and institutional mandates governing public security and peace.",
      },
      {
        key: "guideline",
        badge: "Guidelines & Documents",
        title: "Public Guidelines & Directives",
        desc: "Official administrative procedures, community peace committee guidelines, and public safety advisories.",
      },
      {
        key: "research",
        badge: "Research & Education",
        title: "Civic & Peace Education Materials",
        desc: "Educational brochures and awareness resources published in Afaan Oromoo, Amharic, and English.",
      },
    ],
  },
  om: {
    subtitle:
      "Gabaasota seera qabeessa, seeraa fi imaammataalee, qajeelfamootaa fi sanadoota odeeffannoo uummataa Biiroo irraa.",
    sectionLabel: "KUUSAA SANADOOTAA",
    sectionTitle: "Maxxansaalee, Gabaasota & Qajeelfamoota",
    sectionLead:
      "Maxxansaalee seera qabeessa, seerota, imaammataalee fi qajeelfamoota bulchiinsaa Biiroo Nagaa fi Tasgabbii Naannoo Harariin ba'an argadhaa.",
    allTab: "Sanadoota Hunda",
    reportsTab: "Gabaasota",
    policiesTab: "Seeraa & Imaammataalee",
    guidelinesTab: "Qajeelfamoota & Sanadoota",
    downloadLabel: "Sanada Seera Qabeessa Buufadhaa ↗",
    archiveRefLabel: "Ibsi sanadaa kuusaa keessatti argama",
    noMatchesText:
      "Ramaddii filatame kana jalatti yeroo ammaa sanadni maxxanfame hin argamne.",
    categories: [
      {
        key: "report",
        badge: "Gabaasota",
        title: "Karoora Tarsiimoo & Gabaasa Waggaa",
        desc: "Cuunfaa raawwii dhaabbataa, sanadoota tarsiimoo nagaa fi tasgabbii naannoo, fi gabaasa waggaa uummataa.",
      },
      {
        key: "policy",
        badge: "Seeraa & Imaammataalee",
        title: "Seerota & Imaammataalee Nagaa fi Tasgabbii",
        desc: "Bu'uuraalee heera mootummaa, labsiiwwan naannoo, dambiiwwan fi aangoo dhaabbataa nageenya uummataa.",
      },
      {
        key: "guideline",
        badge: "Qajeelfamoota & Sanadoota",
        title: "Qajeelfamoota & Dambiiwwan Uummataa",
        desc: "Adeemsa bulchiinsaa seera qabeessa, qajeelfama koree nagaa hawaasaa fi gorsa tasgabbii uummataa.",
      },
      {
        key: "research",
        badge: "Qorannoo & Barnoota",
        title: "Meeshaalee Barnoota Nagaa & Lammummaa",
        desc: "Birooshoorotaa fi qabeenya hubannoo Afaan Oromoo, Amaariffaa fi Ingiliffaan maxxanfaman.",
      },
    ],
  },
  am: {
    subtitle:
      "ከቢሮው የሚወጡ ይፋዊ ሪፖርቶች፣ ሕጎችና ፖሊሲዎች፣ መመሪያዎችና የሕዝብ መረጃ ሰነዶች።",
    sectionLabel: "የሰነዶች ማኅደር",
    sectionTitle: "ህትመቶች፣ ሪፖርቶችና መመሪያዎች",
    sectionLead:
      "በሐረሪ ክልል ሰላምና ጸጥታ ቢሮ የታተሙ ይፋዊ ሰነዶችን፣ ሕጎችን፣ ፖሊሲዎችንና መመሪያዎችን ያግኙ።",
    allTab: "ሁሉም ሰነዶች",
    reportsTab: "ሪፖርቶች",
    policiesTab: "ሕጎችና ፖሊሲዎች",
    guidelinesTab: "መመሪያዎችና ሰነዶች",
    downloadLabel: "ይፋዊ ሰነዱን ያውርዱ ↗",
    archiveRefLabel: "የሰነድ ማጣቀሻ በማኅደር ውስጥ ይገኛል",
    noMatchesText: "በተመረጠው ምድብ ውስጥ ለጊዜው የታተመ ሰነድ የለም።",
    categories: [
      {
        key: "report",
        badge: "ሪፖርቶች",
        title: "ስትራቴጂካዊ ዕቅዶችና ዓመታዊ ሪፖርቶች",
        desc: "የተቋማዊ አፈጻጸም ማጠቃለያዎች፣ የክልሉ የሰላምና ጸጥታ ስትራቴጂ ሰነዶችና ዓመታዊ ሪፖርቶች።",
      },
      {
        key: "policy",
        badge: "ሕጎችና ፖሊሲዎች",
        title: "የክልሉ የሰላምና ጸጥታ ሕጎችና ፖሊሲዎች",
        desc: "የሕዝብ ደኅንነትንና ሰላምን የሚመሩ ሕገ መንግሥታዊ ማዕቀፎች፣ ክልላዊ አዋጆችና የፖሊሲ ሰነዶች።",
      },
      {
        key: "guideline",
        badge: "መመሪያዎችና ሰነዶች",
        title: "የሕዝብ መመሪያዎችና ደንቦች",
        desc: "ይፋዊ የአስተዳደር ሂደቶች፣ የማኅበረሰብ ሰላም ኮሚቴ መመሪያዎችና የደኅንነት ምክሮች።",
      },
      {
        key: "research",
        badge: "ጥናትና ትምህርት",
        title: "የዜግነትና የሰላም ትምህርት ቁሳቁሶች",
        desc: "በአፋን ኦሮሞ፣ በአማርኛና በእንግሊዝኛ የታተሙ የግንዛቤ ማስጨበጫ ጽሑፎች።",
      },
    ],
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const copy = copyByLang[lang] || copyByLang.en;
  return buildPageMetadata({
    lang,
    path: "/publications",
    title: t("nav.publications"),
    description: copy.subtitle,
  });
}

export default async function PublicationsPage({ params }: PageProps) {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const copy = copyByLang[lang] || copyByLang.en;

  const pubRes = await fetchPublications({ lang });
  const cmsPublications = mergePublications(pubRes.data?.results, lang);

  const filterTabs = [
    { key: "all", label: copy.allTab },
    { key: "report", label: copy.reportsTab },
    { key: "policy", label: copy.policiesTab },
    { key: "guideline", label: copy.guidelinesTab },
  ];

  const pubItems: PublicationCardView[] = cmsPublications.map((pub) => ({
    id: pub.slug,
    category: pub.category,
    badge: pub.category_display,
    title: pub.translation?.title || pub.slug,
    description: pub.translation?.description || "",
    fileUrl: resolveMediaUrl(pub.document_file),
  }));

  const fallbackCategories: PublicationCardView[] = copy.categories.map((cat) => ({
    id: cat.key,
    category: cat.key,
    badge: cat.badge,
    title: cat.title,
    description: cat.desc,
    fileUrl: null,
  }));

  return (
    <>
      <PageBanner
        title={t("nav.publications")}
        subtitle={copy.subtitle}
        lang={lang}
        breadcrumbs={[{ label: t("nav.resources") }]}
      />

      <section id="archive" className={`section ${styles.anchorSection}`}>
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{copy.sectionLabel}</span>
            <h2>{copy.sectionTitle}</h2>
            <p>{copy.sectionLead}</p>
          </div>

          <PublicationsFilterGrid
            tabs={filterTabs}
            tabListLabel={copy.sectionTitle}
            publications={pubItems}
            fallbackCategories={fallbackCategories}
            downloadLabel={copy.downloadLabel}
            archiveRefLabel={copy.archiveRefLabel}
            noMatchesText={copy.noMatchesText}
            emptyCmsMessage={t("cms.emptyPublications")}
            offlineNote={pubRes.offline ? t("cms.offlineNote") : null}
          />
        </div>
      </section>
    </>
  );
}
