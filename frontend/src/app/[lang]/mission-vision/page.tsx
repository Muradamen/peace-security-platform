import type { Metadata } from "next";
import PageBanner from "../../../components/PageBanner";
import { defaultLang, isLanguageCode } from "../../../i18n/translations";
import { fetchPage } from "../../../lib/api";
import type { LanguageCode } from "../../../types/cms";
import styles from "./page.module.css";

const CONTENT = {
  en: {
    pageTitle: "Mission & Vision",
    subtitle:
      "Our foundational purpose, long-term strategic vision, and core institutional values guiding peace and security in the Harari Region.",
    missionTitle: "Our Mission",
    missionText:
      "To safeguard public peace and security, uphold constitutional order and the rule of law, prevent conflicts proactively, and foster inclusive community participation in cooperation with stakeholders across the Harari People's Regional State.",
    visionTitle: "Our Vision",
    visionText:
      "To build a peaceful, stable, and secure Harari Region where unity, justice, human rights, and sustainable socio-economic development thrive for all residents.",
    valuesEyebrow: "CORE PRINCIPLES",
    valuesTitle: "Core Institutional Values",
    values: [
      {
        title: "Rule of Law",
        desc: "Ensuring impartial, transparent enforcement of laws to protect citizens' rights and public safety.",
      },
      {
        title: "Community Partnership",
        desc: "Believing that true peace is achieved through active collaboration with community elders, youth, and local leaders.",
      },
      {
        title: "Integrity & Accountability",
        desc: "Operating with absolute transparency, professional ethics, and accountability to the people of the region.",
      },
      {
        title: "Inclusivity & Unity",
        desc: "Respecting cultural diversity and fostering peaceful coexistence and mutual trust among all communities.",
      },
    ],
  },
  om: {
    pageTitle: "Ergama & Mul'ata",
    subtitle:
      "Kaayyoo bu'uuraa keenya, mul'ata tarsiimaa yeroo dheeraa fi iddoo fi gatiiwwan bu'uuraa nageenyaa fi nagaqabeessummaa Naannoo Hararii qajeelchan.",
    missionTitle: "Ergama Keenya",
    missionText:
      "Nageenya uummataa eeguu, sirna heera mootummaa fi ol'aantummaa seeraa kabachiisuu, wal dhabdee duraa ittisuu, fi qaamolee dhimmi ilaalu waliin ta'uun hirmaannaa hawaasaa mirkaneessuu.",
    visionTitle: "Mul'ata Keenya",
    visionText:
      "Naannoo Hararii nagaa qabeessa, tasgabbaa'aa fi amansiisaa ta'e kan tokkummaa, haqni, mirgi namoomaa fi guddinni hawaas-dinagdee keessatti dagaagu uumuu.",
    valuesEyebrow: "QABXIILIEE BU'UURAA",
    valuesTitle: "Gatiiwwan Bu'uuraa Dhaabbatichaa",
    values: [
      {
        title: "Ol'aantummaa Seeraa",
        desc: "Mirga lammiilee fi nageenya uummataa eeguuf kabaja seeraa walqixa ta'e kennuu.",
      },
      {
        title: "Qindoomina Hawaasaa",
        desc: "Nagaan dhugaan qindoomina jaarsolii biyyaa, dargaggootaa fi geggeessitoota hawaasaa waliin hojjetamuun argama.",
      },
      {
        title: "Iftoomina & Gaafatamummaa",
        desc: "Iftoomina guutuu, amala oggummaa fi gaafatamummaan uummata naannichaaf hojjechuu.",
      },
      {
        title: "Walta'insa & Tokkummaa",
        desc: "Garaagarummaa aadaa kabajuu fi walta'insa nagaqabeessaa hawaasa hunda gidduutti cimsuu.",
      },
    ],
  },
  am: {
    pageTitle: "ራዕይና ተልዕኮ",
    subtitle:
      "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮን የሚመሩ መሰረታዊ ዓላማችን፣ የረጅም ጊዜ ስትራቴጂያዊ ራዕይና ዋና እሴቶቻችን።",
    missionTitle: "ተልዕኮአችን",
    missionText:
      "የሕዝብን ሰላምና ጸጥታ ማስጠበቅ፣ ሕገ-መንግሥታዊ ሥርዓቱንና የሕግ የበላይነትን ማክበር፣ ግጭቶችን አስቀድሞ መከላከል እና ከባለድርሻ አካላት ጋር በመቀናጀት አካታች የማኅበረሰብ ተሳትፎን ማረጋገጥ።",
    visionTitle: "ራዕያችን",
    visionText:
      "አንድነት፣ ፍትሕ፣ ሰብአዊ መብቶችና ዘላቂ ማኅበራዊ-ኢኮኖሚያዊ ልማት ለሁሉም ነዋሪዎች እውን የሆነባት ሰላማዊ፣ የተረጋጋችና አስተማማኝ ሐረሪ ክልልን መገንባት።",
    valuesEyebrow: "መሠረታዊ መርሆዎች",
    valuesTitle: "ዋና ዋና ተቋማዊ እሴቶች",
    values: [
      {
        title: "የሕግ የበላይነት",
        desc: "የዜጎችን መብትና የሕዝብ ደህንነት ለማረጋገጥ የማያዳላና ግልጽ የሕግ አፈጻጸም ማስፈን።",
      },
      {
        title: "የማኅበረሰብ አጋርነት",
        desc: "እውነተኛ ሰላም የሚገኘው ከሀገር ሽማግሌዎች፣ ወጣቶችና ከአካባቢው መሪዎች ጋር በንቃት በመተባበር መሆኑን ማመን።",
      },
      {
        title: "ታማኝነትና ተጠያቂነት",
        desc: "በፍጹም ግልጽነት፣ በሙያዊ ስነ-ምግባርና ለክልሉ ሕዝብ ባለው ተጠያቂነት መስራት።",
      },
      {
        title: "አካታችነትና አንድነት",
        desc: "የባህል ብዝሃነትን ማክበር እና በሁሉም ማኅበረሰቦች መካከል ሰላማዊ አብሮ መኖርንና መተማመንን ማጎልበት።",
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

export default async function MissionVisionPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  const currentLang: LanguageCode = isLanguageCode(raw) ? raw : defaultLang;
  const cmsPage = (await fetchPage("mission-vision", currentLang)).data;
  const t = CONTENT[currentLang] || CONTENT.en;
  const pageTitle = cmsPage?.translation?.title || t.pageTitle;
  const pageSubtitle = cmsPage?.translation?.subtitle || t.subtitle;
  const missionBody = cmsPage?.translation?.description || t.missionText;
  const visionBody = cmsPage?.translation?.content || t.visionText;

  return (
    <>
      <PageBanner title={pageTitle} subtitle={pageSubtitle} lang={currentLang} />

      <section className="section">
        <div className="container">
          <div className={styles.mvGrid}>
            <div className={`card ${styles.mvCard}`}>
              <div className={styles.iconWrapper}>
                <svg
                  width={24}
                  height={24}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h2>{t.missionTitle}</h2>
              <p>{missionBody}</p>
            </div>

            <div className={`card ${styles.mvCard} ${styles.visionBox}`}>
              <div className={styles.iconWrapper}>
                <svg
                  width={24}
                  height={24}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <circle cx={12} cy={12} r={10} />
                  <path d="m12 16 4-4-4-4" />
                  <path d="M8 12h8" />
                </svg>
              </div>
              <h2>{t.visionTitle}</h2>
              <p>{visionBody}</p>
            </div>
          </div>

          <div>
            <div className={styles.sectionHeaderCenter}>
              <span className="section-label">{t.valuesEyebrow}</span>
              <h2>{t.valuesTitle}</h2>
            </div>

            <div className={styles.valuesGrid}>
              {t.values.map((val, idx) => (
                <div key={val.title} className={`card ${styles.valueCard}`}>
                  <span className={styles.valueNum}>0{idx + 1}</span>
                  <h3>{val.title}</h3>
                  <p>{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
