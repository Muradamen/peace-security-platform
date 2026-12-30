"use client";

import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import {
  BUREAU_EMBLEM_FALLBACK,
  type LeadershipImage,
} from "../../data/leadership";
import styles from "./LeadershipSlider.module.css";

interface LeadershipSliderProps {
  sliderId: string;
  leaderName: string;
  images: LeadershipImage[];
  eager?: boolean;
  aspectRatio?: string;
  variant?: "regional" | "bureau-head" | "bureau-vice-head";
  labels: {
    carouselSuffix: string;
    prevLabel: string;
    nextLabel: string;
    dotLabelPrefix: string;
    slideOfSeparator: string;
    portraitFallbackNote: string;
  };
}

export default function LeadershipSlider({
  leaderName,
  images = [],
  eager = false,
  aspectRatio = "4 / 3",
  variant = "bureau-vice-head",
  labels,
}: LeadershipSliderProps) {
  const totalSlides = images.length;
  const isMultiSlide = totalSlides > 1;
  const hasImages = totalSlides > 0;
  const emblemSize =
    variant === "regional" ? 84 : variant === "bureau-head" ? 76 : 62;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [failedIndices, setFailedIndices] = useState<Record<number, boolean>>(
    {}
  );
  const touchRef = useRef<{ x: number; y: number } | null>(null);

  const goToSlide = (targetIndex: number) => {
    if (totalSlides <= 1) return;
    setCurrentIndex(((targetIndex % totalSlides) + totalSlides) % totalSlides);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!isMultiSlide) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToSlide(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goToSlide(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goToSlide(totalSlides - 1);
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
    if (!touchRef.current || event.changedTouches.length !== 1 || !isMultiSlide) {
      return;
    }
    const dx = event.changedTouches[0].clientX - touchRef.current.x;
    const dy = event.changedTouches[0].clientY - touchRef.current.y;
    touchRef.current = null;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
      goToSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  };

  return (
    <div
      className={styles.lsSliderShell}
      role={isMultiSlide ? "region" : undefined}
      aria-roledescription={isMultiSlide ? "carousel" : undefined}
      aria-label={
        isMultiSlide ? `${leaderName} ${labels.carouselSuffix}` : undefined
      }
      tabIndex={isMultiSlide ? 0 : undefined}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {hasImages ? (
        <div className={styles.lsViewport} style={{ aspectRatio }}>
          <div
            className={styles.lsTrack}
            style={{ transform: `translate3d(-${currentIndex * 100}%, 0, 0)` }}
          >
            {images.map((image, idx) => {
              const failed = Boolean(failedIndices[idx]);
              return (
                <figure
                  key={`${image.src}-${idx}`}
                  className={styles.lsSlide}
                  aria-hidden={isMultiSlide && idx !== currentIndex}
                >
                  {!failed ? (
                    <img
                      src={image.src}
                      alt={image.alt}
                      className={styles.lsImg}
                      loading={eager && idx === 0 ? "eager" : "lazy"}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedIndices((prev) => ({ ...prev, [idx]: true }))
                      }
                    />
                  ) : (
                    <div className={styles.lsImgFallback} aria-hidden="true">
                      <img
                        src={BUREAU_EMBLEM_FALLBACK}
                        alt=""
                        width={emblemSize}
                        height={emblemSize}
                        loading="lazy"
                        decoding="async"
                      />
                      <span>{labels.portraitFallbackNote}</span>
                    </div>
                  )}
                  {image.caption && (
                    <figcaption className={styles.lsCaption}>
                      <span>{image.caption}</span>
                    </figcaption>
                  )}
                </figure>
              );
            })}
          </div>

          {isMultiSlide && (
            <>
              <div className={styles.lsCounter} aria-hidden="true">
                {currentIndex + 1} / {totalSlides}
              </div>

              <button
                type="button"
                className={`${styles.lsNavBtn} ${styles.lsPrev}`}
                aria-label={`${labels.prevLabel} — ${leaderName}`}
                onClick={() => goToSlide(currentIndex - 1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <button
                type="button"
                className={`${styles.lsNavBtn} ${styles.lsNext}`}
                aria-label={`${labels.nextLabel} — ${leaderName}`}
                onClick={() => goToSlide(currentIndex + 1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </>
          )}
        </div>
      ) : (
        <div className={styles.lsViewport} style={{ aspectRatio }}>
          <div className={styles.lsImgFallback}>
            <img
              src={BUREAU_EMBLEM_FALLBACK}
              alt={labels.portraitFallbackNote}
              width={emblemSize}
              height={emblemSize}
              loading="lazy"
              decoding="async"
            />
            <span>{labels.portraitFallbackNote}</span>
          </div>
        </div>
      )}

      {isMultiSlide && (
        <>
          <div
            className={styles.lsDots}
            role="tablist"
            aria-label={`${leaderName} ${labels.carouselSuffix}`}
          >
            {images.map((image, idx) => (
              <button
                key={`dot-${image.src}-${idx}`}
                type="button"
                className={`${styles.lsDot} ${
                  idx === currentIndex ? styles.lsDotActive : ""
                }`}
                aria-label={`${labels.dotLabelPrefix} ${idx + 1} ${labels.slideOfSeparator} ${totalSlides}`}
                aria-pressed={idx === currentIndex}
                onClick={() => goToSlide(idx)}
              />
            ))}
          </div>

          <p className={styles.srOnly} aria-live="polite">
            {`${labels.dotLabelPrefix} ${currentIndex + 1} ${labels.slideOfSeparator} ${totalSlides}`}
          </p>
        </>
      )}
    </div>
  );
}
