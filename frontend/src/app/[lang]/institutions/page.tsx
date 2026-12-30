import type { Metadata } from "next";
import PageBanner from "../../../components/PageBanner";
import InstitutionEmblem from "../../../components/InstitutionEmblem";
import { defaultLang, isLanguageCode } from "../../../i18n/translations";
import { sanitizeUrl } from "../../../lib/api";
import { buildPageMetadata } from "../../../lib/seo";
import type { LanguageCode } from "../../../types/cms";
import styles from "./page.module.css";

interface ResponsibleOrganization {
  code: string;
  category: string;
  name: string;
  description: string;
  logo?: string;
  logoAlt?: string;
  icon?: "shield" | "scale" | "building";
  officialUrl?: string;
  officialLabel?: string;
}

interface InstitutionsPageCopy {
  pageTitle: string;
  subtitle: string;
  aboutLabel: string;
  eyebrow: string;
  heading: string;
  lead: string;
  organizations: ResponsibleOrganization[];
}

const COPY_MAP: Record<LanguageCode, InstitutionsPageCopy> = {
  en: {
    pageTitle: "Responsible Institutions",
    subtitle:
      "Statutory regional law enforcement and security organizations mandated to protect peace, public order, and the rule of law across the Harari People's Regional State.",
    aboutLabel: "About Us",
    eyebrow: "HARARI REGIONAL LAW ENFORCEMENT & SECURITY",
    heading: "Organizations Responsible for Regional Peace & Security",
    lead: "The following regional law enforcement and security institutions hold direct operational authority for safeguarding public safety, maintaining order, and enforcing the rule of law in the Harari Region.",
    organizations: [
      {
        code: "01",
        category: "Statutory Law Enforcement · Regional Policing",
        name: "Harari Police Commission",
        description:
          "Primary regional policing authority responsible for crime prevention, criminal investigation, community policing, traffic safety, and rapid public-order protection across all woredas of the Harari Region.",
        logo: "/images/police%20commision.jpg",
        logoAlt: "Official emblem of the Harari Police Commission",
        officialUrl: "https://web.facebook.com/hararipolice",
        officialLabel: "Official Page",
      },
      {
        code: "02",
        category: "Regional Security Force · Community Defense",
        name: "Harari Region Militia Agency",
        description:
          "Regional security agency mandated to organize, train, and deploy community militia units in coordination with the Bureau and Harari Police Commission to safeguard neighborhoods, public infrastructure, and local peace.",
        icon: "shield",
      },
    ],
  },
  om: {
    pageTitle: "Dhaabbilee Itti Gaafatamummaa Qaban",
    subtitle:
      "Dhaabbilee seera kabachiisanii fi qaamolee nageenyaa Mootummaa Naannoo Hararii keessatti nagaa, tasgabbii uummataa fi ol'aantummaa seeraa eegsisuuf aangoo qaban.",
    aboutLabel: "Waa'ee Keenya",
    eyebrow: "QAAMOLEE SEERA KABACHIISANII FI NAGEENYAA NAANNOO HARARII",
    heading: "Dhaabbilee Nagaa fi Tasgabbii Naannichaaf Itti Gaafataman",
    lead: "Dhaabbileen seera kabachiisanii fi qaamoleen nageenyaa armaan gadii Naannoo Hararii keessatti nageenya uummataa eeguu, tasgabbii mirkaneessuu fi ol'aantummaa seeraa kabachiisuuf itti gaafatamummaa kallattii qabu.",
    organizations: [
      {
        code: "01",
        category: "Seera Kabachiisa · Poolisii Naannoo",
        name: "Harari Police Commission (Komishinii Poolisii Naannoo Hararii)",
        description:
          "Qaama poolisii naannichaa olaanaa ittisa yakkaa, qorannoo yakkaa, poolisii hawaasaa, nageenya tiraafikaa fi eegumsa tasgabbii uummataa aanaalee Naannoo Hararii hunda keessatti raawwatu.",
        logo: "/images/police%20commision.jpg",
        logoAlt: "Mallattoo ofiisaa Komishinii Poolisii Naannoo Hararii",
        officialUrl: "https://web.facebook.com/hararipolice",
        officialLabel: "Fuula Ofiisaa",
      },
      {
        code: "02",
        category: "Humna Nageenyaa Naannoo · Eegumsa Hawaasaa",
        name: "Ejensii Milishaa Naannoo Hararii",
        description:
          "Ejensii nageenyaa naannichaa kan miseensota milishaa gurmeessuu, leenjisuu fi Biiroo Nageenyaa fi Komishinii Poolisii waliin qindoominaan gandoota, bu'uuraalee misoomaa fi nagaa naannoo eegsusu.",
        icon: "shield",
      },
    ],
  },
  am: {
    pageTitle: "ኃላፊነት ያላቸው ተቋማት",
    subtitle:
      "በሐረሪ ሕዝብ ክልላዊ መንግሥት ሰላምን፣ የሕዝብ ጸጥታንና የሕግ የበላይነትን ለማስከበር በሕግ የተቋቋሙ የክልሉ የጸጥታና የሕግ አስከባሪ ተቋማት።",
    aboutLabel: "ስለ እኛ",
    eyebrow: "የሐረሪ ክልል የሕግ አስከባሪና የጸጥታ ተቋማት",
    heading: "ለክልሉ ሰላምና ጸጥታ ኃላፊነት ያላቸው ተቋማት",
    lead: "የሚከተሉት የክልሉ የሕግ አስከባሪና የጸጥታ ተቋማት በሐረሪ ክልል የሕዝብ ደኅንነትን ለመጠበቅ፣ ሰላምን ለማስፈንና የሕግ የበላይነትን ለማስከበር ቀጥተኛ ኃላፊነት አላቸው።",
    organizations: [
      {
        code: "01",
        category: "ሕግ አስከባሪ ተቋም · የክልል ፖሊስ",
        name: "የሐረሪ ክልል ፖሊስ ኮሚሽን (Harari Police Commission)",
        description:
          "በሁሉም የሐረሪ ክልል ወረዳዎች ወንጀልን በመከላከል፣ ወንጀልን በመመርመር፣ የማኅበረሰብ ፖሊስ አገልግሎትን፣ የትራፊክ ደኅንነትንና የሕዝብ ጸጥታን በማስጠበቅ ረገድ ዋና የክልሉ የፖሊስ ተቋም ነው።",
        logo: "/images/police%20commision.jpg",
        logoAlt: "የሐረሪ ክልል ፖሊስ ኮሚሽን ይፋዊ ዓርማ",
        officialUrl: "https://web.facebook.com/hararipolice",
        officialLabel: "ይፋዊ ገጽ",
      },
      {
        code: "02",
        category: "የክልል ጸጥታ አካል · የአካባቢ ጥበቃ",
        name: "የሐረሪ ክልል ሚሊሻ ኤጀንሲ",
        description:
          "ከሰላምና ጸጥታ ቢሮና ከሐረሪ ፖሊስ ኮሚሽን ጋር በቅንጅት የማኅበረሰብ ሚሊሻ አባላትን በማደራጀት፣ በማሠልጠንና በማሠማራት ቀበሌዎችን፣ የልማት መሠረተ ልማቶችንና የአካባቢ ሰላምን የሚጠብቅ የጸጥታ ኤጀንሲ ነው።",
        icon: "shield",
      },
    ],
  },
};

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "om" }, { lang: "am" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang: LanguageCode = isLanguageCode(raw) ? raw : defaultLang;
  const copy = COPY_MAP[lang];
  return buildPageMetadata({
    lang,
    path: "/institutions",
    title: copy.pageTitle,
    description: copy.subtitle,
  });
}

