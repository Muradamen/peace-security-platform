import SiteHeader from "../../components/SiteHeader";
import UrgentNoticeBanner from "../../components/UrgentNoticeBanner";
import EmergencyBar from "../../components/EmergencyBar";
import Footer from "../../components/Footer";
import LangDocumentSync from "../../components/LangDocumentSync";
import {
  defaultLang,
  isLanguageCode,
  useTranslations,
  type LanguageCode,
} from "../../i18n/translations";
import {
  fetchAnnouncements,
  fetchContactInfo,
  fetchInstitutionalIdentity,
  fetchSocialLinks,
  OFFICIAL_FACEBOOK_URL,
} from "../../lib/api";
import { mergeAnnouncements } from "../../lib/announcements";
import { resolveInstitutionalIdentity } from "../../lib/institutional";
import { getSiteOrigin, safeJsonLd } from "../../lib/seo";

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "om" }, { lang: "am" }];
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const pageLanguage: LanguageCode = isLanguageCode(rawLang)
    ? rawLang
    : defaultLang;
  const t = useTranslations(pageLanguage);

  const [siteRes, contactRes, socialRes, annRes] = await Promise.all([
    fetchInstitutionalIdentity(pageLanguage),
    fetchContactInfo(pageLanguage),
    fetchSocialLinks(),
    fetchAnnouncements({ lang: pageLanguage }),
  ]);

  const identity = resolveInstitutionalIdentity(
    pageLanguage,
    siteRes.data ?? null
  );
  const contact = contactRes.data?.contact ?? null;
  const socialLinks = socialRes.data?.results ?? [];
  const mergedAnnouncements = mergeAnnouncements(annRes.data?.results, pageLanguage);
  const urgentNotice =
    mergedAnnouncements.find((item) => item.priority === "urgent") || null;

  const alertLabels = {
    en: { badge: "Safety Alert", cta: "View Notice", dismiss: "Dismiss alert" },
    om: { badge: "Akeekkachiisa", cta: "Beeksisa Ilaali", dismiss: "Cufi" },
    am: { badge: "ማሳሰቢያ", cta: "ዝርዝር ይመልከቱ", dismiss: "ዝጋ" },
  }[pageLanguage];

  const origin = getSiteOrigin();
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "GovernmentOrganization",
        name: identity.bureauName,
        url: `${origin}/${pageLanguage}`,
        logo: `${origin}/images/bureau-emblem.jpeg`,
        sameAs: [OFFICIAL_FACEBOOK_URL],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Harar",
          addressRegion: "Harari People's Regional State",
          addressCountry: "ET",
        },
        contactPoint: [
          { "@type": "ContactPoint", telephone: "991", contactType: "emergency", areaServed: "ET" },
          { "@type": "ContactPoint", telephone: "939", contactType: "emergency", areaServed: "ET" },
          { "@type": "ContactPoint", telephone: "907", contactType: "emergency", areaServed: "ET" },
        ],
      },
      {
        "@type": "WebSite",
        name: identity.bureauName,
        url: `${origin}/${pageLanguage}`,
        inLanguage: pageLanguage,
        potentialAction: {
          "@type": "SearchAction",
          target: `${origin}/${pageLanguage}/search?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <div id="top" className="page-wrapper" lang={pageLanguage}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(orgJsonLd) }}
      />
      <LangDocumentSync lang={pageLanguage} />
      <a href="#main-content" className="skip-link">
        {t("header.skipToContent")}
      </a>
      {urgentNotice && (
        <UrgentNoticeBanner
          id={urgentNotice.slug}
          label={alertLabels.badge}
          title={urgentNotice.translation?.title || urgentNotice.slug}
          href={`/${pageLanguage}/announcements`}
          ctaLabel={alertLabels.cta}
          dismissLabel={alertLabels.dismiss}
        />
      )}
      <SiteHeader
        lang={pageLanguage}
        identity={identity}
        socialLinks={socialLinks}
      />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <EmergencyBar lang={pageLanguage} />
      <Footer
        lang={pageLanguage}
        identity={identity}
        contact={contact}
        socialLinks={socialLinks}
      />
    </div>
  );
}
