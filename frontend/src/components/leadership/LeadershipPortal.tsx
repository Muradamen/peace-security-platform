import Link from "next/link";
import PageBanner from "../PageBanner";
import LeadershipProfile from "./LeadershipProfile";
import LeadershipSlider from "./LeadershipSlider";
import {
  LEADERSHIP_PAGE_DATA,
  getLeadershipByLevel,
} from "../../data/leadership";
import { defaultLang, isLanguageCode } from "../../i18n/translations";
import type { LanguageCode } from "../../types/cms";
import styles from "./LeadershipSections.module.css";

export default function LeadershipPortal({
  lang: rawLang = defaultLang,
}: {
  lang?: string;
}) {
  const lang: LanguageCode = isLanguageCode(rawLang) ? rawLang : defaultLang;
  const content = LEADERSHIP_PAGE_DATA[lang] || LEADERSHIP_PAGE_DATA.en;
  const base = `/${lang}`;
  const regionalLeaders = getLeadershipByLevel(content, "regional");
  const bureauHead = getLeadershipByLevel(content, "bureau-head")[0];
  const portraitImages = (bureauHead?.images ?? []).map(({ src, alt }) => ({
    src,
    alt,
  }));
  const viceHeads = getLeadershipByLevel(content, "bureau-vice-head").slice(
    0,
    4
  );

  return (
    <>
      <PageBanner
        eyebrow={content.eyebrow}
        title={content.pageTitle}
        subtitle={content.subtitle}
        lang={content.lang}
        breadcrumbs={[]}
      />

      <section
        className={`section ${styles.lhIntroSection}`}
        aria-labelledby="lh-intro-heading"
        lang={content.lang}
      >
        <div className={`container ${styles.lhIntroGrid}`}>
          <div>
            <span className="section-label">{content.introLabel}</span>
            <h2 id="lh-intro-heading" className={styles.lhHeading}>
              {content.pageTitle}
            </h2>
            {content.introParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className={styles.lhParagraph}>
                {paragraph}
              </p>
            ))}
          </div>

          <nav
            className={styles.lhHierarchyNav}
            aria-label={content.hierarchyNavLabel}
          >
            <span className={styles.lhHierarchyTitle}>
              {content.hierarchyNavLabel}
            </span>
            <ol className={styles.lhHierarchyList}>
              {content.hierarchySteps.map((step) => (
                <li key={step.href}>
                  <a href={step.href} className={styles.lhHierarchyLink}>
                    <span className={styles.lhStepCode}>{step.code}</span>
                    <span className={styles.lhStepLabel}>{step.label}</span>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3.5 8h9m-3.5-3.5L12.5 8 9 11.5" />
                    </svg>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      <section
        id="regional-leadership"
        className={`section bg-light ${styles.rlSection}`}
        aria-labelledby="regional-leadership-heading"
        lang={content.lang}
      >
        <div className="container">
          <div className="section-heading">
            <span className="section-label">
              {content.regionalSection.eyebrow}
            </span>
            <h2 id="regional-leadership-heading">
              {content.regionalSection.heading}
            </h2>
            <p>{content.regionalSection.lead}</p>
          </div>

          <div className={styles.rlGrid}>
            {regionalLeaders.map((member) => (
              <LeadershipProfile
                key={member.id}
                member={member}
                lang={content.lang}
                eager={true}
                sliderLabels={content.sliderLabels}
              />
            ))}
          </div>
        </div>
      </section>

      {bureauHead && (
        <section
          id="bureau-leadership"
          className={`section ${styles.blSection}`}
          aria-labelledby="bureau-leadership-heading"
          lang={content.lang}
        >
          <div className="container">
            <div className="section-heading">
              <span className="section-label">
                {content.bureauHeadSection.eyebrow}
              </span>
              <h2 id="bureau-leadership-heading">
                {content.bureauHeadSection.heading}
              </h2>
              <p>{content.bureauHeadSection.lead}</p>
            </div>

            <div className={styles.blSpotlight}>
              <article className={styles.blCard} lang={content.lang}>
                <div className={styles.blMedia}>
                  <LeadershipSlider
                    sliderId={bureauHead.id}
                    leaderName={bureauHead.name}
                    images={portraitImages}
                    eager={false}
                    aspectRatio="3 / 2"
                    variant="bureau-head"
                    labels={content.sliderLabels}
                  />
                </div>

                <div className={styles.blBody}>
                  <span className={styles.blTier}>{bureauHead.tierLabel}</span>
                  <h3 className={styles.blName}>{bureauHead.name}</h3>
                  <div className={styles.blDivider} aria-hidden="true" />
                  <p className={styles.blPosition}>{bureauHead.position}</p>
                </div>
              </article>
            </div>
          </div>
        </section>
      )}

      <section
        id="vice-heads"
        className={`section bg-light ${styles.vhSection}`}
        aria-labelledby="vice-heads-heading"
        lang={content.lang}
      >
        <div className="container">
          <div className="section-heading">
            <span className="section-label">
              {content.viceHeadsSection.eyebrow}
            </span>
            <h2 id="vice-heads-heading">
              {content.viceHeadsSection.heading}
            </h2>
            <p>{content.viceHeadsSection.subtitle}</p>
          </div>

          <div className={styles.vhGrid}>
            {viceHeads.map((member) => (
              <LeadershipProfile
                key={member.id}
                member={member}
                lang={content.lang}
                eager={false}
                sliderLabels={content.sliderLabels}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        id="shared-commitment"
        className={`section ${styles.lcSection}`}
        aria-labelledby="shared-commitment-heading"
        lang={content.lang}
      >
        <div className="container">
          <div className={styles.lcBanner}>
            <div className={styles.lcHeader}>
              <span className="section-label light-label">
                {content.commitmentSection.eyebrow}
              </span>
              <h2 id="shared-commitment-heading" className={styles.lcHeading}>
                {content.commitmentSection.heading}
              </h2>
              <p className={styles.lcLead}>
                {content.commitmentSection.lead}
              </p>
            </div>

            <div className={styles.lcGrid}>
              {content.commitmentSection.pillars.map((pillar) => (
                <article key={pillar.code} className={styles.lcCard}>
                  <span className={styles.lcCode}>{pillar.code}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              ))}
            </div>

            <nav
              className={styles.lcLinks}
              aria-label={content.commitmentSection.heading}
            >
              {content.commitmentSection.links.map((link) => (
                <Link
                  key={link.path}
                  href={`${base}${link.path}`}
                  className={styles.lcLink}
                >
                  <span>{link.label}</span>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3.5 8h9m-3.5-3.5L12.5 8 9 11.5" />
                  </svg>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>
    </>
  );
}