export default async function InstitutionsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  const lang: LanguageCode = isLanguageCode(raw) ? raw : defaultLang;
  const copy = COPY_MAP[lang];
  const base = `/${lang}`;

  return (
    <>
      <PageBanner
        title={copy.pageTitle}
        subtitle={copy.subtitle}
        lang={lang}
        breadcrumbs={[{ label: copy.aboutLabel, href: `${base}/about` }]}
      />

      <section
        className="section"
        aria-labelledby="responsible-org-heading"
        lang={lang}
      >
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{copy.eyebrow}</span>
            <h2 id="responsible-org-heading">{copy.heading}</h2>
            <p>{copy.lead}</p>
          </div>

          <div className={`grid-2 ${styles.institutionsGrid}`}>
            {copy.organizations.map((org) => (
              <article
                key={org.code}
                className={`card ${styles.institutionCard}`}
              >
                <div className={styles.instCardTop}>
                  <InstitutionEmblem
                    logo={org.logo}
                    logoAlt={org.logoAlt}
                    name={org.name}
                    icon={org.icon}
                    wrapperClassName={styles.instEmblem}
                    fallbackClassName={styles.instIconFallback}
                  />

                  <div className={styles.instMetaWrap}>
                    <div className={styles.instMetaLine}>
                      <span className={styles.instCode}>{org.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{org.category}</span>
                    </div>
                    <h3>{org.name}</h3>
                  </div>
                </div>

                <p className={styles.instDesc}>{org.description}</p>

                {org.officialUrl && org.officialLabel && (
                  <div className={styles.instActions}>
                    <a
                      href={sanitizeUrl(org.officialUrl, "#")}
                      className={`text-link ${styles.instOfficialLink}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{org.officialLabel}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
