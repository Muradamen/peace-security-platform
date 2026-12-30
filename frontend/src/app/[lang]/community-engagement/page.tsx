import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "../../../components/PageBanner";
import { useTranslations } from "../../../i18n/translations";
import { fetchPage } from "../../../lib/api";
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
    sectionDesc: string;
    awarenessLabel: string;
    awarenessTitle: string;
    awarenessDesc: string;
    awarenessCta: string;
    awarenessPillars: Array<{ title: string; detail: string }>;
    programs: Array<{ title: string; desc: string; image: string; alt: string }>;
  }
> = {
  en: {
    subtitle:
      "Partnering with residents, youth, elders, and civic institutions to co-create lasting peace.",
    sectionLabel: "PUBLIC PARTICIPATION",
    sectionTitle: "Peace Through Shared Responsibility",
    sectionDesc:
      "Community participation and fair representation are core values of the Harari Region Peace and Security Bureau.",
    awarenessLabel: "PUBLIC AWARENESS",
    awarenessTitle: "Civic Education & Peace Culture Campaigns",
    awarenessDesc:
      "Our Public Awareness initiatives equip households, schools, community associations, and local youth networks with practical knowledge on constitutional rights, peaceful dispute resolution, and collective vigilance.",
    awarenessCta: "Explore Peace Guidelines & Publications →",
    awarenessPillars: [
      {
        title: "Constitutional Rights & Civic Duties",
        detail:
          "Outreach sessions explaining legal protections, mutual tolerance, and lawful channels for addressing community concerns.",
      },
      {
        title: "Neighborhood Safety & Early Dialogue",
        detail:
          "Practical neighborhood workshops encouraging residents to communicate constructively and prevent rumors or tensions early.",
      },
      {
        title: "Multilingual Civic Materials",
        detail:
          "Guides, posters, and radio/community announcements delivered in Afaan Oromoo, Amharic, and English across woredas.",
      },
    ],
    programs: [
      {
        title: "Youth Peace Ambassadors",
        desc: "Empowering young people across Harari Region to lead community peace initiatives, civic dialogues, and neighborhood safety partnerships.",
        image: "/images/volurner.jpg",
        alt: "Youth community peace volunteers gathered along the historic stone wall in Harar",
      },
      {
        title: "Public Consultation Forums",
        desc: "Hosting open town-hall consultations so residents can share feedback, report local safety priorities, and collaborate with Bureau officials.",
        image: "/images/citizen%20discsucion.jpg",
        alt: "Regional public consultation forum with elders, women, religious leaders, and residents",
      },
      {
        title: "Civic & Rights Awareness",
        desc: "Delivering public education on constitutional protections, peaceful dispute resolution, and shared civic responsibility.",
        image: "/images/935752588_2669483953465134_9099061856287609615_n.jpeg",
        alt: "Inter-Religious Council and community awareness forum on peace and reconciliation",
      },
    ],
  },
  om: {
    subtitle:
      "Jiraattota, dargaggoota, jaarsolii fi dhaabbilee hawaasaa waliin ta'uun nagaa waaraa uumuu.",
    sectionLabel: "HIRMAANNAA UUMMATAA",
    sectionTitle: "Nagaa Itti Gaafatamummaa Waliiniitiin",
    sectionDesc:
      "Hirmaannaan hawaasaa fi bakka bu'iinsi haqa qabeessi duudhaalee bu'uuraa Biiroo Nagaa fi Tasgabbii Naannoo Harariiti.",
    awarenessLabel: "HUBANNOO UUMMATAA",
    awarenessTitle: "Duula Hubannoo Lammummaa fi Aadaa Nagaa",
    awarenessDesc:
      "Sagantaaleen Hubannoo Uummataa keenya maatii, manneen barnootaa, waldaalee hawaasaa fi dargaggootaaf beekumsa mirga heera mootummaa fi hiikkaa wal dhabdee karaa nagaa ni kennu.",
    awarenessCta: "Qajeelfamoota & Maxxansaalee Ilaalaa →",
    awarenessPillars: [
      {
        title: "Mirgoota Heera Mootummaa & Dirqama Lammummaa",
        detail:
          "Mariiwwan hubannoo waa'ee eegumsa seeraa, wal danda'uu fi karaa seera qabeessa gaaffii hawaasaa dhiyeessuu irratti kennaman.",
      },
      {
        title: "Nageenya Ollaa & Marii Duraa",
        detail:
          "Leenjiiwwan naannoo jiraattonni oduu sobaa ittisuun karaa ijaaraa ta'een akka mari'atan gargaaran.",
      },
      {
        title: "Barreeffamoota Hubannoo Afaan Sadii",
        detail:
          "Qajeelfamootaa fi beeksisaalee Afaan Oromoo, Amaariffaa fi Ingiliffaan aanaalee hunda biraan ga'an.",
      },
    ],
    programs: [
      {
        title: "Ambaasaaddaroota Nagaa Dargaggootaa",
        desc: "Dargaggoonni Naannoo Hararii inisheetiivota nagaa hawaasaa, marii lammummaa fi tumsa nageenya naannoo akka hogganan dandeessisuu.",
        image: "/images/volurner.jpg",
        alt: "Tola ooltota nagaa dargaggoota Harar keessatti",
      },
      {
        title: "Waltajjiiwwan Marii Uummataa",
        desc: "Waltajjii marii ifaa qopheessuun jiraattonni yaada isaanii fi dursa tasgabbii naannoo isaanii akka ibsatan gochuu.",
        image: "/images/citizen%20discsucion.jpg",
        alt: "Waltajjii marii uummataa Harar keessatti",
      },
      {
        title: "Hubannoo Lammummaa & Mirgootaa",
        desc: "Barnoota mirga heera mootummaa, furmaata wal dhabdee nagaa fi itti gaafatamummaa waloo uummataaf kennuu.",
        image: "/images/935752588_2669483953465134_9099061856287609615_n.jpeg",
        alt: "Waltajjii hubannoo hawaasaa fi gumii amantaa",
      },
    ],
  },
  am: {
    subtitle:
      "ዘላቂ ሰላምን በጋራ ለመገንባት ከነዋሪዎች፣ ከወጣቶች፣ ከሽማግሌዎችና ከማኅበረሰብ ተቋማት ጋር መሥራት።",
    sectionLabel: "የሕዝብ ተሳትፎ",
    sectionTitle: "በጋራ ኃላፊነት የሚገነባ ሰላም",
    sectionDesc:
      "የማኅበረሰብ ተሳትፎና ፍትሐዊ ውክልና የሐረሪ ክልል ሰላምና ጸጥታ ቢሮ መሠረታዊ እሴቶች ናቸው።",
    awarenessLabel: "የሕዝብ ግንዛቤ",
    awarenessTitle: "የዜግነት ትምህርትና የሰላም ባህል ንቅናቄ",
    awarenessDesc:
      "የሕዝብ ግንዛቤ መርሃግብሮቻችን ለቤተሰቦች፣ ለትምህርት ቤቶች፣ ለማኅበራትና ለወጣቶች በሕገ መንግሥታዊ መብቶችና በሰላማዊ ግጭት አፈታት ላይ ተግባራዊ ግንዛቤ ይሰጣሉ።",
    awarenessCta: "መመሪያዎችንና ህትመቶችን ይመልከቱ →",
    awarenessPillars: [
      {
        title: "ሕገ መንግሥታዊ መብቶችና የዜግነት ግዴታዎች",
        detail:
          "የሕግ ጥበቃን፣ መቻቻልንና የማኅበረሰብ ጥያቄዎችን በሕጋዊ መንገድ ማቅረብን የሚያስተምሩ መድረኮች።",
      },
      {
        title: "የአካባቢ ደኅንነትና ቅድመ ውይይት",
        detail:
          "ነዋሪዎች አሉባልታንና ውጥረትን አስቀድመው በገንቢ ውይይት እንዲከላከሉ የሚያግዙ አውደ ጥናቶች።",
      },
      {
        title: "በሦስት ቋንቋዎች የተዘጋጁ የግንዛቤ ሰነዶች",
        detail:
          "በአፋን ኦሮሞ፣ በአማርኛና በእንግሊዝኛ በሁሉም ወረዳዎች የሚሰራጩ መመሪያዎችና መልዕክቶች።",
      },
    ],
    programs: [
      {
        title: "የወጣቶች የሰላም አምባሳደሮች",
        desc: "ወጣቶች በሐረሪ ክልል የማኅበረሰብ ሰላም ተነሳሽነቶችንና የአካባቢ ደኅንነት ትብብርን እንዲመሩ ማብቃት።",
        image: "/images/volurner.jpg",
        alt: "የወጣት በጎ ፈቃደኞች በሐረር",
      },
      {
        title: "የሕዝብ ምክክር መድረኮች",
        desc: "ነዋሪዎች አስተያየታቸውንና የደኅንነት ቅድሚያ ጉዳዮችን ከቢሮው ኃላፊዎች ጋር የሚመክሩባቸው ግልጽ መድረኮች።",
        image: "/images/citizen%20discsucion.jpg",
        alt: "ክልላዊ የሕዝብ ምክክር መድረክ",
      },
      {
        title: "የዜግነትና የመብቶች ግንዛቤ",
        desc: "ስለ ሕገ መንግሥታዊ ጥበቃዎች፣ ሰላማዊ ግጭት አፈታትና የጋራ ዜግነታዊ ኃላፊነት ትምህርት መስጠት።",
        image: "/images/935752588_2669483953465134_9099061856287609615_n.jpeg",
        alt: "የሃይማኖት ተቋማትና የማኅበረሰብ ግንዛቤ መድረክ",
      },
    ],
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const cmsPage = (await fetchPage("community-engagement", lang)).data;
  const copy = copyByLang[lang] || copyByLang.en;
  return {
    title: cmsPage?.translation?.title || t("nav.community"),
    description: cmsPage?.translation?.subtitle || copy.subtitle,
  };
}

export default async function CommunityEngagementPage({ params }: PageProps) {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const base = `/${lang}`;
  const cmsPage = (await fetchPage("community-engagement", lang)).data;
  const copy = copyByLang[lang] || copyByLang.en;

  return (
    <>
      <PageBanner
        title={cmsPage?.translation?.title || t("nav.community")}
        subtitle={cmsPage?.translation?.subtitle || copy.subtitle}
        lang={lang}
        breadcrumbs={[{ label: t("nav.services") }]}
      />

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{copy.sectionLabel}</span>
            <h2>{copy.sectionTitle}</h2>
            <p>{cmsPage?.translation?.description || copy.sectionDesc}</p>
          </div>

          <div className="grid-3">
            {copy.programs.map((program) => (
              <article key={program.title} className={`card ${styles.programCard}`}>
                <div className={styles.programThumb}>
                  <img
                    src={program.image}
                    alt={program.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className={styles.programBody}>
                  <h3>{program.title}</h3>
                  <p>{program.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="public-awareness"
        className={`section bg-light ${styles.anchorSection}`}
      >
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{copy.awarenessLabel}</span>
            <h2>{copy.awarenessTitle}</h2>
            <p>{copy.awarenessDesc}</p>
          </div>

          <div className="grid-3">
            {copy.awarenessPillars.map((pillar) => (
              <article key={pillar.title} className={`card ${styles.pillarCard}`}>
                <h3>{pillar.title}</h3>
                <p>{pillar.detail}</p>
              </article>
            ))}
          </div>

          <div className={styles.awarenessCtaRow}>
            <Link href={`${base}/publications`} className="primary-button">
              {copy.awarenessCta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
