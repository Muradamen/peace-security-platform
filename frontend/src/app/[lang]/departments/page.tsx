import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "../../../components/PageBanner";
import { useTranslations } from "../../../i18n/translations";
import { fetchDepartments, resolveMediaUrl } from "../../../lib/api";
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
    focusLabel: string;
    structureLabel: string;
    structureTitle: string;
    structureDesc: string;
    structureCta: string;
    structureLevels: Array<{ level: string; title: string; detail: string }>;
  }
> = {
  en: {
    subtitle:
      "Specialized operational divisions and institutional structure dedicated to maintaining peace, safety, and governance across Harari Region.",
    sectionLabel: "OPERATIONAL DIVISIONS",
    sectionTitle: "Specialized Units & Responsibilities",
    sectionLead:
      "Explore the functional departments that execute the Bureau's core mandate across Harari Region.",
    focusLabel: "Key Focus Areas:",
    structureLabel: "INSTITUTIONAL HIERARCHY",
    structureTitle: "Organizational Structure",
    structureDesc:
      "Clear accountability connects executive oversight with directorate execution and grassroots woreda and kebele peace committees.",
    structureCta: "View Detailed Structure Chart →",
    structureLevels: [
      {
        level: "Executive Office",
        title: "Head of Bureau & Deputy Leadership",
        detail:
          "Provides strategic direction, inter-agency security coordination, and accountability to the Regional Government.",
      },
      {
        level: "Core Directorates",
        title: "Specialized Operational Departments",
        detail:
          "Leads conflict prevention, public security monitoring, community awareness, and legal compliance.",
      },
      {
        level: "Local Structure",
        title: "Woreda & Kebele Peace Committees",
        detail:
          "Coordinates grassroots dialogue, early warning reporting, and community safety partnerships across neighborhoods.",
      },
    ],
  },
  om: {
    subtitle:
      "Dameewwan hojii addaa fi caasaa dhaabbataa nagaa, tasgabbii fi bulchiinsa gaarii Naannoo Harariitti mirkaneessuuf hojjetan.",
    sectionLabel: "DAMEEWWAN HOJII",
    sectionTitle: "Kutaalee Addaa & Itti Gaafatamummaa",
    sectionLead:
      "Dameewwan hojii Biiroo ergama ijoo Naannoo Hararii keessatti raawwatan ilaalaa.",
    focusLabel: "Xiyyeeffannoo Ijoo:",
    structureLabel: "CAASAA DHAABBATAA",
    structureTitle: "Caasaa Bulchiinsaa fi Qindoominaa",
    structureDesc:
      "Itti gaafatamummaan ifa ta'e hoggansa olaanaa daayirektoreetiwwan hojii fi koreewwan nagaa aanaalee fi gandootaa waliin walitti hidha.",
    structureCta: "Caasaa Guutuu Ilaalaa →",
    structureLevels: [
      {
        level: "Waajjira Hoggansaa",
        title: "Hogganaa Biiroo & Itti Aantota",
        detail:
          "Tarsiimoo olaanaa, qindoomina dhaabbilee nageenyaa fi itti gaafatamummaa mootummaa naannoo hoggana.",
      },
      {
        level: "Daayirektoreetiwwan",
        title: "Dameewwan Hojii Addaa",
        detail:
          "Ittisa wal dhabdee, hordoffii tasgabbii uummataa, hubannoo hawaasaa fi dhimmoota seeraa raawwatu.",
      },
      {
        level: "Caasaa Gadii",
        title: "Koreewwan Nagaa Aanaa & Gandaa",
        detail:
          "Marii hawaasaa, akeekkachiisa duraa fi tumsa nageenya naannoo gandoota keessatti qindeessu.",
      },
    ],
  },
  am: {
    subtitle:
      "በሐረሪ ክልል ሰላምን፣ ደኅንነትንና መልካም አስተዳደርን ለማስጠበቅ የተደራጁ ልዩ የሥራ ክፍሎችና ተቋማዊ መዋቅር።",
    sectionLabel: "የሥራ ክፍሎች",
    sectionTitle: "ልዩ ዳይሬክቶሬቶችና ኃላፊነቶች",
    sectionLead:
      "የቢሮውን ዋና ተልዕኮ በሐረሪ ክልል የሚያስፈጽሙ የሥራ ክፍሎችን ይመልከቱ።",
    focusLabel: "ዋና የትኩረት መስኮች፦",
    structureLabel: "ተቋማዊ መዋቅር",
    structureTitle: "አደረጃጀትና የአመራር ሰንሰለት",
    structureDesc:
      "ግልጽ የተጠያቂነት መዋቅር ከፍተኛ አመራሩን ከሥራ ክፍሎችና ከወረዳና ቀበሌ የሰላም ኮሚቴዎች ጋር ያስተሳስራል።",
    structureCta: "ዝርዝር መዋቅሩን ይመልከቱ →",
    structureLevels: [
      {
        level: "የአመራር ጽ/ቤት",
        title: "የቢሮ ኃላፊና ምክትል ኃላፊዎች",
        detail:
          "ስትራቴጂካዊ አቅጣጫን፣ የጸጥታ ተቋማት ቅንጅትንና ለክልሉ መንግሥት ያለውን ተጠያቂነት ይመራል።",
      },
      {
        level: "ዋና ዳይሬክቶሬቶች",
        title: "ልዩ የሥራ ክፍሎች",
        detail:
          "የግጭት መከላከል፣ የሕዝብ ደኅንነት ክትትል፣ የማኅበረሰብ ግንዛቤና የሕግ አገልግሎቶችን ያከናውናሉ።",
      },
      {
        level: "የታችኛው መዋቅር",
        title: "የወረዳና ቀበሌ የሰላም ኮሚቴዎች",
        detail:
          "የማኅበረሰብ ውይይትን፣ ቅድመ ማስጠንቀቂያንና የአካባቢ ሰላም ትብብርን ያስተባብራሉ።",
      },
    ],
  },
};

