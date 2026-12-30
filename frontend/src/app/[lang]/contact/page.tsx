import type { Metadata } from "next";
import PageBanner from "../../../components/PageBanner";
import ContactFormClient from "../../../components/ContactFormClient";
import EmergencyContactsSection from "../../../components/EmergencyContactsSection";
import { useTranslations } from "../../../i18n/translations";
import { API_BASE_URL, fetchContactInfo, OFFICIAL_FACEBOOK_URL } from "../../../lib/api";
import { buildPageMetadata } from "../../../lib/seo";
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
    introText: string;
    hqTitle: string;
    defaultAddress: string;
    hoursTitle: string;
    defaultHours: string;
    telEmailTitle: string;
    phoneLabel: string;
    emailLabel: string;
    cmsPendingText: string;
    channelsTitle: string;
    fbLinkText: string;
    formTitle: string;
    nameLabel: string;
    contactInputLabel: string;
    subjectLabel: string;
    subjectDefault: string;
    subjects: {
      peace: string;
      security: string;
      admin: string;
      other: string;
    };
    messageLabel: string;
    submitBtn: string;
    feedbackNoApi: string;
    feedbackSending: string;
    feedbackSuccess: string;
    feedbackError: string;
    feedbackUnreachable: string;
  }
> = {
  en: {
    subtitle:
      "Reach out to the Harari Region Peace and Security Bureau for public inquiries, community coordination, or official correspondence.",
    sectionLabel: "OFFICIAL ADDRESS",
    sectionTitle: "Get in Touch",
    introText:
      "We welcome constructive engagement, public inquiries, and collaboration from residents, community leaders, and institutional partners.",
    hqTitle: "Headquarters Location",
    defaultAddress: "Harar, Harari People's Regional State, Ethiopia",
    hoursTitle: "Office Hours",
    defaultHours: "Monday – Friday: 8:30 AM – 5:30 PM (EAT)",
    telEmailTitle: "Official Telephone & Email",
    phoneLabel: "Phone:",
    emailLabel: "Email:",
    cmsPendingText:
      "Official Bureau desk phone numbers and email addresses are posted here once verified.",
    channelsTitle: "Office Location & Communication Channels",
    fbLinkText: "Official Bureau Facebook Page ↗",
    formTitle: "Send a Public Inquiry",
    nameLabel: "Full Name *",
    contactInputLabel: "Email Address or Phone Number *",
    subjectLabel: "Subject *",
    subjectDefault: "Select an inquiry category",
    subjects: {
      peace: "Peace Building & Community Dialogue",
      security: "Public Safety & Security Inquiry",
      admin: "Administrative / Official Correspondence",
      other: "General Public Inquiry",
    },
    messageLabel: "Message *",
    submitBtn: "Submit Message",
    feedbackNoApi:
      "Online inquiry submission is currently unavailable in this environment. Please contact the Bureau through official office channels or emergency lines below.",
    feedbackSending: "Submitting your inquiry...",
    feedbackSuccess: "Thank you. Your inquiry has been received by the Bureau.",
    feedbackError: "Unable to submit inquiry. Please verify your entries and try again.",
    feedbackUnreachable:
      "The Bureau inquiry service is currently unreachable. Please try again later.",
  },
  om: {
    subtitle:
      "Gaaffii uummataa, qindoomina hawaasaa ykn quunnamtii seera qabeessaaf Biiroo Nagaa fi Tasgabbii Naannoo Hararii qunnamaa.",
    sectionLabel: "TEESSOO SEERA QABEESSA",
    sectionTitle: "Nu Qunnamaa",
    introText:
      "Marii ijaaraa, gaaffii uummataa fi tumsa jiraattota, jaarsolii fi dhaabbilee irraa dhufu ni simanna.",
    hqTitle: "Teessoo Waajjira Muummee",
    defaultAddress: "Harar, Naannoo Hararii, Itoophiyaa",
    hoursTitle: "Sa'aatii Hojii",
    defaultHours: "Wiixata – Jimaata: 2:30 – 11:30",
    telEmailTitle: "Bilbila & Imeelii Seera Qabeessa",
    phoneLabel: "Bilbila:",
    emailLabel: "Imeelii:",
    cmsPendingText:
      "Lakkoofsi bilbilaa fi imeeliin waajjiraa seera qabeessi erga mirkanaa'anii asitti maxxanfamu.",
    channelsTitle: "Bakka Waajjiraa & Karaalee Quunnamtii",
    fbLinkText: "Fuula Facebook Seera Qabeessa Biiroo ↗",
    formTitle: "Ergaa Ykn Gaaffii Ergaa",
    nameLabel: "Maqaa Guutuu *",
    contactInputLabel: "Imeelii Ykn Lakkoofsa Bilbilaa *",
    subjectLabel: "Dhimma *",
    subjectDefault: "Gosoota gaaffii keessaa filadhaa",
    subjects: {
      peace: "Ijaarsa Nagaa & Marii Hawaasaa",
      security: "Gaaffii Nageenya Uummataa",
      admin: "Quunnamtii Bulchiinsaa / Seera Qabeessa",
      other: "Gaaffii Uummataa Waliigalaa",
    },
    messageLabel: "Ergaa *",
    submitBtn: "Ergaa Ergi",
    feedbackNoApi:
      "Ergaan toora interneetii yeroo ammaa hin argamu. Karaa waajjiraa seera qabeessaan ykn bilbila hatattamaa armaan gadiin nu qunnamaa.",
    feedbackSending: "Ergaan keessan ergamaa jira...",
    feedbackSuccess: "Galatoomaa. Ergaan keessan Biiroo bira ga'eera.",
    feedbackError:
      "Erguun hin danda'amne. Odeeffannoo keessan mirkaneessaa irra deebi'aa yaalaa.",
    feedbackUnreachable:
      "Tajaajilli ergaa yeroof hin argamu. Booda irra deebi'aa yaalaa.",
  },
  am: {
    subtitle:
      "ለሕዝብ ጥያቄዎች፣ ለማኅበረሰብ ትብብር ወይም ለይፋዊ ደብዳቤዎች የሐረሪ ክልል ሰላምና ጸጥታ ቢሮን ያግኙ።",
    sectionLabel: "ይፋዊ አድራሻ",
    sectionTitle: "ያግኙን",
    introText:
      "ከነዋሪዎች፣ ከማኅበረሰብ መሪዎችና ከአጋር ተቋማት የሚቀርቡ ገንቢ ሐሳቦችንና የሕዝብ ጥያቄዎችን በደስታ እንቀበላለን።",
    hqTitle: "የዋናው ጽ/ቤት አድራሻ",
    defaultAddress: "ሐረር፣ የሐረሪ ሕዝብ ክልላዊ መንግሥት፣ ኢትዮጵያ",
    hoursTitle: "የሥራ ሰዓት",
    defaultHours: "ሰኞ – ዓርብ፦ ከጠዋቱ 2:30 – ከሰዓት 11:30",
    telEmailTitle: "ይፋዊ ስልክና ኢሜይል",
    phoneLabel: "ስልክ፦",
    emailLabel: "ኢሜይል፦",
    cmsPendingText:
      "ይፋዊ ስልክ ቁጥሮችና የኢሜይል አድራሻዎች ከተረጋገጡ በኋላ በቢሮው ሲኤምኤስ ይታተማሉ።",
    channelsTitle: "የጽ/ቤቱ መገኛና የመገናኛ አማራጮች",
    fbLinkText: "ይፋዊ የቢሮው ፌስቡክ ገጽ ↗",
    formTitle: "የሕዝብ መልዕክት ይላኩ",
    nameLabel: "ሙሉ ስም *",
    contactInputLabel: "የኢሜይል አድራሻ ወይም ስልክ ቁጥር *",
    subjectLabel: "ርዕሰ ጉዳይ *",
    subjectDefault: "የጥያቄውን ምድብ ይምረጡ",
    subjects: {
      peace: "የሰላም ግንባታና የማኅበረሰብ ውይይት",
      security: "የሕዝብ ደኅንነትና ጸጥታ ጥያቄ",
      admin: "የአስተዳደር / ይፋዊ ጉዳይ",
      other: "አጠቃላይ የሕዝብ ጥያቄ",
    },
    messageLabel: "መልዕክት *",
    submitBtn: "መልዕክት ላክ",
    feedbackNoApi:
      "የቢሮው መልዕክት አገልግሎት ለጊዜው አልተገናኘም። እባክዎ በይፋዊ የጽ/ቤቱ አድራሻዎች ያግኙን።",
    feedbackSending: "መልዕክትዎ እየተላከ ነው...",
    feedbackSuccess: "እናመሰግናለን። መልዕክትዎ ለቢሮው ደርሷል።",
    feedbackError:
      "መልዕክቱን መላክ አልተቻለም። እባክዎ መረጃዎን አረጋግጠው እንደገና ይሞክሩ።",
    feedbackUnreachable:
      "የቢሮው የመልዕክት አገልግሎት ለጊዜው አይገኝም። እባክዎ ቆይተው ይሞክሩ።",
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const copy = copyByLang[lang] || copyByLang.en;
  return buildPageMetadata({
    lang,
    path: "/contact",
    title: t("nav.contact"),
    description: copy.subtitle,
  });
}

export default async function ContactPage({ params }: PageProps) {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const t = useTranslations(lang);
  const copy = copyByLang[lang] || copyByLang.en;
  const contactRes = await fetchContactInfo(lang);
  const contactInfo = contactRes.data?.contact || null;

  return (
    <>
      <PageBanner title={t("nav.contact")} subtitle={copy.subtitle} lang={lang} />

      <section className="section">
        <div className={`container ${styles.contactGrid}`}>
          <div id="contact-info" className={styles.anchorSection}>
            <span className="section-label">{copy.sectionLabel}</span>
            <h2>{copy.sectionTitle}</h2>
            <p className={styles.introText}>{copy.introText}</p>

            <div className={styles.infoCards}>
              <div className={`card ${styles.infoItem}`}>
                <strong>{copy.hqTitle}</strong>
                <p>{contactInfo?.office_address || copy.defaultAddress}</p>
              </div>

              <div className={`card ${styles.infoItem}`}>
                <strong>{copy.hoursTitle}</strong>
                <p>{contactInfo?.office_hours || copy.defaultHours}</p>
              </div>

              <div className={`card ${styles.infoItem}`}>
                <strong>{copy.telEmailTitle}</strong>
                {contactInfo?.primary_phone || contactInfo?.official_email ? (
                  <p>
                    {contactInfo.primary_phone && (
                      <span>
                        {copy.phoneLabel} {contactInfo.primary_phone}
                        <br />
                      </span>
                    )}
                    {contactInfo.official_email && (
                      <span>
                        {copy.emailLabel} {contactInfo.official_email}
                      </span>
                    )}
                  </p>
                ) : (
                  <p>{copy.cmsPendingText}</p>
                )}
              </div>

              <div
                id="communication-channels"
                className={`card ${styles.infoItem} ${styles.anchorSection}`}
              >
                <strong>{copy.channelsTitle}</strong>
                <p>
                  <a
                    href={OFFICIAL_FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    {copy.fbLinkText}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className={`card ${styles.formCard}`}>
            <h3>{copy.formTitle}</h3>
            <ContactFormClient
              apiBaseUrl={API_BASE_URL}
              lang={lang}
              labels={{
                nameLabel: copy.nameLabel,
                contactInputLabel: copy.contactInputLabel,
                subjectLabel: copy.subjectLabel,
                subjectDefault: copy.subjectDefault,
                subjects: copy.subjects,
                messageLabel: copy.messageLabel,
                submitBtn: copy.submitBtn,
                feedbackNoApi: copy.feedbackNoApi,
                feedbackSending: copy.feedbackSending,
                feedbackSuccess: copy.feedbackSuccess,
                feedbackError: copy.feedbackError,
                feedbackUnreachable: copy.feedbackUnreachable,
              }}
            />
          </div>
        </div>
      </section>

      <EmergencyContactsSection lang={lang} surface="light" />
    </>
  );
}
