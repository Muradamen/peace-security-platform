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
    preventionLabel: string;
    preventionTitle: string;
    preventionDesc: string;
    preventionCta: string;
    prioritiesTitle: string;
    prioritiesSub: string;
    prioritiesList: string[];
    initiatives: Array<{
      id: string;
      title: string;
      desc: string;
      image: string;
      alt: string;
    }>;
  }
> = {
  en: {
    subtitle:
      "Promoting dialogue, conflict prevention, and lasting peaceful coexistence across Harari Region.",
    sectionLabel: "PEACE & COEXISTENCE",
    sectionTitle: "Sustaining Harmony Through Dialogue",
    sectionDesc:
      "Lasting peace grows from mutual respect, open communication, and active participation by every resident of Harari People's Regional State.",
    preventionLabel: "CONFLICT PREVENTION",
    preventionTitle: "Traditional & Institutional Peace Mechanisms",
    preventionDesc:
      "The Bureau works alongside traditional elders, community leaders, and local administrations to identify early risks, mediate disputes fairly, uphold constitutional rights, and ensure all communities benefit equally from stability.",
    preventionCta: "Explore Community Engagement →",
    prioritiesTitle: "Key Conflict Prevention Priorities",
    prioritiesSub: "In partnership with community & inter-religious councils",
    prioritiesList: [
      "Strengthening inter-community trust and peaceful coexistence",
      "Supporting grassroots mediation and early-warning response",
      "Promoting civic awareness around constitutional rights and duties",
      "Coordinating regional peace committees across woredas",
    ],
    initiatives: [
      {
        id: "dialogue",
        title: "Community Dialogue & Reconciliation",
        desc: "Facilitating inclusive public forums where elders, religious leaders, women, and youth address local concerns through constructive dialogue.",
        image: "/images/peace%20biulding.jpg",
        alt: "Traditional elders and religious leaders gathered in a regional peacebuilding dialogue session",
      },
      {
        id: "early-warning",
        title: "Early Warning & Conflict Prevention",
        desc: "Monitoring social tensions at the kebele and woreda levels to resolve disputes peacefully before they escalate.",
        image: "/images/with%20religion%20laeder.jpg",
        alt: "Bureau representatives standing with religious leaders near a historic Harar gate",
      },
      {
        id: "coexistence",
        title: "Unity & Coexistence Programs",
        desc: "Organizing regional dialogue forums and community assemblies to celebrate diversity, mutual respect, and social cohesion.",
        image: "/images/citizen%20discsucion.jpg",
        alt: "Community assembly hall bringing residents, elders, and civic leaders together",
      },
    ],
  },
  om: {
    subtitle:
      "Naannoo Hararii guututti marii, ittisa wal dhabdee fi wajjin jireenya nagaa itti fufaa jajjabeessuu.",
    sectionLabel: "NAGAA & WAJJIN JIREENYA",
    sectionTitle: "Mariidhaan Tasgabbii Waaraa Ijaaruu",
    sectionDesc:
      "Nageenyi waaraan wal kabajaa, marii ifaa fi hirmaannaa dammaqaa jiraattota Naannoo Hararii hundaan ijaarama.",
    preventionLabel: "ITTISA WAL DHABDEE",
    preventionTitle: "Mala Araara Aadaa fi Caasaa Dhaabbataa",
    preventionDesc:
      "Biiroon kun jaarsolii biyyaa, abbootii amantaa fi bulchiinsa naannoo waliin ta'uun mallattoo wal dhabdee dursanii adda baasuu, karaa nagaan furuu fi mirga lammiilee eegsisuuf hojjeta.",
    preventionCta: "Hirmaannaa Hawaasaa Ilaalaa →",
    prioritiesTitle: "Xiyyeeffannoo Ijoo Ittisa Wal Dhabdee",
    prioritiesSub: "Koreewwan hawaasaa fi gumiiwwan amantaa waliin tumsuun",
    prioritiesList: [
      "Amantaa hawaasaa fi wajjin jireenya nagaa cimsuu",
      "Araara gandaa fi deebii akeekkachiisa duraa deeggaruu",
      "Hubannoo mirgaa fi dirqama heera mootummaa guddisuu",
      "Koreewwan nagaa naannoo aanaalee keessatti qindeessuu",
    ],
    initiatives: [
      {
        id: "dialogue",
        title: "Marii Hawaasaa & Araara",
        desc: "Waltajjiiwwan hawaasaa jaarsoliin, abbootiin amantaa, dubartoonnii fi dargaggoonni dhimmoota naannoo mariin itti furan qopheessuu.",
        image: "/images/peace%20biulding.jpg",
        alt: "Jaarsolii fi abbootii amantaa waltajjii marii ijaarsa nagaa irratti",
      },
      {
        id: "early-warning",
        title: "Akeekkachiisa Duraa & Ittisa Wal Dhabdee",
        desc: "Sadarkaa gandaa fi aanaatti mallattoolee wal dhabdee hordofuun osoo hin babal'atin karaa nagaan furuu.",
        image: "/images/with%20religion%20laeder.jpg",
        alt: "Hoggantoota Biiroo fi abbootii amantaa Harar keessatti",
      },
      {
        id: "coexistence",
        title: "Sagantaalee Tokkummaa & Wajjin Jireenyaa",
        desc: "Waltajjiiwwan tokkummaa fi wal kabajaa garaagarummaa hawaasaa kabajan qopheessuu.",
        image: "/images/citizen%20discsucion.jpg",
        alt: "Waltajjii marii hawaasaa Harar keessatti",
      },
    ],
  },
  am: {
    subtitle:
      "በሐረሪ ክልል ውይይትን፣ ግጭት መከላከልንና ዘላቂ ሰላማዊ አብሮነትን ማጠናከር።",
    sectionLabel: "ሰላምና አብሮነት",
    sectionTitle: "በውይይት ዘላቂ ስምምነትን መገንባት",
    sectionDesc:
      "ዘላቂ ሰላም የሚገነባው በመከባበር፣ በግልጽ ውይይትና በሁሉም የሐረሪ ክልል ነዋሪዎች ንቁ ተሳትፎ ነው።",
    preventionLabel: "ግጭት መከላከል",
    preventionTitle: "ባህላዊና ተቋማዊ የሰላም አሠራሮች",
    preventionDesc:
      "ቢሮው ከሀገር ሽማግሌዎች፣ ከሃይማኖት አባቶችና ከአካባቢ አስተዳደር ጋር በመተባበር የግጭት ምልክቶችን አስቀድሞ በመለየት አለመግባባቶችን በፍትሐዊነት ይፈታል።",
    preventionCta: "የማኅበረሰብ ተሳትፎን ይመልከቱ →",
    prioritiesTitle: "ዋና የግጭት መከላከል ቅድሚያዎች",
    prioritiesSub: "ከማኅበረሰብና ከሃይማኖት ተቋማት ጉባኤ ጋር በመተባበር",
    prioritiesList: [
      "በማኅበረሰቦች መካከል መተማመንንና ሰላማዊ አብሮነትን ማጠናከር",
      "የአካባቢ ሽምግልናና የቅድመ ማስጠንቀቂያ ምላሽን መደገፍ",
      "በሕገ መንግሥታዊ መብቶችና ግዴታዎች ላይ ግንዛቤ ማሳደግ",
      "በወረዳዎች የሚገኙ የሰላም ኮሚቴዎችን ማስተባበር",
    ],
    initiatives: [
      {
        id: "dialogue",
        title: "የማኅበረሰብ ውይይትና እርቅ",
        desc: "ሽማግሌዎች፣ የሃይማኖት መሪዎች፣ ሴቶችና ወጣቶች የአካባቢ ጉዳዮችን በገንቢ ውይይት የሚፈቱባቸው መድረኮችን ማመቻቸት።",
        image: "/images/peace%20biulding.jpg",
        alt: "የሀገር ሽማግሌዎችና የሃይማኖት መሪዎች በሰላም ግንባታ ውይይት ላይ",
      },
      {
        id: "early-warning",
        title: "ቅድመ ማስጠንቀቂያና ግጭት መከላከል",
        desc: "በቀበሌና በወረዳ ደረጃ ውጥረቶችን በመከታተል ግጭቶች ሳይባባሱ በሰላማዊ መንገድ መፍታት።",
        image: "/images/with%20religion%20laeder.jpg",
        alt: "የቢሮው ተወካዮች ከሃይማኖት መሪዎች ጋር በሐረር",
      },
      {
        id: "coexistence",
        title: "የአንድነትና አብሮነት መርሃግብሮች",
        desc: "ብዝሃነትን፣ መከባበርንና ማኅበራዊ ትስስርን የሚያጎለብቱ ክልላዊ የውይይት መድረኮችን ማዘጋጀት።",
        image: "/images/citizen%20discsucion.jpg",
        alt: "የማኅበረሰብ የጋራ ምክክር አዳራሽ",
      },
    ],
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const cmsPage = (await fetchPage("peace-building", lang)).data;
  const copy = copyByLang[lang] || copyByLang.en;
  return {
    title: cmsPage?.translation?.title || t("nav.peacebuilding"),
    description: cmsPage?.translation?.subtitle || copy.subtitle,
  };
}

export default async function PeaceBuildingPage({ params }: PageProps) {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const base = `/${lang}`;
  const cmsPage = (await fetchPage("peace-building", lang)).data;
  const copy = copyByLang[lang] || copyByLang.en;

  return (
    <>
      <PageBanner
        title={cmsPage?.translation?.title || t("nav.peacebuilding")}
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
            {copy.initiatives.map((item) => (
              <article key={item.id} className={`card ${styles.initiativeCard}`}>
                <div className={styles.initiativeThumb}>
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className={styles.initiativeBody}>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="conflict-prevention"
        className={`section bg-light ${styles.anchorSection}`}
      >
        <div className={`container ${styles.splitPanel}`}>
          <div>
            <span className="section-label">{copy.preventionLabel}</span>
            <h2>{copy.preventionTitle}</h2>
            <p className={styles.bodyCopy}>{copy.preventionDesc}</p>
            <Link className="primary-button" href={`${base}/community-engagement`}>
              {copy.preventionCta}
            </Link>
          </div>
          <div className="card">
            <div className={styles.prioritiesHeader}>
              <img
                src="/images/partner%20organization.jpg"
                alt="Inter-Religious Council of Harari Region — For Peace, Solidarity and Unity"
                className={styles.partnerSealImg}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3>{copy.prioritiesTitle}</h3>
                <span className={styles.partnerSublabel}>{copy.prioritiesSub}</span>
              </div>
            </div>
            <ul className={styles.checkList}>
              {copy.prioritiesList.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