const fallbackDepartmentsByLang: Record<
  LanguageCode,
  Array<{
    title: string;
    icon: string;
    desc: string;
    activities: string[];
    image: string;
    director: { title: string; name: string } | null;
  }>
> = {
  en: [
    {
      title: "Peace Building & Conflict Resolution Department",
      icon: "✦",
      desc: "Responsible for organizing public forums, promoting traditional and modern dialogue structures, preventing communal tensions, and fostering sustainable coexistence.",
      activities: [
        "Community dialogue forums",
        "Early-warning conflict prevention",
        "Inter-ethnic and inter-faith peace initiatives",
      ],
      image: "/images/peace_biulding%20directoreate.jpeg",
      director: null,
    },
    {
      title: "Public Security & Law Enforcement Coordination",
      icon: "◎",
      desc: "Collaborates with regional security forces and administrative bodies to monitor safety conditions, uphold the rule of law, and mitigate public security risks.",
      activities: [
        "Safety monitoring & reporting",
        "Rule of law enforcement support",
        "Emergency response coordination",
      ],
      image: "/images/hararipace.jpg",
      director: null,
    },
    {
      title: "Community Engagement & Public Awareness",
      icon: "♧",
      desc: "Builds bridges between citizens and government through educational outreach, youth participation programs, and public awareness campaigns.",
      activities: [
        "Youth peace leadership programs",
        "Public awareness workshops",
        "Civic education on rights and duties",
      ],
      image: "/images/citizen%20discsucion.jpg",
      director: null,
    },
    {
      title: "Legal Affairs & Human Rights Directorate",
      icon: "⚖",
      desc: "Ensures that all Bureau operations strictly adhere to constitutional standards and that citizens' human and democratic rights are actively protected.",
      activities: [
        "Human rights compliance review",
        "Legal advisory services",
        "Policy alignment with regional regulations",
      ],
      image: "/images/banner.jpeg",
      director: null,
    },
  ],
  om: [
    {
      title: "Kutaa Ijaarsa Nagaa & Hiikkaa Wal Dhabdee",
      icon: "✦",
      desc: "Waltajjii marii uummataa qindeessuu, caasaa araaraa aadaa fi ammayyaa cimsuu, fi wal dhabdee duraa ittisuuf hojjeta.",
      activities: [
        "Waltajjiiwwan marii hawaasaa",
        "Ittisa wal dhabdee fi akeekkachiisa duraa",
        "Inisheetiivota nagaa sabaa fi amantiiwwanii",
      ],
      image: "/images/peace_biulding%20directoreate.jpeg",
      director: null,
    },
    {
      title: "Qindoomina Nageenya Uummataa & Kabachiisa Seeraa",
      icon: "◎",
      desc: "Qaamolee nageenyaa naannoo fi bulchiinsa waliin haala tasgabbii hordofuu fi ol'aantummaa seeraa kabachiisuuf tumsaa hojjeta.",
      activities: [
        "Hordoffii fi gabaasa tasgabbii",
        "Deeggarsa kabachiisa seeraa",
        "Qindoomina deebii hatattamaa",
      ],
      image: "/images/hararipace.jpg",
      director: null,
    },
    {
      title: "Hirmaannaa Hawaasaa & Hubannoo Uummataa",
      icon: "♧",
      desc: "Sagantaalee dargaggootaa, leenjii hubannoo fi mariiwwan lammummaaatiin walitti dhufeenya mootummaa fi uummataa cimsa.",
      activities: [
        "Sagantaalee dargaggootaa ambaasaaddaroota nagaa",
        "Workishooppii hubannoo uummataa",
        "Barnoota mirgaa fi dirqama lammummaa",
      ],
      image: "/images/citizen%20discsucion.jpg",
      director: null,
    },
    {
      title: "Daayirektoreetii Dhimmoota Seeraa & Mirgoota Namummaa",
      icon: "⚖",
      desc: "Hojiiwwan Biiroo hundi heera mootummaa fi seerota naannootiin kan walsiman ta'uu fi mirgoonni lammiilee eegamuu mirkaneessa.",
      activities: [
        "Gamaaggama kabajaa mirgoota namummaa",
        "Tajaajila gorsa seeraa",
        "Walsimannaa imaammataa fi seeraa",
      ],
      image: "/images/banner.jpeg",
      director: null,
    },
  ],
  am: [
    {
      title: "የሰላም ግንባታና ግጭት አፈታት የሥራ ክፍል",
      icon: "✦",
      desc: "የሕዝብ ውይይቶችን በማዘጋጀት፣ ባህላዊና ዘመናዊ የሽምግልና ሥርዓቶችን በማጠናከርና ቅድመ ግጭት መከላከልን በመምራት አብሮነትን ያጎለብታል።",
      activities: [
        "የማኅበረሰብ የሰላም ውይይት መድረኮች",
        "ቅድመ ማስጠንቀቂያና ግጭት መከላከል",
        "የብሔረሰቦችና የሃይማኖቶች የሰላም ተነሳሽነቶች",
      ],
      image: "/images/peace_biulding%20directoreate.jpeg",
      director: null,
    },
    {
      title: "የሕዝብ ደኅንነትና የሕግ ማስከበር ቅንጅት ክፍል",
      icon: "◎",
      desc: "ከክልሉ የጸጥታ አካላትና አስተዳደር ጋር በመተባበር የደኅንነት ሁኔታን በመከታተል የሕግ የበላይነትን ያስጠብቃል።",
      activities: [
        "የደኅንነት ክትትልና ሪፖርት",
        "የሕግ ማስከበር ድጋፍ",
        "የአስቸኳይ ጊዜ ምላሽ ቅንጅት",
      ],
      image: "/images/hararipace.jpg",
      director: null,
    },
    {
      title: "የማኅበረሰብ ተሳትፎና የሕዝብ ግንዛቤ ክፍል",
      icon: "♧",
      desc: "በትምህርታዊ ንቅናቄዎች፣ በወጣቶች ተሳትፎና በማኅበረሰብ ውይይቶች በመንግሥትና በሕዝብ መካከል መተማመንን ይገነባል።",
      activities: [
        "የወጣቶች የሰላም አምባሳደሮች መርሃግብር",
        "የሕዝብ ግንዛቤ ማስጨበጫ መድረኮች",
        "የዜግነት መብትና ግዴታ ትምህርት",
      ],
      image: "/images/citizen%20discsucion.jpg",
      director: null,
    },
    {
      title: "የሕግ ጉዳዮችና ሰብአዊ መብቶች ዳይሬክቶሬት",
      icon: "⚖",
      desc: "የቢሮው ተግባራት ከሕገ መንግሥታዊ መርሆዎች ጋር መጣጣማቸውንና የዜጎች ሰብአዊና ዲሞክራሲያዊ መብቶች መከበራቸውን ያረጋግጣል።",
      activities: [
        "የሰብአዊ መብት አፈጻጸም ግምገማ",
        "የሕግ ምክር አገልግሎት",
        "የፖሊሲና ደንብ መጣጣም ክትትል",
      ],
      image: "/images/banner.jpeg",
      director: null,
    },
  ],
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const copy = copyByLang[lang] || copyByLang.en;
  return {
    title: t("nav.departmentsStructure"),
    description: copy.subtitle,
  };
}

