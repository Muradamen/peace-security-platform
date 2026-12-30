"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import Link from "next/link";
import type { HeroSlide, LanguageCode } from "../types/cms";
import { resolveMediaUrl, sanitizeUrl } from "../lib/api";
import { HOMEPAGE_COPY } from "../lib/homepageCopy";
import {
  resolveInstitutionalIdentity,
  type ResolvedInstitutionalIdentity,
} from "../lib/institutional";
import { useTranslations } from "../i18n/translations";
import styles from "./HeroSlider.module.css";

interface HeroSliderProps {
  slides: HeroSlide[];
  lang: LanguageCode;
  offline?: boolean;
  identity?: ResolvedInstitutionalIdentity;
}

export default function HeroSlider({
  slides = [],
  lang,
  offline = false,
  identity: passedIdentity,
}: HeroSliderProps) {
  const t = useTranslations(lang);
  const base = `/${lang}`;
  const identity = passedIdentity ?? resolveInstitutionalIdentity(lang);
  const copy = HOMEPAGE_COPY[lang] || HOMEPAGE_COPY.en;

  const resolveSlideHref = (rawPath: string): string => {
    if (rawPath.startsWith("#")) return `${base}${rawPath}`;
    if (rawPath.startsWith("http://") || rawPath.startsWith("https://")) {
      return sanitizeUrl(rawPath, `${base}/about`);
    }
    const normalized = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
    if (normalized.startsWith(`/${lang}/`) || normalized === `/${lang}`) {
      return normalized;
    }
    return `${base}${normalized}`;
  };

  const normalizedSlides =
    slides.length > 0
      ? slides.map((slide, idx) => {
          const trans = slide.translation;
          const fallbackSlide = copy.heroSlides[idx % copy.heroSlides.length];
          return {
            id: `cms-${slide.id}`,
            eyebrow: trans?.subtitle || fallbackSlide.eyebrow,
            title: trans?.title || identity.bureauName,
            description: trans?.description || fallbackSlide.description,
            imageUrl: resolveMediaUrl(slide.image) || fallbackSlide.image,
            alt: trans?.alt_text || trans?.title || identity.bureauName,
            ctaLabel: trans?.cta_title || fallbackSlide.ctaLabel,
            ctaUrl: trans?.cta_url
              ? sanitizeUrl(trans.cta_url, `${base}/about`)
              : resolveSlideHref(fallbackSlide.ctaPath),
            secondaryLabel:
              trans?.secondary_cta_title || fallbackSlide.secondaryLabel,
            secondaryUrl: trans?.secondary_cta_url
              ? sanitizeUrl(trans.secondary_cta_url, `${base}/mission-vision`)
              : resolveSlideHref(fallbackSlide.secondaryPath),
          };
        })
      : copy.heroSlides.map((slide, idx) => ({
          id: `hero-slide-${idx}`,
          eyebrow: slide.eyebrow,
          title: slide.title,
          description: slide.description,
          imageUrl: slide.image,
          alt: slide.alt,
          ctaLabel: slide.ctaLabel,
          ctaUrl: resolveSlideHref(slide.ctaPath),
          secondaryLabel: slide.secondaryLabel,
          secondaryUrl: resolveSlideHref(slide.secondaryPath),
        }));

  const total = normalizedSlides.length;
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
    }, 6500);
    return () => window.clearInterval(id);
  }, [isHovered, isPaused, total]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (total <= 1) return;
    if (event.key === "ArrowLeft") {
      showSlide(currentIndex - 1);
      setIsPaused(true);
    } else if (event.key === "ArrowRight") {
      showSlide(currentIndex + 1);
      setIsPaused(true);
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartXRef.current = event.changedTouches[0]?.screenX ?? 0;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (total <= 1) return;
    const endX = event.changedTouches[0]?.screenX ?? 0;
    const deltaX = endX - touchStartXRef.current;
    if (Math.abs(deltaX) > 40) {
      showSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
      setIsPaused(true);
    }
  };

  const isExternalHref = (href: string) =>
    href.startsWith("http://") || href.startsWith("https://");

  return (
    <section
      className={styles.heroSlider}
      aria-roledescription="carousel"
      aria-label={identity.bureauName}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className={styles.slidesViewport}>
        {normalizedSlides.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <article
              key={slide.id}
              className={`${styles.slideItem} ${
                isActive ? styles.slideItemActive : ""
              }`}
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${index + 1} of ${total}`}
              aria-hidden={!isActive}
            >
              <img
                src={slide.imageUrl}
                alt={slide.alt}
                className={styles.slideBg}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
              />
              <div className={styles.slideOverlay} aria-hidden="true" />

              <div className={`container ${styles.slideContent}`}>
                <div className={styles.slideText}>
                  <span className="eyebrow light-label">{slide.eyebrow}</span>
                  {index === 0 ? (
                    <h1>{slide.title}</h1>
                  ) : (
                    <h2 className={styles.slideH2}>{slide.title}</h2>
                  )}
                  <p className={styles.slideDescription}>{slide.description}</p>

                  {identity.showMottoInHero && (
                    <div
                      className={styles.heroMottoCallout}
                      aria-label="Official Peace Motto"
                    >
                      {identity.mottoLines.map((line, lineIdx) => (
                        <Fragment key={`${slide.id}-${line}`}>
                          <span className={styles.heroMottoLine}>{line}</span>
                          {lineIdx < identity.mottoLines.length - 1 && (
                            <span
                              className={styles.heroMottoSep}
                              aria-hidden="true"
                            >
                              ·
                            </span>
                          )}
                        </Fragment>
                      ))}
                    </div>
                  )}

                  <div className={`hero-actions ${styles.heroActions}`}>
                    {isExternalHref(slide.ctaUrl) ? (
                      <a
                        className="primary-button white-button"
                        href={slide.ctaUrl}
                      >
                        {slide.ctaLabel}
                      </a>
                    ) : (
                      <Link
                        className="primary-button white-button"
                        href={slide.ctaUrl}
                      >
                        {slide.ctaLabel}
                      </Link>
                    )}

                    {isExternalHref(slide.secondaryUrl) ? (
                      <a
                        className="secondary-button"
                        href={slide.secondaryUrl}
                      >
                        {slide.secondaryLabel}
                      </a>
                    ) : (
                      <Link
                        className="secondary-button"
                        href={slide.secondaryUrl}
                      >
                        {slide.secondaryLabel}
                      </Link>
                    )}
                  </div>
                </div>

                <aside
                  className={styles.heroSealCard}
                  aria-label={identity.bureauName}
                >
                  <div className={styles.heroSealFrame}>
                    <img
                      src={identity.logoUrl}
                      alt={identity.bureauName}
                      width={104}
                      height={104}
                      loading="eager"
                    />
                  </div>
                  <div className={styles.heroSealMeta}>
                    <strong className={styles.heroSealName}>
                      {identity.shortName}
                    </strong>
                    <span className={styles.heroSealTag}>
                      {identity.tagline}
                    </span>
                  </div>
                </aside>
              </div>
            </article>
          );
        })}
      </div>

      <div className={styles.sliderFooterBar}>
        <div className={`container ${styles.sliderControlsBar}`}>
          <div className={styles.sliderButtons}>
            <button
              type="button"
              className={styles.sliderBtn}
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
              className={`${styles.sliderBtn} ${styles.sliderToggle}`}
              aria-pressed={isPaused}
              aria-label={isPaused ? t("slider.resume") : t("slider.pause")}
              onClick={() => setIsPaused((prev) => !prev)}
            >
              {isPaused ? "▶" : "⏸"}
            </button>
            <button
              type="button"
              className={styles.sliderBtn}
              onClick={() => {
                showSlide(currentIndex + 1);
                setIsPaused(true);
              }}
              aria-label={t("slider.next")}
            >
              ›
            </button>
          </div>

          <div className={styles.sliderDotsWrap}>
            <span className={styles.sliderSourceNote}>
              {slides.length > 0
                ? ""
                : offline
                  ? t("cms.offlineNote")
                  : t("slider.empty")}
            </span>
            <div
              className={styles.sliderDots}
              role="tablist"
              aria-label="Choose a hero slide"
            >
              {normalizedSlides.map((slide, index) => {
                const isActive = index === currentIndex;
                return (
                  <button
                    key={`dot-${slide.id}`}
                    type="button"
                    className={`${styles.sliderDot} ${
                      isActive ? styles.sliderDotActive : ""
                    }`}
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to slide ${index + 1}`}
                    onClick={() => {
                      showSlide(index);
                      setIsPaused(true);
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
