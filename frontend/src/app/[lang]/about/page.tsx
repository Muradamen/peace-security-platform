import type { Metadata } from "next";
import PageBanner from "../../../components/PageBanner";
import { defaultLang, isLanguageCode } from "../../../i18n/translations";
import { fetchPage } from "../../../lib/api";
import type { LanguageCode } from "../../../types/cms";
import styles from "./page.module.css";

const CONTENT = {
  en: {
    pageTitle: "About the Bureau",
    subtitle:
      "Institutional overview, mandate, and commitment to sustainable peace, rule of law, and public safety in the Harari People's Regional State.",
    overviewLabel: "INSTITUTIONAL OVERVIEW",
    overviewHeading: "Safeguarding Peace, Unity, and Constitutional Order",
    p1: "The Harari Region Peace and Security Bureau is the primary regional government institution mandated to maintain public peace, protect human and democratic rights, uphold the rule of law, and foster harmonious coexistence across all communities in Harari Region.",
    p2: "Working closely with woreda and kebele administrations, community elders, youth associations, and security institutions, the Bureau leads proactive conflict prevention, community dialogue, and coordinated public safety initiatives.",
    bannerAlt: "Official Harari Region Peace and Security Bureau banner emblem",
    bannerCaption:
      "Official Identity Banner — Harari Region Peace and Security Bureau",
    pillarsTitle: "Key Institutional Pillars",
    pillars: [
      {
        title: "Constitutional Protection",
        desc: "Ensuring every resident's constitutional, human, and democratic rights are respected without discrimination.",
      },
      {
        title: "Preventive Peacebuilding",
        desc: "Strengthening early warning systems, traditional reconciliation mechanisms, and inter-community dialogue.",
      },
      {
        title: "Accountable Governance",
        desc: "Delivering transparent, efficient, and community-centered public safety services across the region.",
      },
    ],
  },
  om: {
    pageTitle: "Waa'ee Biiroo Keenya",
    subtitle:
      "Ibsa waliigalaa, aangoo fi kutannoo Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii nagaa waaraa fi ol'aantummaa seeraa mirkaneessuuf qabu.",
    overviewLabel: "IBSA WALIIGALAA DHAABBATA",
    overviewHeading: "Nagaa, Tokkummaa fi Sirna Heera Mootummaa Eeguu",
    p1: "Biiroon Nageenyaa fi Tasgabbii Naannoo Hararii dhaabbata mootummaa naannoo kan nagaa uummataa eeguu, mirgoota namoomaa fi dimokiraasii kabachiisuu, ol'aantummaa seeraa mirkaneessuu fi waliin jireenya nagaa hawaasa naannichaa cimsuuf hundeeffamedha.",
    p2: "Bulchiinsa aanaalee fi gandootaa, jaarsolii biyyaa, dargaggootaa fi qaamolee nageenyaa waliin qindoominaan hojjechuun ittisaa fi hiikkaa waldhabdee, marii hawaasaa fi nageenya uummataa ni cimsa.",
    bannerAlt:
      "Baannerii eenyummaa seera qabeessa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
    bannerCaption:
      "Baannerii Seera Qabeessa — Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
    pillarsTitle: "Utubaawwan Ijoo Dhaabbatichaa",
    pillars: [
      {
        title: "Eegumsa Heera Mootummaa",
        desc: "Mirgoonni namoomaa fi dimokiraasii lammiilee hundaaf walqixa kabajamuu isaanii mirkaneessuu.",
      },
      {
        title: "Ijaarsa Nagaa Ittisaa",
        desc: "Sirna akeekkachiisa duraa, jaarsummaa aadaa fi marii hawaasaa cimsuu.",
      },
      {
        title: "Bulchiinsa Gaafatamummaa Qabu",
        desc: "Tajaajila nageenya uummataa iftoominaa fi gahumsa qabu kennuu.",
      },
    ],
  },
  am: {
    pageTitle: "ስለ ቢሮው",
    subtitle:
      "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ ተቋማዊ አጠቃላይ እይታ፣ ሥልጣንና ዘላቂ ሰላምን ለማረጋገጥ ያለው ቁርጠኝነት።",
    overviewLabel: "ተቋማዊ አጠቃላይ እይታ",
    overviewHeading: "ሰላምን፣ አንድነትንና ሕገ-መንግሥታዊ ሥርዓትን መጠበቅ",
    p1: "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ የሕዝብን ሰላም ለማስጠበቅ፣ ሰብአዊና ዴሞክራሲያዊ መብቶችን ለማክበር፣ የሕግ የበላይነትን ለማስፈንና በክልሉ ማኅበረሰቦች መካከል ሰላማዊ አብሮ መኖርን ለማጠናከር የተቋቋመ ዋና የክልል መንግሥት ተቋም ነው።",
    p2: "ከወረዳና ቀበሌ አስተዳደሮች፣ ከሀገር ሽማግሌዎች፣ ከወጣቶች ማኅበራትና ከጸጥታ ተቋማት ጋር በቅንጅት በመሥራት ቅድመ ግጭት መከላከልን፣ የማኅበረሰብ ውይይትንና የሕዝብ ደህንነት ሥራዎችን ይመራል።",
    bannerAlt: "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ ይፋዊ መለያ ባነር",
    bannerCaption: "ይፋዊ መለያ ባነር — የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ",
    pillarsTitle: "ዋና ዋና ተቋማዊ ምሰሶዎች",
    pillars: [
      {
        title: "ሕገ-መንግሥታዊ ጥበቃ",
        desc: "የእያንዳንዱ ዜጋ ሕገ-መንግሥታዊ፣ ሰብአዊና ዴሞክራሲያዊ መብቶች ያለ አድልዎ መከበራቸውን ማረጋገጥ።",
      },
      {
        title: "ቅድመ-መከላከል ሰላም ግንባታ",
        desc: "የቅድመ ማስጠንቀቂያ ሥርዓቶችን፣ ባህላዊ የእርቅ እሴቶችንና የማኅበረሰብ ውይይቶችን ማጠናከር።",
      },
      {
        title: "ተጠያቂነት ያለው አስተዳደር",
        desc: "ግልጽ፣ ቀልጣፋና ሕዝብን ማዕከል ያደረገ የሕዝብ ደህንነት አገልግሎት መስጠት።",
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
  const t = CONTENT[lang];
  return { title: t.pageTitle, description: t.subtitle };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  const currentLang: LanguageCode = isLanguageCode(raw) ? raw : defaultLang;
  const cmsPage = (await fetchPage("about", currentLang)).data;
  const t = CONTENT[currentLang] || CONTENT.en;
  const pageTitle = cmsPage?.translation?.title || t.pageTitle;
  const pageSubtitle = cmsPage?.translation?.subtitle || t.subtitle;

  return (
    <>
      <PageBanner title={pageTitle} subtitle={pageSubtitle} lang={currentLang} />

      <section className="section">
        <div className={`container ${styles.aboutGrid}`}>
          <div>
            <span className="section-label">{t.overviewLabel}</span>
            <h2>{t.overviewHeading}</h2>
            <p className={styles.bodyP}>
              {cmsPage?.translation?.description || t.p1}
            </p>
            <p className={styles.bodyP}>
              {cmsPage?.translation?.content || t.p2}
            </p>

            <figure className={styles.aboutBannerFrame}>
              <img
                src="/images/banner.jpeg"
                alt={t.bannerAlt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <figcaption>{t.bannerCaption}</figcaption>
            </figure>
          </div>

          <div className={styles.pillarsBox}>
            <h3>{t.pillarsTitle}</h3>
            <div className={styles.pillarsList}>
              {t.pillars.map((pillar, i) => (
                <div
                  key={pillar.title}
                  className={`card ${styles.pillarCard}`}
                >
                  <span className={styles.pillarNum}>0{i + 1}</span>
                  <div>
                    <h4>{pillar.title}</h4>
                    <p>{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
