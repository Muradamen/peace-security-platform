import type { Metadata } from "next";
import PageBanner from "../../../components/PageBanner";
import AccountClient from "../../../components/AccountClient";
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
    loading: string;
    guestTitle: string;
    guestDescription: string;
    login: string;
    profileTitle: string;
    username: string;
    email: string;
    role: string;
    firstName: string;
    lastName: string;
    jobTitle: string;
    department: string;
    phone: string;
    save: string;
    saving: string;
    saved: string;
    error: string;
    signOut: string;
  }
> = {
  en: {
    title: "My Account",
    subtitle: "View and update your Bureau portal account profile.",
    loading: "Checking your account...",
    guestTitle: "Sign in to view your account",
    guestDescription: "Your Bureau account profile is available after you sign in.",
    login: "Sign In",
    profileTitle: "Account Profile",
    username: "Username",
    email: "Email",
    role: "Access role",
    firstName: "First name",
    lastName: "Last name",
    jobTitle: "Job title",
    department: "Department",
    phone: "Phone number",
    save: "Save profile",
    saving: "Saving...",
    saved: "Your profile has been updated.",
    error: "Unable to complete the request. Please try again.",
    signOut: "Sign Out",
  },
  om: {
    title: "Akkaawuntii Koo",
    subtitle: "Odeeffannoo akkaawuntii Biiroo keessanii ilaalaa fi haaromsa.",
    loading: "Akkaawuntii keessan mirkaneessaa jira...",
    guestTitle: "Akkaawuntii keessan ilaaluuf seenaa",
    guestDescription: "Odeeffannoo akkaawuntii Biiroo keessanii seentanii argattu.",
    login: "Seeni",
    profileTitle: "Odeeffannoo Akkaawuntii",
    username: "Maqaa fayyadamaa",
    email: "Imeelii",
    role: "Gahee seensaa",
    firstName: "Maqaa jalqabaa",
    lastName: "Maqaa akaakuu",
    jobTitle: "Mata-duree hojii",
    department: "Kutaa hojii",
    phone: "Lakkoofsa bilbilaa",
    save: "Odeeffannoo olkaa'i",
    saving: "Olkaa'amaa jira...",
    saved: "Odeeffannoon keessan haaromfameera.",
    error: "Gaaffii kana xumuruun hin danda'amne. Irra deebi'aa yaalaa.",
    signOut: "Ba'i",
  },
  am: {
    title: "የእኔ መለያ",
    subtitle: "የቢሮውን መለያ መገለጫ ይመልከቱና ያዘምኑ።",
    loading: "መለያዎን በማረጋገጥ ላይ...",
    guestTitle: "መለያዎን ለማየት ይግቡ",
    guestDescription: "የቢሮው መለያ መገለጫ ከገቡ በኋላ ይታያል።",
    login: "ይግቡ",
    profileTitle: "የመለያ መገለጫ",
    username: "የተጠቃሚ ስም",
    email: "ኢሜይል",
    role: "የመዳረሻ ሚና",
    firstName: "የመጀመሪያ ስም",
    lastName: "የአባት ስም",
    jobTitle: "የሥራ ማዕረግ",
    department: "የሥራ ክፍል",
    phone: "ስልክ ቁጥር",
    save: "መገለጫውን ያስቀምጡ",
    saving: "በማስቀመጥ ላይ...",
    saved: "መገለጫዎ ተዘምኗል።",
    error: "ጥያቄውን ማጠናቀቅ አልተቻለም። እንደገና ይሞክሩ።",
    signOut: "ውጣ",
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

export default async function AccountPage({ params }: PageProps) {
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
        <AccountClient
          base={base}
          accountLabel={t("nav.account")}
          loadingLabel={copy.loading}
          guestTitle={copy.guestTitle}
          guestDescription={copy.guestDescription}
          loginLabel={copy.login}
          profileTitle={copy.profileTitle}
          usernameLabel={copy.username}
          emailLabel={copy.email}
          roleLabel={copy.role}
          firstNameLabel={copy.firstName}
          lastNameLabel={copy.lastName}
          jobTitleLabel={copy.jobTitle}
          departmentLabel={copy.department}
          phoneLabel={copy.phone}
          saveLabel={copy.save}
          savingLabel={copy.saving}
          savedLabel={copy.saved}
          errorLabel={copy.error}
          signOutLabel={copy.signOut}
        />
      </section>
    </>
  );
}
