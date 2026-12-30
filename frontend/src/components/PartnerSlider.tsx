"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import type { LanguageCode, PartnerOrganization } from "../types/cms";
import { resolveMediaUrl, sanitizeUrl } from "../lib/api";
import { getPartnerTypeLabel } from "../lib/partners";
import { useTranslations } from "../i18n/translations";
import styles from "./PartnerSlider.module.css";

interface PartnerSliderProps {
  partners: PartnerOrganization[];
  lang: LanguageCode;
  heading: string;
  visitSiteLabel: string;
}

export default function PartnerSlider({
  partners = [],
  lang,
  heading,
  visitSiteLabel,
}: PartnerSliderProps) {
  const t = useTranslations(lang);
  const total = partners.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartXRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsPaused(true);
    }
  }, []);

  const showSlide = useCallback(
    (nextIdx: number) => {
      if (total === 0) return;
      setCurrentIndex(((nextIdx % total) + total) % total);
    },
    [total]
  );

  useEffect(() => {
    if (total <= 1 || isPaused || isHovered) return;
    const id = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => window.clearInterval(id);
  }, [isHovered, isPaused, total]);

  if (total === 0) return null;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (total <= 1) return;
    if (event.key === "ArrowLeft") {
      showSlide(currentIndex - 1);
      setIsPaused(true);
    } else if (event.key === "ArrowRight") {
      showSlide(currentIndex + 1);
      setIsPaused(true);
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.changedTouches[0]?.screenX ?? 0;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (total <= 1) return;
    const endX = event.changedTouches[0]?.screenX ?? 0;
    const deltaX = endX - touchStartXRef.current;
    if (Math.abs(deltaX) > 40) {
      showSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
      setIsPaused(true);
    }
  };

  return (
    <div
      className={styles.verifiedPartnersBlock}
      aria-roledescription="carousel"
      aria-label={heading}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className={styles.partnerSliderHeader}>
        <h3 className={styles.partnerSliderTitle}>{heading}</h3>

        {total > 1 && (
          <div className={styles.partnerSliderControls}>
            <span className={styles.partnerSliderCounter} aria-live="polite">
              {currentIndex + 1} / {total}
            </span>
            <div className={styles.partnerSliderButtons}>
              <button
                type="button"
                className={styles.partnerCtrlBtn}
                onClick={() => {
                  showSlide(currentIndex - 1);
                  setIsPaused(true);
                }}
                aria-label={t("slider.prev")}
              >
                ‹
              </button>
              <button
                type="button"
                className={`${styles.partnerCtrlBtn} ${styles.partnerCtrlToggle}`}
                aria-pressed={isPaused}
                aria-label={isPaused ? t("slider.resume") : t("slider.pause")}
                onClick={() => setIsPaused((prev) => !prev)}
              >
                {isPaused ? "▶" : "⏸"}
              </button>
              <button
                type="button"
                className={styles.partnerCtrlBtn}
                onClick={() => {
                  showSlide(currentIndex + 1);
                  setIsPaused(true);
                }}
                aria-label={t("slider.next")}
              >
                ›
              </button>
            </div>
          </div>
        )}
      </div>

      <div className={styles.partnerSliderViewport}>
        <div
          className={styles.partnerSliderTrack}
          style={{ transform: `translate3d(-${currentIndex * 100}%, 0, 0)` }}
        >
          {partners.map((partner, idx) => {
            const logoSrc = resolveMediaUrl(partner.logo);
            const name = partner.translation?.name || partner.slug;
            const desc = partner.translation?.description || "";
            const isActive = idx === currentIndex;
            return (
              <article
                key={partner.slug || idx}
                className={`card ${styles.partnerSlideCard}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} / ${total}: ${name}`}
                aria-hidden={!isActive}
              >
                <div className={styles.partnerSlideEmblem}>
                  {logoSrc ? (
                    <img
                      src={logoSrc}
                      alt={name}
                      className={styles.partnerSlideLogo}
                      loading={idx === 0 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  ) : (
                    <span
                      className={styles.partnerSlideFallback}
                      aria-hidden="true"
                    >
                      {name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>

                <div className={styles.partnerSlideBody}>
                  <span className={styles.metaCategory}>
                    {getPartnerTypeLabel(partner.partner_type, lang)}
                  </span>
                  <h4>{name}</h4>
                  {desc && <p>{desc}</p>}
                  {partner.website_url && (
                    <a
                      href={sanitizeUrl(partner.website_url, "#")}
                      className={`text-link ${styles.partnerSlideLink}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {visitSiteLabel} ↗
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {total > 1 && (
        <div
          className={styles.partnerSelectorRail}
          role="tablist"
          aria-label={heading}
        >
          {partners.map((partner, idx) => {
            const logoSrc = resolveMediaUrl(partner.logo);
            const name = partner.translation?.name || partner.slug;
            const isActive = idx === currentIndex;
            return (
              <button
                key={`sel-${partner.slug || idx}`}
                type="button"
                className={`${styles.partnerSelectorItem} ${
                  isActive ? styles.partnerSelectorItemActive : ""
                }`}
                role="tab"
                aria-selected={isActive}
                aria-label={name}
                onClick={() => {
                  showSlide(idx);
                  setIsPaused(true);
                }}
              >
                {logoSrc && (
                  <img
                    src={logoSrc}
                    alt=""
                    className={styles.partnerSelectorThumb}
                    loading="lazy"
                    decoding="async"
                    aria-hidden="true"
                  />
                )}
                <span className={styles.partnerSelectorName}>{name}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
