import Link from "next/link";
import { getEmergencyCopy } from "../lib/emergencyContacts";
import type { LanguageCode } from "../types/cms";
import styles from "./EmergencyBar.module.css";

interface EmergencyBarProps {
  lang: LanguageCode;
}

export default function EmergencyBar({ lang }: EmergencyBarProps) {
  const copy = getEmergencyCopy(lang);

  return (
    <aside className={styles.emergencyBar} aria-label={copy.barAriaLabel}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.labelGroup}>
          <svg
            width={16}
            height={16}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span className={styles.title}>{copy.barTitle}</span>
        </div>

        <ul className={styles.numbersList}>
          {copy.items.map((item) => (
            <li key={item.id}>
              <a href={item.href} className={styles.numberLink}>
                <span className={styles.serviceName}>{item.shortLabel}</span>
                <strong className={styles.digits}>{item.number}</strong>
              </a>
            </li>
          ))}
        </ul>

        <Link
          href={`/${lang}/contact#emergency-contacts`}
          className={styles.detailsLink}
        >
          {copy.barMoreLink} →
        </Link>
      </div>
    </aside>
  );
}
