"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { sanitizeUrl } from "../lib/api";
import styles from "./UrgentNoticeBanner.module.css";

interface UrgentNoticeBannerProps {
  id: string;
  label: string;
  title: string;
  href: string;
  ctaLabel: string;
  dismissLabel: string;
}

export default function UrgentNoticeBanner({
  id,
  label,
  title,
  href,
  ctaLabel,
  dismissLabel,
}: UrgentNoticeBannerProps) {
  const storageKey = `hrpsb_dismissed_alert_${id}`;
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(storageKey) === "1") {
        setDismissed(true);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, [storageKey]);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      // Ignore storage access restrictions
    }
  };

  if (dismissed) return null;

  const safeHref = sanitizeUrl(href, "#");
  const isExternal = /^https?:\/\//i.test(safeHref);

  return (
    <div className={styles.banner} role="region" aria-label={label}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <span className={styles.badge}>{label}</span>
          <span className={styles.text}>{title}</span>
          {isExternal ? (
            <a
              href={safeHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              {ctaLabel} ↗
            </a>
          ) : (
            <Link href={safeHref} className={styles.link}>
              {ctaLabel} →
            </Link>
          )}
        </div>
        <button
          type="button"
          className={styles.dismissBtn}
          aria-label={dismissLabel}
          onClick={handleDismiss}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
