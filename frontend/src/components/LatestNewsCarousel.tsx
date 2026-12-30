"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import Link from "next/link";
import type { LanguageCode, NewsArticle } from "../types/cms";
import { resolveMediaUrl, sanitizeUrl } from "../lib/api";
import { formatArticleDate } from "../lib/newsArticles";
import { useTranslations } from "../i18n/translations";
import { DEFAULT_LOGO_PATH } from "../lib/institutional";
import styles from "./LatestNewsCarousel.module.css";

interface LatestNewsCarouselProps {
  articles: NewsArticle[];
  lang: LanguageCode;
  eyebrow: string;
  heading: string;
  readMoreLabel: string;
  publishedFallback: string;
  allStoriesHeading: string;
}

export default function LatestNewsCarousel({
  articles = [],
  lang,
  eyebrow,
  heading,
  readMoreLabel,
  publishedFallback,
  allStoriesHeading,
}: LatestNewsCarouselProps) {
  const t = useTranslations(lang);
  const base = `/${lang}`;
  const cleanReadMore = readMoreLabel.replace(/\s*→\s*$/, "").trim();

  const slides = useMemo(
    () =>
      [...articles]
        .sort((a, b) => {
          const tA = a.published_at ? new Date(a.published_at).getTime() : 0;
          const tB = b.published_at ? new Date(b.published_at).getTime() : 0;
          return (Number.isNaN(tB) ? 0 : tB) - (Number.isNaN(tA) ? 0 : tA);
        })
        .slice(0, 5),
    [articles]
  );

  const total = slides.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [failedSlugs, setFailedSlugs] = useState<Record<string, boolean>>({});
  const touchRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsPaused(true);
    }
  }, []);

  const goToSlide = useCallback(
    (targetIndex: number) => {
      if (total === 0) return;
      setCurrentIndex(((targetIndex % total) + total) % total);
    },
    [total]
  );

  useEffect(() => {
    if (total <= 1 || isPaused || isHovered) return;
    const id = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => window.clearInterval(id);
  }, [isHovered, isPaused, total]);

  if (total === 0) return null;

  const activeArticle = slides[currentIndex] ?? slides[0];
  const title = activeArticle.translation?.title || activeArticle.slug;
  const excerpt = activeArticle.translation?.excerpt || "";
  const category = activeArticle.category?.name || "News";
  const formattedDate = formatArticleDate(
    activeArticle.published_at,
    lang,
    publishedFallback,
    activeArticle.slug
  );
  const href = sanitizeUrl(`${base}/news/${activeArticle.slug}`, "#");
  const imgUrl = resolveMediaUrl(activeArticle.featured_image);
  const imgAlt = activeArticle.featured_image_alt || title;
  const imageFailed = Boolean(failedSlugs[activeArticle.slug]);
  const showImage = Boolean(imgUrl) && !imageFailed;

  const pad = (n: number) => String(n).padStart(2, "0");

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (total <= 1) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToSlide(currentIndex - 1);
      setIsPaused(true);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToSlide(currentIndex + 1);
      setIsPaused(true);
    } else if (event.key === "Home") {
      event.preventDefault();
      goToSlide(0);
      setIsPaused(true);
    } else if (event.key === "End") {
      event.preventDefault();
      goToSlide(total - 1);
      setIsPaused(true);
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) return;
    touchRef.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (!touchRef.current || event.changedTouches.length !== 1 || total <= 1) {
      return;
    }
    const dx = event.changedTouches[0].clientX - touchRef.current.x;
    const dy = event.changedTouches[0].clientY - touchRef.current.y;
    touchRef.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      goToSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
      setIsPaused(true);
    }
  };

  return (
    <div
      className={styles.lncWrapper}
      role="region"
      aria-roledescription="carousel"
      aria-label={heading}
      tabIndex={0}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className={styles.lncHeader}>
        <div className={styles.lncTitleGroup}>
          <span className="section-label">{eyebrow}</span>
          <h2 className={styles.lncHeading}>{heading}</h2>
        </div>

        {total > 1 && (
          <div className={styles.lncControls}>
            <span className={styles.lncCounter} aria-live="polite">
              {pad(currentIndex + 1)} / {pad(total)}
            </span>
            <div className={styles.lncBtnGroup}>
              <button
                type="button"
                className={styles.lncBtn}
                onClick={() => {
                  goToSlide(currentIndex - 1);
                  setIsPaused(true);
                }}
                aria-label={t("slider.prev")}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className={`${styles.lncBtn} ${styles.lncBtnToggle}`}
                aria-pressed={isPaused}
                aria-label={isPaused ? t("slider.resume") : t("slider.pause")}
                onClick={() => setIsPaused((prev) => !prev)}
              >
                {isPaused ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <polygon points="7 5 19 12 7 19 7 5" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                className={styles.lncBtn}
                onClick={() => {
                  goToSlide(currentIndex + 1);
                  setIsPaused(true);
                }}
                aria-label={t("slider.next")}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>

      <div className={styles.lncStage}>
        <article
          key={activeArticle.slug}
          className={styles.lncSlide}
          role="group"
          aria-roledescription="slide"
          aria-label={`${currentIndex + 1} / ${total}: ${title}`}
        >
          <Link href={href} className={styles.lncMediaLink}>
            {showImage && imgUrl ? (
              <>
                <img
                  src={imgUrl}
                  alt=""
                  aria-hidden="true"
                  className={styles.lncMediaBackdrop}
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <img
                  src={imgUrl}
                  alt={imgAlt}
                  className={styles.lncMediaImg}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedSlugs((prev) => ({
                      ...prev,
                      [activeArticle.slug]: true,
                    }))
                  }
                />
              </>
            ) : (
              <div className={styles.lncMediaFallback}>
                <img
                  src={DEFAULT_LOGO_PATH}
                  alt=""
                  width={68}
                  height={68}
                  aria-hidden="true"
                />
                <span>{category}</span>
              </div>
            )}
          </Link>

          <div className={styles.lncContent}>
            <div className={styles.lncMeta}>
              <span className={styles.lncCategory}>{category}</span>
              <span className={styles.lncSep} aria-hidden="true">
                ·
              </span>
              <time>{formattedDate}</time>
            </div>

            <h3 className={styles.lncSlideTitle}>
              <Link href={href}>{title}</Link>
            </h3>

            {excerpt && <p className={styles.lncExcerpt}>{excerpt}</p>}

            <div className={styles.lncActions}>
              <Link href={href} className={`primary-button ${styles.lncCta}`}>
                <span>{cleanReadMore}</span>
                <svg viewBox="0 0 16 16" width={15} height={15} aria-hidden="true">
                  <path d="M3.5 8h9m-3.5-3.5L12.5 8 9 11.5" />
                </svg>
              </Link>
            </div>
          </div>
        </article>
      </div>

      {total > 1 && (
        <div
          className={styles.lncSelectorRail}
          role="tablist"
          aria-label={heading}
        >
          {slides.map((article, idx) => {
            const tabTitle = article.translation?.title || article.slug;
            const tabCat = article.category?.name || "News";
            const isActive = idx === currentIndex;
            return (
              <button
                key={article.slug}
                type="button"
                role="tab"
                className={`${styles.lncSelectorTab} ${
                  isActive ? styles.lncSelectorTabActive : ""
                }`}
                aria-selected={isActive}
                onClick={() => {
                  goToSlide(idx);
                  setIsPaused(true);
                }}
              >
                <span className={styles.lncTabIndex}>{pad(idx + 1)}</span>
                <span className={styles.lncTabCopy}>
                  <span className={styles.lncTabCat}>{tabCat}</span>
                  <span className={styles.lncTabTitle}>{tabTitle}</span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className={styles.lncDividerRow}>
        <h2 className={styles.lncArchiveTitle}>{allStoriesHeading}</h2>
      </div>
    </div>
  );
}
