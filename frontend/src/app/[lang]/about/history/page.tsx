import type { Metadata } from "next";
import PageBanner from "../../../../components/PageBanner";
import { defaultLang, isLanguageCode } from "../../../../i18n/translations";
import { fetchPage } from "../../../../lib/api";
import type { LanguageCode } from "../../../../types/cms";
import styles from "./page.module.css";

const COPY = {
  en: {
    pageTitle: "History of the Bureau",
    subtitle:
      "Institutional evolution and mandate of peace and security governance in Harari Region.",
    aboutLabel: "About Us",
    label: "INSTITUTIONAL HERITAGE",
    heading: "Safeguarding Peaceful Coexistence in Harari Region",
    p1: "The Harari Region Peace and Security Bureau was established under the regional executive mandate of the Harari People's Regional State to coordinate public safety, uphold constitutional and human rights, and strengthen Harar's longstanding culture of peaceful coexistence, mutual respect, and community dialogue.",
    p2: "Drawing upon the historic traditions of the Jugol heritage city—recognized internationally as a City of Peace—the Bureau bridges community elders, religious councils, youth volunteers, and statutory security institutions to prevent conflict and protect public stability.",
    photo1Alt:
      "Historic carved wooden cultural heritage door and architecture in Harar",
    photo1Caption: "Cultural heritage and living traditions of Harar",
    photo2Alt: "Historic entrance and urban panorama of the walled city of Harar",
    photo2Caption: "Jugol — Historic City of Peace in Harari Region",
  },
  om: {
    pageTitle: "Seenaa Biiroo Keenya",
    subtitle:
      "Guddina dhaabbataa fi aangoo bulchiinsa nageenyaa fi tasgabbii Naannoo Hararii.",
    aboutLabel: "Waa'ee Keenya",
    label: "DUUDHAA DHAABBATA",
    heading: "Waliin Jireenya Nagaa Naannoo Hararii Eeguu",
    p1: "Biiroon Nageenyaa fi Tasgabbii Naannoo Hararii aangoo raawwachiiftuu Mootummaa Naannoo Hararii jalatti nageenya uummataa qindeessuu, mirgoota heeraa fi namoomaa kabachiisuu fi aadaa waliin jireenya nagaa fi marii hawaasaa Harar cimsuuf hundeeffame.",
    p2: "Duudhaa seena-qabeessa Magaalaa Jugol kan Magaalaa Nagaa jedhamuun beekamtu irratti hundaa'uun, jaarsolii biyyaa, abbootii amantaa, dargaggootaa fi dhaabbilee nageenyaa walitti fiduun waldhabdee ittisuu fi tasgabbii hawaasaa mirkaneessa.",
    photo1Alt: "Balbala muka qoramee seena-qabeessa fi ijaarsa aadaa Harar",
    photo1Caption: "Hambaa aadaa fi duudhaa jireenyaa Harar",
    photo2Alt: "Seensa seena-qabeessaa fi mul'ata magaalaa dallaa Jugol Harar",
    photo2Caption: "Jugol — Magaalaa Nagaa Naannoo Hararii",
  },
  am: {
    pageTitle: "የቢሮው ታሪክ",
    subtitle: "በሐረሪ ክልል የሰላምና ጸጥታ አስተዳደር ተቋማዊ ዕድገትና ሥልጣን።",
    aboutLabel: "ስለ እኛ",
    label: "ተቋማዊ ቅርስና ታሪክ",
    heading: "በሐረሪ ክልል ሰላማዊ አብሮ መኖርን መጠበቅ",
    p1: "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ በሐረሪ ሕዝቦች ክልላዊ መንግሥት አስፈጻሚ ሥልጣን ሥር የሕዝብን ደህንነት ለማቀናጀት፣ ሕገ-መንግሥታዊና ሰብአዊ መብቶችን ለማስከበር እና የሐረርን የረጅም ዘመን የሰላማዊ አብሮ መኖር፣ የመከባበርና የውይይት ባህል ለማጠናከር የተቋቋመ ነው።",
    p2: "የሰላም ከተማ በመባል በምትታወቀው ታሪካዊቷ ጀጎል ከተማ መልካም እሴቶች ላይ በመመሥረት የሀገር ሽማግሌዎችን፣ የሃይማኖት ምክር ቤቶችን፣ የወጣት በጎ ፈቃደኞችን እና የጸጥታ ተቋማትን በማቀናጀት ግጭትን ይከላከላል።",
    photo1Alt: "በሐረር የሚገኝ ታሪካዊ የእንጨት ቅርጻቅርጽ በርና ባህላዊ ሥነ-ሕንፃ",
    photo1Caption: "የሐረር ታሪካዊ የባህል ቅርስና እሴቶች",
    photo2Alt: "የታሪካዊቷ ጀጎል ከተማ መግቢያና የሐረር ገጽታ",
    photo2Caption: "ጀጎል — በሐረሪ ክልል የሰላም ከተማ",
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
  const copy = COPY[lang];
  return { title: copy.pageTitle, description: copy.subtitle };
}

export default async function HistoryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  const lang: LanguageCode = isLanguageCode(raw) ? raw : defaultLang;
  const cmsPage = (await fetchPage("history", lang)).data;
  const copy = COPY[lang] || COPY.en;

  return (
    <>
      <PageBanner
        title={cmsPage?.translation?.title || copy.pageTitle}
        subtitle={cmsPage?.translation?.subtitle || copy.subtitle}
        lang={lang}
        breadcrumbs={[{ label: copy.aboutLabel, href: `/${lang}/about` }]}
      />

      <section className="section">
        <div className={`container ${styles.historyGrid}`}>
          <div className={styles.historyBox}>
            <span className="section-label">{copy.label}</span>
            <h2>{copy.heading}</h2>
            <p>{cmsPage?.translation?.content || copy.p1}</p>
            <p>{copy.p2}</p>
          </div>

          <div className={styles.historyGallery}>
            <figure className={styles.historyFigure}>
              <img
                src="/images/859281256_1803216067630261_5942371720909492161_n.jpeg"
                alt={copy.photo1Alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <figcaption>{copy.photo1Caption}</figcaption>
            </figure>
            <figure className={styles.historyFigure}>
              <img
                src="/images/harar4.jpeg"
                alt={copy.photo2Alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <figcaption>{copy.photo2Caption}</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
