import type { Metadata } from "next";
import PageBanner from "../../../components/PageBanner";
import { defaultLang, isLanguageCode } from "../../../i18n/translations";
import { fetchPage } from "../../../lib/api";
import type { LanguageCode } from "../../../types/cms";
import styles from "./page.module.css";

const CONTENT = {
  en: {
    pageTitle: "Mandates & Structure",
    subtitle:
      "Understanding the legal frameworks, organizational architecture, and core functional directorates of the Harari Region Peace and Security Bureau.",
    mandateEyebrow: "STATUTORY POWERS",
    mandateHeading: "Legal Mandates & Powers",
    mandateIntro:
      "Established under the regional executive administration laws of the Harari People's Regional State, the Bureau exercises statutory powers to ensure public safety, peace, and order.",
    mandates: [
      "Formulating and executing regional peace and security policies, strategies, and action plans.",
      "Ensuring the protection of constitutional rights, public order, and the rule of law across all woredas and kebeles.",
      "Coordinating law enforcement agencies, community policing structures, and traditional security frameworks.",
      "Establishing early warning systems to detect, prevent, and resolve community conflicts proactively.",
    ],
    structureEyebrow: "HIERARCHY",
    structureHeading: "Organizational Hierarchy",
    levelLabel: "Level",
    structureIntro:
      "The Bureau is structured to ensure agile coordination between regional leadership, specialized core directorates, and grassroots kebele focal networks.",
    levels: [
      {
        title: "Bureau Head & Executive Leadership",
        desc: "Provides overarching strategic direction, inter-agency coordination, and policy execution.",
      },
      {
        title: "Core Technical Directorates",
        desc: "Includes Peacebuilding & Dialogue, Public Security Coordination, Early Warning, and Legal Compliance.",
      },
      {
        title: "Woreda & Kebele Focal Offices",
        desc: "Grassroots operational units executing community engagement, incident reporting, and localized conflict resolution.",
      },
    ],
  },
  om: {
    pageTitle: "Aangoo & Caasaa",
    subtitle:
      "Ibsa caasaa dhaabbataa, seera aangoo kennuu fi dameewwan hojii Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii.",
    mandateEyebrow: "AANGOO SEERAA",
    mandateHeading: "Aangoo Seeraa & Gahee Hojii",
    mandateIntro:
      "Seera bulchiinsa hojii raawwachiiftuu Naannoo Harariitiin kan hundaa'e, biiroon kun nageenya uummataa fi bittaa seeraa kabachiisuuf aangoo seeraa qaba.",
    mandates: [
      "Tarsiimoo, imaammataa fi karoora hojii nagaa fi nageenyaa naannichaa qopheessuu fi raawwachisuu.",
      "Mirgoota heera mootummaa, nageenya uummataa fi ol'aantummaa seeraa aanaalee fi gandoota hunda keessatti eeguu.",
      "Qaamolee seera kabachiisan, poolisii hawaasaa fi sirnoota nageenyaa aadaa qindoomsuu.",
      "Sirna akeekkachiisa duraa diriirsuudhaan waldhabdee hawaasaa dura dabsuu fi hiikuu.",
    ],
    structureEyebrow: "CAASAA DHAABBATA",
    structureHeading: "Caasaa Dhaabbatichaa",
    levelLabel: "Sadarkaa",
    structureIntro:
      "Biiroon kun qindoomina hogganummaa naannoo, dameewwan ogeeyyii fi caasaa gadi aanaa gandootaa gidduutti akka jiruuf caasaa ammayyaa'aa qaba.",
    levels: [
      {
        title: "Hoggansa Ol'aanaa Biiroo",
        desc: "Tarsiimoo waliigalaa, qindoomina qaamolee fi raawwii imaammataa ni hojjeta.",
      },
      {
        title: "Dameewwan Ogeeyyii Ijoo",
        desc: "Ijaarsa Nagaa & Marii, Qindoomina Nageenyaa Uummataa, Akeekkachiisa Duraa fi Seera.",
      },
      {
        title: "Waajjiraalee Aanaa & Gandaa",
        desc: "Qaamolee gadi aanoo hirmaannaa hawaasaa, gabaasa rakkoo fi hiikkaa waldhabdee raawwatan.",
      },
    ],
  },
  am: {
    pageTitle: "ሥልጣንና መዋቅር",
    subtitle:
      "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ ሕጋዊ ሥልጣኖች፣ ተቋማዊ መዋቅርና ዋና ዋና የሥራ ኃላፊነቶች።",
    mandateEyebrow: "ሕጋዊ ሥልጣኖች",
    mandateHeading: "ሕጋዊ ሥልጣንና ኃላፊነት",
    mandateIntro:
      "በሐረሪ ሕዝብ ክልላዊ መንግሥት አስፈጻሚ አካላት ማቋቋሚያ አዋጅ የተቋቋመው ቢሮው የሕዝብን ሰላም፣ ጸጥታና ሕግ የማስከበር ኃላፊነት አለበት።",
    mandates: [
      "የክልሉን ሰላምና ጸጥታ ፖሊሲዎች፣ ስትራቴጂዎችና የሥራ ዕቅዶች ማዘጋጀትና መተግበር።",
      "በሁሉም ወረዳዎችና ቀበሌዎች ሕገ-መንግሥታዊ መብቶች፣ የህዝብ ሰላምና የሕግ የበላይነት መከበራቸውን ማረጋገጥ።",
      "የሕግ አስከባሪ አካላትን፣ የማኅበረሰብ ፖሊስ አወቃቀሮችንና ባህላዊ የጸጥታ ማዕቀፎችን ማቀናጀት።",
      "የማኅበረሰብ ግጭቶችን አስቀድሞ ለመለየት፣ ለመከላከልና በዘላቂነት ለመፍታት የሚያስችል የቅድመ ማስጠንቀቂያ ሥርዓት መዘርጋት።",
    ],
    structureEyebrow: "ተዋረድና መዋቅር",
    structureHeading: "ተቋማዊ መዋቅር",
    levelLabel: "ደረጃ",
    structureIntro:
      "ቢሮው ከክልል እስከ ቀበሌ ያለው የአስተዳደር ሰንሰለት ጥብቅና ቀልጣፋ እንዲሆን ተደርጎ የተዋቀረ ነው።",
    levels: [
      {
        title: "የቢሮ ኃላፊና ከፍተኛ አስተዳደር",
        desc: "አጠቃላይ ስትራቴጂካዊ መሪነትን፣ የትብብር ሥራዎችንና የፖሊሲ አፈጻጸምን ይመራል።",
      },
      {
        title: "ዋና ዋና የሥራ ክፍሎች",
        desc: "የሰላም ግንባታና ውይይት፣ የሕዝብ ጸጥታ ማስተባበሪያ፣ ቅድመ ማስጠንቀቂያና ሕግ ክፍልን ያካትታል።",
      },
      {
        title: "የወረዳና ቀበሌ መዋቅር",
        desc: "የማኅበረሰብ ተሳትፎን የሚያስተባብሩ፣ ሪፖርቶችን የሚቀበሉና የአካባቢ ግጭቶችን የሚፈቱ መዋቅሮች።",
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

export default async function StructurePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  const currentLang: LanguageCode = isLanguageCode(raw) ? raw : defaultLang;
  const cmsPage = (await fetchPage("structure", currentLang)).data;
  const t = CONTENT[currentLang] || CONTENT.en;
  const pageTitle = cmsPage?.translation?.title || t.pageTitle;
  const pageSubtitle = cmsPage?.translation?.subtitle || t.subtitle;
  const mandateIntro = cmsPage?.translation?.description || t.mandateIntro;
  const structureIntro = cmsPage?.translation?.content || t.structureIntro;

  return (
    <>
      <PageBanner title={pageTitle} subtitle={pageSubtitle} lang={currentLang} />

      <section className="section">
        <div className="container">
          <div className={styles.mandateWrapper}>
            <span className="section-label">{t.mandateEyebrow}</span>
            <h2>{t.mandateHeading}</h2>
            <p className={styles.introText}>{mandateIntro}</p>

            <div className={styles.mandatesGrid}>
              {t.mandates.map((mandate, index) => (
                <div key={mandate} className={`card ${styles.mandateCard}`}>
                  <span className={styles.mandateBadge}>0{index + 1}</span>
                  <p>{mandate}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.structureWrapper}>
            <span className="section-label">{t.structureEyebrow}</span>
            <h2>{t.structureHeading}</h2>
            <p className={styles.introText}>{structureIntro}</p>

            <div className={styles.hierarchyStack}>
              {t.levels.map((level, idx) => (
                <div key={level.title} className={`card ${styles.levelCard}`}>
                  <div className={styles.levelIndicator}>
                    {t.levelLabel} {idx + 1}
                  </div>
                  <div className={styles.levelContent}>
                    <h3>{level.title}</h3>
                    <p>{level.desc}</p>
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
