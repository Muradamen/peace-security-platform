import Link from "next/link";
import LeadershipSlider from "./LeadershipSlider";
import type { LeadershipMember } from "../../data/leadership";
import type { LanguageCode } from "../../types/cms";
import styles from "./LeadershipProfile.module.css";

interface LeadershipProfileProps {
  member: LeadershipMember;
  lang: LanguageCode;
  eager?: boolean;
  readMessageHref?: string;
  readMessageLabel?: string;
  sliderLabels: {
    carouselSuffix: string;
    prevLabel: string;
    nextLabel: string;
    dotLabelPrefix: string;
    slideOfSeparator: string;
    portraitFallbackNote: string;
    portfolioLabel: string;
  };
}

export default function LeadershipProfile({
  member,
  lang,
  eager = false,
  readMessageHref,
  readMessageLabel,
  sliderLabels,
}: LeadershipProfileProps) {
  const isBureauHead = member.level === "bureau-head";
  const levelClass =
    member.level === "regional"
      ? styles.regional
      : member.level === "bureau-head"
        ? styles.bureauHead
        : styles.bureauViceHead;

  return (
    <article className={`${styles.lpCard} ${levelClass}`} lang={lang}>
      <div>
        <LeadershipSlider
          sliderId={member.id}
          leaderName={member.name}
          images={member.images}
          eager={eager}
          aspectRatio="4 / 3"
          variant={member.level}
          labels={sliderLabels}
        />
      </div>

      <div className={styles.lpBody}>
        <div className={styles.lpMeta}>
          <span>{member.tierLabel}</span>
        </div>

        <h3 className={styles.lpName}>{member.name}</h3>
        <p className={styles.lpPosition}>{member.position}</p>

        {member.portfolio && (
          <p className={styles.lpPortfolio}>
            <span className={styles.lpPortfolioKey}>
              {sliderLabels.portfolioLabel}:
            </span>
            <span>{member.portfolio}</span>
          </p>
        )}

        {member.biography && <p className={styles.lpBio}>{member.biography}</p>}

        {member.unpublishedNote && (
          <p className={styles.lpUnpublishedNote}>{member.unpublishedNote}</p>
        )}

        {isBureauHead && readMessageHref && readMessageLabel && (
          <div className={styles.lpActions}>
            <Link href={readMessageHref} className="primary-button">
              <span>{readMessageLabel}</span>
              <svg
                viewBox="0 0 16 16"
                width={15}
                height={15}
                aria-hidden="true"
                className={styles.lpBtnIcon}
              >
                <path d="M3.5 8h9m-3.5-3.5L12.5 8 9 11.5" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
