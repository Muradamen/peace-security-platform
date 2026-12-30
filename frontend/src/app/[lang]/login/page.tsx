import type { Metadata } from "next";
import PageBanner from "../../../components/PageBanner";
import LoginClient from "../../../components/LoginClient";
import { useTranslations } from "../../../i18n/translations";
import type { LanguageCode } from "../../../types/cms";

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
    username: string;
    password: string;
    submit: string;
    submitting: string;
    error: string;
    accountHelp: string;
    accountRequest: string;
  }
> = {
  en: {
    title: "Login",
    subtitle: "Sign in to your Harari Region Peace and Security Bureau account.",
    eyebrow: "STAFF ACCOUNT ACCESS",
    heading: "Sign In",
    description: "Use the Django account credentials issued by the Bureau.",
    username: "Username",
    password: "Password",
    submit: "Sign In",
    submitting: "Signing in...",
    error: "Unable to sign in. Check your credentials and try again.",
    accountHelp: "Need an account?",
    accountRequest: "Request access",
  },
  om: {
    title: "Seeni",
    subtitle: "Gara akkaawuntii Biiroo Nagaa fi Tasgabbii Naannoo Harariitti seeni.",
    eyebrow: "SEENSA AKKAAWUNTII HOJJETTOOTAA",
    heading: "Seeni",
    description: "Ragaa seensaa Django Biiroon isiniif kenne fayyadamaa.",
    username: "Maqaa fayyadamaa",
    password: "Jecha iccitii",
    submit: "Seeni",
    submitting: "Seenaa jira...",
    error: "Seenuun hin danda'amne. Ragaa keessan ilaalaa irra deebi'aa yaalaa.",
    accountHelp: "Akkaawuntii barbaadduu?",
    accountRequest: "Seensa gaafadhaa",
  },
  am: {
    title: "ግባ",
    subtitle: "ወደ ሐረሪ ክልል ሰላምና ጸጥታ ቢሮ መለያዎ ይግቡ።",
    eyebrow: "የሠራተኛ መለያ መግቢያ",
    heading: "ይግቡ",
    description: "ቢሮው የሰጠዎትን የDjango መለያ መረጃ ይጠቀሙ።",
    username: "የተጠቃሚ ስም",
    password: "የይለፍ ቃል",
    submit: "ይግቡ",
    submitting: "በመግባት ላይ...",
    error: "መግባት አልተቻለም። መረጃዎን ያረጋግጡና እንደገና ይሞክሩ።",
    accountHelp: "መለያ ይፈልጋሉ?",
    accountRequest: "መዳረሻ ይጠይቁ",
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

export default async function LoginPage({ params }: PageProps) {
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
        <LoginClient
          base={base}
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          description={copy.description}
          usernameLabel={copy.username}
          passwordLabel={copy.password}
          submitLabel={copy.submit}
          submittingLabel={copy.submitting}
          errorLabel={copy.error}
          accountHelp={copy.accountHelp}
          accountRequest={copy.accountRequest}
        />
      </section>
    </>
  );
}
