import {
  getEmergencyCopy,
  HARARI_POLICE_FACEBOOK_URL,
} from "../lib/emergencyContacts";
import { sanitizeUrl } from "../lib/api";
import type { LanguageCode } from "../types/cms";
import styles from "./EmergencyContactsSection.module.css";

interface EmergencyContactsSectionProps {
  lang: LanguageCode;
  surface?: "white" | "light";
}

export default function EmergencyContactsSection({
  lang,
  surface = "light",
}: EmergencyContactsSectionProps) {
  const copy = getEmergencyCopy(lang);
  const safePoliceUrl = sanitizeUrl(HARARI_POLICE_FACEBOOK_URL, "#");

  return (
    <section
      id="emergency-contacts"
      className={`section ${surface === "light" ? "bg-light" : ""} ${styles.anchor}`}
      aria-labelledby="emergency-contacts-heading"
    >
      <div className="container">
        <div className="section-heading">
          <span className="section-label">{copy.sectionEyebrow}</span>
          <h2 id="emergency-contacts-heading">{copy.sectionHeading}</h2>
          <p>{copy.sectionLead}</p>
        </div>

        <div className={styles.cardsGrid}>
          {copy.items.map((item) => (
            <article key={item.id} className={`card ${styles.emergencyCard}`}>
              <div className={styles.cardTop}>
                <span
                  className={`${styles.iconWrap} ${
                    item.id === "fire"
                      ? styles.iconFire
                      : item.id === "ambulance"
                      ? styles.iconAmbulance
                      : styles.iconPolice
                  }`}
                  aria-hidden="true"
                >
                  {item.id === "police" && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  )}
                  {item.id === "fire" && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
                    </svg>
                  )}
                  {item.id === "ambulance" && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  )}
                </span>
                <div className={styles.titleBlock}>
                  <h3>{item.label}</h3>
                  <span className={styles.dialNumber}>{item.number}</span>
                </div>
              </div>

              <p className={styles.description}>{item.description}</p>

              <a href={item.href} className={styles.callButton}>
                <span>
                  {copy.callAction} {item.number}
                </span>
              </a>
            </article>
          ))}

          <article className={`card ${styles.policeChannelCard}`}>
            <div className={styles.cardTop}>
              <span className={`${styles.iconWrap} ${styles.iconChannel}`} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </span>
              <div className={styles.titleBlock}>
                <h3>{copy.policePageLabel}</h3>
              </div>
            </div>

            <p className={styles.description}>{copy.policePageDesc}</p>

            <a
              href={safePoliceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-link ${styles.channelLink}`}
            >
              {copy.policePageCta} ↗
            </a>
          </article>
        </div>

        <div className={`official-notice ${styles.note}`}>{copy.dispatchNote}</div>
      </div>
    </section>
  );
}
