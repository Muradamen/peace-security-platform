import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "../../../components/PageBanner";
import EmergencyContactsSection from "../../../components/EmergencyContactsSection";
import { useTranslations } from "../../../i18n/translations";
import { fetchPage } from "../../../lib/api";
import { buildPageMetadata } from "../../../lib/seo";
import type { LanguageCode } from "../../../types/cms";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ lang: string }>;
}

interface PillarItem {
  title: string;
  desc: string;
  image: string;
  alt: string;
}

interface PublicSecurityCopy {
  subtitle: string;
  eyebrow: string;
  heading: string;
  lead: string;
  guidanceTitle: string;
  guidanceBeforeLink: string;
  contactLinkLabel: string;
  guidanceAfterLink: string;
  pillars: PillarItem[];
}

const COPY_BY_LANG: Record<LanguageCode, PublicSecurityCopy> = {
  en: {
    subtitle:
      "Protecting public safety, upholding the rule of law, and maintaining regional stability.",
    eyebrow: "SAFETY & RULE OF LAW",
    heading: "Ensuring a Safe Environment for Every Citizen",
    lead: "Public security in Harari Region is built on constitutional accountability, institutional coordination, and partnership with local communities.",
    guidanceTitle: "Public Safety Guidance:",
    guidanceBeforeLink:
      "For urgent emergencies, dial 991 (Police), 939 (Fire & Disaster), or 907 (Red Cross Ambulance) immediately, or alert your nearest woreda administration. General inquiries can be submitted via our",
    contactLinkLabel: "Contact Page",
    guidanceAfterLink: ".",
    pillars: [
      {
        title: "Rule of Law & Constitutional Order",
        desc: "Ensuring laws are enforced fairly and transparently so that citizens' human and democratic rights remain protected at all times.",
        image: "/images/hararipace.jpg",
        alt: "Regional officials and uniformed police leaders coordinating public safety operations",
      },
      {
        title: "Public Safety Coordination",
        desc: "Working closely with regional security institutions and local administrations to maintain safe neighborhoods, public spaces, and transit corridors.",
        image: "/images/502857545_674657315413823_489846477964214385_n.jpg",
        alt: "Uniformed Harari Region public security personnel standing in ceremonial formation",
      },
      {
        title: "Good Governance & Accountability",
        desc: "Upholding strict professionalism, institutional accountability, and public recognition in every security coordination effort.",
        image: "/images/recognation.jpg",
        alt: "Regional leadership and Bureau Head presenting an institutional recognition award beside the Harari flag",
      },
    ],
  },
  om: {
    subtitle:
      "Nageenya uummataa eeguu, ol'aantummaa seeraa kabachiisuu fi tasgabbii naannichaa mirkaneessuu.",
    eyebrow: "NAGEENYAA FI OL'AANTUMMAA SEERAA",
    heading: "Jiraattota Hundaaf Naannoo Nagaa Mirkaneessuu",
    lead: "Nageenyi uummataa Naannoo Hararii itti gaafatamummaa heera mootummaa, qindoomina dhaabbilee fi tumsa hawaasa naannoo irratti ijaarameera.",
    guidanceTitle: "Gorsa Nageenya Uummataa:",
    guidanceBeforeLink:
      "Balaa hatattamaaf yeroodhuma sana 991 (Poolisii), 939 (Ibiddaa fi Balaa) ykn 907 (Ambulaansii Fannoo Diimaa) irratti bilbilaa ykn waajjira aanaa dhihoo jirutti beeksisaa. Gaaffii waliigalaatiif",
    contactLinkLabel: "Fuula Quunnamtii",
    guidanceAfterLink: " keenya fayyadamaa.",
    pillars: [
      {
        title: "Ol'aantummaa Seeraa fi Sirna Heera Mootummaa",
        desc: "Mirgoonni namoomaa fi dimokiraatawaa lammiilee yeroo hunda akka eegaman seerri haqa qabeessaa fi iftoominaan akka kabajamu taasisuu.",
        image: "/images/hararipace.jpg",
        alt: "Hoggantoonni naannoo fi qondaaltonni poolisii hojii nageenya uummataa qindeessaa",
      },
      {
        title: "Qindoomina Nageenya Uummataa",
        desc: "Gandoota, iddoowwan uummataa fi daandiiwwan geejjibaa nagaa eeguuf qaamolee nageenyaa naannoo fi bulchiinsa naannoo waliin dhiyeenyaan hojjechuu.",
        image: "/images/502857545_674657315413823_489846477964214385_n.jpg",
        alt: "Miseensonni nageenya uummataa Naannoo Hararii uffata seeraatiin hiriiranii",
      },
      {
        title: "Bulchiinsa Gaarii fi Itti Gaafatamummaa",
        desc: "Hojii qindoomina nageenyaa hunda keessatti ogummaa cimaa, itti gaafatamummaa dhaabbataa fi beekamtii uummataa eeguu.",
        image: "/images/recognation.jpg",
        alt: "Hoggansa naannoo fi Hoogganaa Biiroo alaabaa Hararii biratti badhaasa beekamtii kennan",
      },
    ],
  },
  am: {
    subtitle:
      "የሕዝብ ደኅንነትን መጠበቅ፣ የሕግ የበላይነትን ማስከበርና የክልሉን ሰላምና መረጋጋት ማረጋገጥ።",
    eyebrow: "ደኅንነትና የሕግ የበላይነት",
    heading: "ለእያንዳንዱ ዜጋ ሰላማዊ አካባቢን ማረጋገጥ",
    lead: "በሐረሪ ክልል የሕዝብ ጸጥታ በሕገ መንግሥታዊ ተጠያቂነት፣ በተቋማዊ ቅንጅትና በአካባቢ ማኅበረሰብ አጋርነት ላይ የተመሠረተ ነው።",
    guidanceTitle: "የሕዝብ ደኅንነት መመሪያ፦",
    guidanceBeforeLink:
      "ለአስቸኳይ አደጋዎች ወዲያውኑ 991 (ፖሊስ)፣ 939 (እሳትና አደጋ) ወይም 907 (ቀይ መስቀል አምቡላንስ) ይደውሉ ወይም በአቅራቢያው ለሚገኝ የወረዳ አስተዳደር ያሳውቁ። አጠቃላይ ጥያቄዎችን በ",
    contactLinkLabel: "የእውቂያ ገጻችን",
    guidanceAfterLink: " በኩል ማቅረብ ይችላሉ።",
    pillars: [
      {
        title: "የሕግ የበላይነትና ሕገ መንግሥታዊ ሥርዓት",
        desc: "የዜጎች ሰብአዊና ዴሞክራሲያዊ መብቶች ሁልጊዜ እንዲከበሩ ሕጎች በፍትሐዊነትና በግልጽነት እንዲፈጸሙ ማረጋገጥ።",
        image: "/images/hararipace.jpg",
        alt: "የክልሉ አመራሮችና የፖሊስ ኃላፊዎች የሕዝብ ደኅንነት ሥራዎችን ሲያቀናጁ",
      },
      {
        title: "የሕዝብ ደኅንነት ቅንጅት",
        desc: "ሰላማዊ ሰፈሮችን፣ የሕዝብ ቦታዎችንና የትራንስፖርት መስመሮችን ለመጠበቅ ከክልሉ የጸጥታ ተቋማትና ከአካባቢ አስተዳደሮች ጋር በቅርበት መሥራት።",
        image: "/images/502857545_674657315413823_489846477964214385_n.jpg",
        alt: "የሐረሪ ክልል የሕዝብ ጸጥታ አባላት በሥርዓት ተሰልፈው",
      },
      {
        title: "መልካም አስተዳደርና ተጠያቂነት",
        desc: "በሁሉም የጸጥታ ቅንጅት ሥራዎች ላይ ጥብቅ ሙያዊነትን፣ ተቋማዊ ተጠያቂነትንና የሕዝብ አመኔታን ማስጠበቅ።",
        image: "/images/recognation.jpg",
        alt: "የክልል አመራሮችና የቢሮ ኃላፊው ከሐረሪ ሰንደቅ ዓላማ አጠገብ የእውቅና ሽልማት ሲሰጡ",
      },
    ],
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const copy = COPY_BY_LANG[lang];
  const cmsPage = (await fetchPage("public-security", lang)).data;
  return buildPageMetadata({
    lang,
    path: "/public-security",
    title: cmsPage?.translation?.title || t("nav.security"),
    description: cmsPage?.translation?.subtitle || copy.subtitle,
    image: "/images/hararipace.jpg",
  });
}

export default async function PublicSecurityPage({ params }: PageProps) {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const copy = COPY_BY_LANG[lang];
  const base = `/${lang}`;
  const cmsPage = (await fetchPage("public-security", lang)).data;

  return (
    <>
      <PageBanner
        title={cmsPage?.translation?.title || t("nav.security")}
        subtitle={cmsPage?.translation?.subtitle || copy.subtitle}
        lang={lang}
      />

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{copy.eyebrow}</span>
            <h2>{copy.heading}</h2>
            <p>{cmsPage?.translation?.description || copy.lead}</p>
          </div>

          <div className="grid-3">
            {copy.pillars.map((item) => (
              <article key={item.title} className={`card ${styles.securityCard}`}>
                <div className={styles.securityThumb}>
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className={styles.securityBody}>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.noticeWrap}>
            <div className="official-notice">
              <strong>{copy.guidanceTitle}</strong> {copy.guidanceBeforeLink}{" "}
              <Link href={`${base}/contact#emergency-contacts`} className="text-link">
                {copy.contactLinkLabel}
              </Link>
              {copy.guidanceAfterLink}
            </div>
          </div>
        </div>
      </section>

      <EmergencyContactsSection lang={lang} surface="light" />
    </>
  );
}
