"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import {
  defaultLang,
  isLanguageCode,
  useTranslations,
} from "../../i18n/translations";
import { resolveInstitutionalIdentity } from "../../lib/institutional";
import {
  BUREAU_HEAD_FALLBACK_PORTRAIT,
  BUREAU_HEAD_PORTRAIT,
  HEAD_MESSAGE_CONTENT,
} from "../../lib/headMessageData";
import type { LanguageCode } from "../../types/cms";
import styles from "./HeadMessageClient.module.css";

export default function HeadMessageClient({
  initialLang = defaultLang,
}: {
  initialLang?: string;
}) {
  const safeInitial: LanguageCode = isLanguageCode(initialLang)
    ? initialLang
    : defaultLang;
  const [activeLang, setActiveLang] = useState<LanguageCode>(safeInitial);
  const [portraitState, setPortraitState] = useState<
    "primary" | "fallback" | "emblem"
  >("primary");
  const [showTop, setShowTop] = useState(false);
  const messageSectionRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Record<LanguageCode, HTMLButtonElement | null>>({
    en: null,
    om: null,
    am: null,
  });

  const langs: LanguageCode[] = ["en", "om", "am"];
  const activeData = HEAD_MESSAGE_CONTENT[activeLang];
  const t = useTranslations(activeLang);
  const identity = resolveInstitutionalIdentity(activeLang);

  useEffect(() => {
    const hasLangPrefix = /^\/(en|om|am)(\/|$)/.test(window.location.pathname);
    const queryLang = new URLSearchParams(window.location.search).get("lang");
    if (!hasLangPrefix && queryLang && isLanguageCode(queryLang)) {
      setActiveLang(queryLang);
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const selectLanguage = (code: LanguageCode, scrollToMessage: boolean) => {
    setActiveLang(code);
    if (
      typeof window !== "undefined" &&
      typeof window.history.replaceState === "function"
    ) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", code);
      window.history.replaceState({}, "", url.toString());
    }
    if (scrollToMessage && messageSectionRef.current) {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      messageSectionRef.current.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx = -1;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % langs.length;
    else if (event.key === "ArrowLeft")
      nextIdx = (idx - 1 + langs.length) % langs.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = langs.length - 1;

    if (nextIdx >= 0) {
      event.preventDefault();
      const nextCode = langs[nextIdx];
      tabRefs.current[nextCode]?.focus();
      selectLanguage(nextCode, false);
    }
  };

  const handlePortraitError = () => {
    setPortraitState((prev) => (prev === "primary" ? "fallback" : "emblem"));
  };

  return (
    <div className={styles.headMessagePage}>
      <section className={styles.hmHero} aria-labelledby="hm-hero-title">
        <div className={styles.hmHeroPattern} aria-hidden="true">
          <span className={`${styles.hmRing} ${styles.hmRingOne}`} />
          <span className={`${styles.hmRing} ${styles.hmRingTwo}`} />
          <span className={styles.hmDoveArc} />
        </div>

        <div className={`container ${styles.hmHeroInner}`}>
          <nav aria-label="Breadcrumb" className={styles.hmBreadcrumb}>
            <ol>
              <li>
                <Link href={`/${activeLang}`}>{t("nav.home")}</Link>
                <svg
                  className={styles.hmSepIcon}
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path d="m6 3 5 5-5 5" />
                </svg>
              </li>
              <li>
                <Link href={`/${activeLang}/leadership`}>
                  {activeData.breadcrumbLeadership}
                </Link>
                <svg
                  className={styles.hmSepIcon}
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path d="m6 3 5 5-5 5" />
                </svg>
              </li>
              <li>
                <span aria-current="page" className={styles.hmCrumbCurrent}>
                  {activeData.pageTitle}
                </span>
              </li>
            </ol>
          </nav>

          <div className={styles.hmHeroCopy}>
            <span className={styles.hmEyebrow}>{activeData.eyebrow}</span>
            <h1 id="hm-hero-title">{activeData.pageTitle}</h1>
            <p className={styles.hmHeroSubtitle}>{activeData.heroSubtitle}</p>
          </div>
        </div>
      </section>

      <section
        className={`section ${styles.hmProfileSection}`}
        aria-labelledby="hm-profile-heading"
      >
        <div className="container">
          <div className={styles.hmProfileGrid}>
            <figure className={styles.hmPortraitFrame}>
              {portraitState !== "emblem" ? (
                <img
                  src={
                    portraitState === "primary"
                      ? BUREAU_HEAD_PORTRAIT
                      : BUREAU_HEAD_FALLBACK_PORTRAIT
                  }
                  alt={activeData.profileSection.photoAlt}
                  className={styles.hmPortraitImg}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={handlePortraitError}
                />
              ) : (
                <div className={styles.hmPortraitFallback}>
                  <img
                    src={identity.logoUrl}
                    alt={identity.bureauName}
                    width={84}
                    height={84}
                  />
                  <strong>{activeData.profileSection.name}</strong>
                  <span>{activeData.profileSection.position}</span>
                </div>
              )}
              <figcaption className={styles.hmPortraitCaption}>
                <strong>{activeData.profileSection.name}</strong>
                <span>{activeData.profileSection.position}</span>
              </figcaption>
            </figure>

            <div className={styles.hmProfileDetails}>
              <div className={styles.hmMetaLine}>
                <span>{activeData.profileSection.eyebrow}</span>
                <span aria-hidden="true">·</span>
                <span>{activeData.profileSection.regionLabel}</span>
              </div>

              <h2 id="hm-profile-heading">{activeData.profileSection.name}</h2>
              <p className={styles.hmPositionLine}>
                {activeData.profileSection.position}
              </p>
              <p className={styles.hmInstitutionLine}>
                {activeData.profileSection.institution}
              </p>

              <div className={styles.hmProfileDivider} aria-hidden="true" />

              <p className={styles.hmProfileIntro}>
                {activeData.profileSection.introduction}
              </p>
              <p className={styles.hmProfileNote}>
                {activeData.profileSection.placeholderNote}
              </p>

              <div className={styles.hmProfileActions}>
                <a href="#official-message-section" className="primary-button">
                  <span>{activeData.profileSection.jumpToMessageCta}</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={messageSectionRef}
        id="official-message-section"
        className={`section bg-light ${styles.hmMessageSection}`}
        aria-labelledby="hm-selector-label"
      >
        <div className="container">
          <div className={styles.hmSelectorBar}>
            <div>
              <h2 id="hm-selector-label" className={styles.hmSelectorTitle}>
                {activeData.selectorSection.label}
              </h2>
              <p className={styles.hmSelectorHint}>
                {activeData.selectorSection.hint}
              </p>
            </div>

            <div
              className={styles.hmLangTabs}
              role="tablist"
              aria-label={activeData.selectorSection.label}
            >
              {langs.map((code, idx) => {
                const item = HEAD_MESSAGE_CONTENT[code];
                const isSelected = code === activeLang;
                return (
                  <button
                    key={code}
                    ref={(el) => {
                      tabRefs.current[code] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`hm-tab-${code}`}
                    aria-controls={`hm-panel-${code}`}
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    className={`${styles.hmLangTab} ${
                      isSelected ? styles.hmLangTabActive : ""
                    }`}
                    lang={code}
                    onClick={() => selectLanguage(code, true)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <p className={styles.srOnly} aria-live="polite">
            {activeData.selectorSection.activeStatusPrefix}{" "}
            {activeData.tabLabel}
          </p>

          <div className={styles.hmLetterShell}>
            <article
              key={activeLang}
              id={`hm-panel-${activeLang}`}
              role="tabpanel"
              aria-labelledby={`hm-tab-${activeLang}`}
              lang={activeLang}
              className={`card ${styles.hmLetterCard} ${
                activeLang !== "am" ? styles.hmLatinDropcap : ""
              }`}
            >
              <header className={styles.hmLetterHeader}>
                <div className={styles.hmLetterSealRow}>
                  <img
                    src={identity.logoUrl}
                    alt={activeData.message.subtitle}
                    width={52}
                    height={52}
                    className={styles.hmLetterSeal}
                  />
                  <div>
                    <span className={styles.hmLetterOrg}>
                      {activeData.message.subtitle}
                    </span>
                    <h3 className={styles.hmLetterTitle}>
                      {activeData.message.heading}
                    </h3>
                  </div>
                </div>
              </header>

              <div className={styles.hmLetterProse}>
                <p className={styles.hmSalutation}>
                  {activeData.message.salutation}
                </p>

                {activeData.message.openingParagraphs.map((paragraph, pIdx) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className={pIdx === 0 ? styles.hmOpeningParagraph : undefined}
                  >
                    {paragraph}
                  </p>
                ))}

                <blockquote className={styles.hmKeyStatement}>
                  <p>{activeData.message.keyStatement}</p>
                </blockquote>

                <p className={styles.hmClosingThanks}>
                  {activeData.message.closingThanks}
                </p>
              </div>

              <footer className={styles.hmSignatureBlock}>
                <p className={styles.hmSignoff}>{activeData.message.signOff}</p>
                <div className={styles.hmSignatureIdentity}>
                  <strong>{activeData.message.signatureTitle}</strong>
                  <span>{activeData.message.signatureBureau}</span>
                  <span>{activeData.message.signatureRegion}</span>
                </div>
              </footer>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="hm-commitments-heading">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">
              {activeData.commitmentsSection.eyebrow}
            </span>
            <h2 id="hm-commitments-heading">
              {activeData.commitmentsSection.heading}
            </h2>
            <p>{activeData.commitmentsSection.lead}</p>
          </div>

          <div className={styles.hmCommitmentsGrid}>
            {activeData.commitmentsSection.items.map((item) => (
              <article
                key={item.title}
                className={`card ${styles.hmCommitmentCard}`}
              >
                <div className={styles.hmCommitmentIcon} aria-hidden="true">
                  {item.icon === "shield-alert" && (
                    <svg viewBox="0 0 24 24">
                      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                      <path d="M12 8v4" />
                      <path d="M12 16h.01" />
                    </svg>
                  )}
                  {item.icon === "bell-ring" && (
                    <svg viewBox="0 0 24 24">
                      <path d="M10.268 21a2 2 0 0 0 3.464 0" />
                      <path d="M22 8c0-2.3-.8-4.3-2-6" />
                      <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
                      <path d="M4 2C2.8 3.7 2 5.7 2 8" />
                    </svg>
                  )}
                  {item.icon === "messages-square" && (
                    <svg viewBox="0 0 24 24">
                      <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" />
                      <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
                    </svg>
                  )}
                  {item.icon === "heart-handshake" && (
                    <svg viewBox="0 0 24 24">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                      <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66" />
                      <path d="m18 15-2-2" />
                      <path d="m15 18-2-2" />
                    </svg>
                  )}
                  {item.icon === "users" && (
                    <svg viewBox="0 0 24 24">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  )}
                  {item.icon === "building-2" && (
                    <svg viewBox="0 0 24 24">
                      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
                      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
                      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
                      <path d="M10 6h4" />
                      <path d="M10 10h4" />
                      <path d="M10 14h4" />
                      <path d="M10 18h4" />
                    </svg>
                  )}
                  {item.icon === "megaphone" && (
                    <svg viewBox="0 0 24 24">
                      <path d="m3 11 18-5v12L3 14v-3z" />
                      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
                    </svg>
                  )}
                  {item.icon === "dove-check" && (
                    <svg viewBox="0 0 24 24">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  )}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <p className={styles.hmCommitmentsNote}>
            {activeData.commitmentsSection.disclaimer}
          </p>
        </div>
      </section>

      <section
        className={`section ${styles.hmCtaBand}`}
        aria-labelledby="hm-cta-heading"
      >
        <div className="container">
          <div className={styles.hmCtaInner}>
            <span className="section-label light-label">
              {activeData.ctaSection.eyebrow}
            </span>
            <h2 id="hm-cta-heading">{activeData.ctaSection.heading}</h2>
            <p className={styles.hmCtaDesc}>
              {activeData.ctaSection.description}
            </p>

            <div className={styles.hmCtaActions}>
              <Link
                className="primary-button white-button"
                href={`/${activeLang}/peace-building`}
              >
                {activeData.ctaSection.peacebuildingBtn} →
              </Link>
              <Link
                className="secondary-button"
                href={`/${activeLang}/contact`}
              >
                {activeData.ctaSection.contactBtn}
              </Link>
              <Link className="secondary-button" href={`/${activeLang}`}>
                {activeData.ctaSection.homeBtn}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <a
        href="#top"
        className={`${styles.hmBackToTop} ${
          showTop ? styles.hmBackToTopVisible : ""
        }`}
        aria-label={activeData.backToTopLabel}
        title={activeData.backToTopLabel}
      >
        ↑
      </a>
    </div>
  );
}
