import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "../../../components/PageBanner";
import { useTranslations } from "../../../i18n/translations";
import type { LanguageCode } from "../../../types/cms";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ lang: string }>;
}

const copyByLang: Record<
  LanguageCode,
  {
    title: string;
    subtitle: string;
    eyebrow: string;
    heading: string;
    description: string;
    detail: string;
    login: string;
    contact: string;
  }
> = {
  en: {
    title: "Request an Account",
    subtitle: "Access to Bureau staff accounts is managed by authorized administrators.",
    eyebrow: "ACCOUNT ACCESS",
    heading: "Accounts Are Issued by the Bureau",
    description:
      "Public self-registration is not available. Django accounts and their access roles are created by authorized Bureau administrators.",
    detail: "For access, contact the Bureau through its official contact page.",
    login: "Already have an account? Sign in",
    contact: "Contact the Bureau",
  },
  om: {
    title: "Akkaawuntii Gaafadhu",
    subtitle: "Akkaawuntii hojjettootaa hooggantoota aangoo qabanitu bulcha.",
    eyebrow: "SEENSA AKKAAWUNTII",
    heading: "Akkaawuntii Biiroon Kenna",
    description:
      "Ofiin galmaa'uun uummataaf hin banamne. Akkaawuntii Django fi gaheen isaanii hooggantoota Biiroo aangoo qabaniin qophaa'u.",
    detail: "Seensa argachuuf karaa fuula quunnamtii Biiroo gaafadhaa.",
    login: "Akkaawuntii qabduu? Seeni",
    contact: "Biiroo qunnamaa",
  },
  am: {
    title: "መለያ ይጠይቁ",
    subtitle: "የቢሮ ሠራተኛ መለያዎች በተፈቀደላቸው አስተዳዳሪዎች ይተዳደራሉ።",
    eyebrow: "የመለያ መዳረሻ",
    heading: "መለያዎች በቢሮው ይሰጣሉ",
    description:
      "ለሕዝብ እራስን የመመዝገብ አገልግሎት የለም። የDjango መለያዎችና የመዳረሻ ሚናዎቻቸው በተፈቀደላቸው የቢሮ አስተዳዳሪዎች ይፈጠራሉ።",
    detail: "መዳረሻ ለማግኘት በቢሮው ይፋዊ የመገኛ ገጽ ያነጋግሩ።",
    login: "መለያ አለዎት? ይግቡ",
    contact: "ቢሮውን ያግኙ",
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const copy = copyByLang[lang];
  return {
    title: copy.title,
    description: copy.subtitle,
  };
}

export default async function SignupPage({ params }: PageProps) {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const base = `/${lang}`;
  const copy = copyByLang[lang];

  return (
    <>
      <PageBanner
        title={copy.title}
        subtitle={copy.subtitle}
        lang={lang}
        breadcrumbs={[{ label: t("nav.account") }]}
      />

      <section className="section">
        <div className={`container ${styles.requestShell}`}>
          <div className={`card ${styles.requestCard}`}>
            <span className="section-label">{copy.eyebrow}</span>
            <h2>{copy.heading}</h2>
            <p>{copy.description}</p>
            <p>{copy.detail}</p>
            <div className={styles.requestActions}>
              <Link className="primary-button" href={`${base}/contact`}>
                {copy.contact}
              </Link>
              <Link className="text-link" href={`${base}/login`}>
                {copy.login}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