export default async function DepartmentsPage({ params }: PageProps) {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const base = `/${lang}`;
  const deptRes = await fetchDepartments(lang);
  const cmsDepartments = deptRes.data?.results ?? [];
  const copy = copyByLang[lang] || copyByLang.en;
  const fallbackDepartments =
    fallbackDepartmentsByLang[lang] || fallbackDepartmentsByLang.en;

  const departments =
    cmsDepartments.length > 0
      ? cmsDepartments.map((d) => ({
          title: d.translation?.name || d.slug,
          icon: "✦",
          desc: d.translation?.description || "",
          activities: d.translation?.responsibilities || [],
          image: resolveMediaUrl(d.image),
          director: d.director_info,
        }))
      : fallbackDepartments;

  return (
    <>
      <PageBanner
        title={t("nav.departmentsStructure")}
        subtitle={copy.subtitle}
        lang={lang}
        breadcrumbs={[{ label: t("nav.about"), href: `${base}/about` }]}
      />

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{copy.sectionLabel}</span>
            <h2>{copy.sectionTitle}</h2>
            <p>{copy.sectionLead}</p>
          </div>

          <div className="grid-2">
            {departments.map((dept) => (
              <div key={dept.title} className={`card ${styles.deptCard}`}>
                {dept.image && (
                  <img
                    src={dept.image}
                    alt={dept.title}
                    className={styles.deptImg}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                )}
                <div className={styles.deptHeader}>
                  <span className={styles.deptIcon} aria-hidden="true">
                    {dept.icon}
                  </span>
                  <div>
                    <h3>{dept.title}</h3>
                    {dept.director && (
                      <small className={styles.directorLine}>
                        {dept.director.title}: {dept.director.name}
                      </small>
                    )}
                  </div>
                </div>
                <p>{dept.desc}</p>
                {dept.activities.length > 0 && (
                  <div className={styles.deptListBox}>
                    <strong>{copy.focusLabel}</strong>
                    <ul>
                      {dept.activities.map((act) => (
                        <li key={act}>{act}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="organizational-structure"
        className={`section bg-light ${styles.anchorSection}`}
      >
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{copy.structureLabel}</span>
            <h2>{copy.structureTitle}</h2>
            <p>{copy.structureDesc}</p>
          </div>

          <div className="grid-3">
            {copy.structureLevels.map((tier) => (
              <article key={tier.level} className={`card ${styles.structureTierCard}`}>
                <span className={styles.tierLabel}>{tier.level}</span>
                <h3>{tier.title}</h3>
                <p>{tier.detail}</p>
              </article>
            ))}
          </div>

          <div className={styles.structureCtaRow}>
            <Link href={`${base}/structure`} className="primary-button">
              {copy.structureCta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
