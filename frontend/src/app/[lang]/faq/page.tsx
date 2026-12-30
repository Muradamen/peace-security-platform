import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "../../../components/PageBanner";
import EmergencyContactsSection from "../../../components/EmergencyContactsSection";
import { getFaqCopy } from "../../../lib/faq";
import { buildPageMetadata, safeJsonLd } from "../../../lib/seo";
import type { LanguageCode } from "../../../types/cms";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "om" }, { lang: "am" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const copy = getFaqCopy(lang);
  return buildPageMetadata({
    lang,
    path: "/faq",
    title: copy.pageTitle,
    description: copy.subtitle,
  });
}

export default async function FaqPage({ params }: PageProps) {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const copy = getFaqCopy(lang);
  const base = `/${lang}`;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
      />

      <PageBanner title={copy.pageTitle} subtitle={copy.subtitle} lang={lang} />

      <section className="section" aria-labelledby="faq-heading">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{copy.faqEyebrow}</span>
            <h2 id="faq-heading">{copy.faqHeading}</h2>
            <p>{copy.faqLead}</p>
          </div>

          <div className={styles.faqList}>
            {copy.faqs.map((faq, idx) => (
              <details
                key={faq.id}
                id={faq.id}
                className={styles.faqItem}
                open={idx === 0}
              >
                <summary className={styles.faqQuestion}>
                  <span>{faq.question}</span>
                  <span className={styles.chevron} aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className={styles.faqAnswer}>
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-light" aria-labelledby="guidance-heading">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{copy.guidanceEyebrow}</span>
            <h2 id="guidance-heading">{copy.guidanceHeading}</h2>
            <p>{copy.guidanceLead}</p>
          </div>

          <div className="grid-3">
            {copy.guidance.map((card, idx) => (
              <article key={card.id} className={`card ${styles.guidanceCard}`}>
                <span className={styles.stepNum}>0{idx + 1}</span>
                <h3>{card.title}</h3>
                <p className={styles.guidanceSummary}>{card.summary}</p>
                <ol className={styles.guidanceSteps}>
                  {card.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </article>
            ))}
          </div>

          <div className={`card ${styles.ctaBanner}`}>
            <div>
              <h3>{copy.contactCtaTitle}</h3>
              <p>{copy.contactCtaDesc}</p>
            </div>
            <div className={styles.ctaActions}>
              <Link href={`${base}/contact`} className="primary-button">
                {copy.contactBtn} →
              </Link>
              <Link href={`${base}/search`} className={styles.outlineButton}>
                {copy.searchBtn}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <EmergencyContactsSection lang={lang} surface="white" />
    </>
  );
}
