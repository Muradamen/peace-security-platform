"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import styles from "./GalleryLightboxClient.module.css";

export interface GalleryLightboxPhoto {
  image: string;
  alt: string;
  title: string;
  caption: string;
  category?: string;
  categoryLabel?: string;
  dateLabel?: string;
}

export interface GalleryCategoryTab {
  key: string;
  label: string;
}

interface GalleryLightboxClientProps {
  photos: GalleryLightboxPhoto[];
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  gridClassName?: string;
  tabs?: GalleryCategoryTab[];
  filterAriaLabel?: string;
  photosCountLabel?: string;
  openLabel?: string;
  emptyText?: string;
}

export default function GalleryLightboxClient({
  photos,
  closeLabel,
  prevLabel,
  nextLabel,
  gridClassName = "grid-3",
  tabs,
  filterAriaLabel = "Filter photographs",
  photosCountLabel = "photos",
  openLabel = "Open photograph",
  emptyText = "No photographs match this category.",
}: GalleryLightboxClientProps) {
  const [selectedCat, setSelectedCat] = useState("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();

  const filteredPhotos = useMemo(() => {
    if (!tabs || selectedCat === "all") return photos;
    return photos.filter((photo) => photo.category === selectedCat);
  }, [photos, selectedCat, tabs]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (activeIndex !== null) {
      if (!dlg.open) dlg.showModal?.();
    } else if (dlg.open) {
      dlg.close?.();
    }
  }, [activeIndex]);

  useEffect(() => {
    setActiveIndex(null);
  }, [selectedCat]);

  const showAt = (nextIdx: number) => {
    if (filteredPhotos.length === 0) return;
    setActiveIndex((nextIdx + filteredPhotos.length) % filteredPhotos.length);
  };

  const currentPhoto =
    activeIndex !== null && filteredPhotos[activeIndex]
      ? filteredPhotos[activeIndex]
      : null;

  return (
    <>
      {tabs && tabs.length > 0 && (
        <div className={styles.filterHeader}>
          <div className={styles.filterTabs} role="tablist" aria-label={filterAriaLabel}>
            {tabs.map((tab) => {
              const isActive = tab.key === selectedCat;
              const count =
                tab.key === "all"
                  ? photos.length
                  : photos.filter((p) => p.category === tab.key).length;
              if (tab.key !== "all" && count === 0) return null;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.filterTab} ${isActive ? styles.filterTabActive : ""}`}
                  onClick={() => setSelectedCat(tab.key)}
                >
                  <span>{tab.label}</span>
                  <span className={styles.tabCount}>{count}</span>
                </button>
              );
            })}
          </div>
          <span className={styles.countSummary}>
            {filteredPhotos.length} {photosCountLabel}
          </span>
        </div>
      )}

      {filteredPhotos.length > 0 ? (
        <div className={gridClassName}>
          {filteredPhotos.map((photo, idx) => (
            <button
              key={`${photo.image}-${idx}`}
              type="button"
              className={`card ${styles.albumCard} ${styles.galleryItemBtn}`}
              aria-label={`${openLabel}: ${photo.title}`}
              onClick={() => setActiveIndex(idx)}
            >
              <div className={styles.coverFrame}>
                <img
                  src={photo.image}
                  alt={photo.alt}
                  className={styles.albumCover}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                {photo.categoryLabel && (
                  <span className={styles.categoryBadge}>{photo.categoryLabel}</span>
                )}
              </div>
              <div className={styles.cardContent}>
                <h3>{photo.title}</h3>
                <p>{photo.caption}</p>
                {photo.dateLabel && (
                  <span className={styles.dateMeta}>{photo.dateLabel}</span>
                )}
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className={styles.emptyBox} role="status">
          <p>{emptyText}</p>
        </div>
      )}

      <dialog
        ref={dialogRef}
        className={styles.galleryLightbox}
        aria-modal="true"
        aria-labelledby={titleId}
        onClose={() => setActiveIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveIndex(null);
        }}
        onKeyDown={(e) => {
          if (activeIndex === null) return;
          if (e.key === "ArrowLeft") showAt(activeIndex - 1);
          if (e.key === "ArrowRight") showAt(activeIndex + 1);
          if (e.key === "Escape") setActiveIndex(null);
        }}
      >
        <div className={styles.lightboxSurface}>
          <div className={styles.lightboxTopbar}>
            <div className={styles.lightboxMetaLeft}>
              <span className={styles.lightboxCounter}>
                {(activeIndex ?? 0) + 1} / {filteredPhotos.length}
              </span>
              {currentPhoto?.categoryLabel && (
                <span className={styles.lightboxCategory}>
                  {currentPhoto.categoryLabel}
                </span>
              )}
            </div>
            <button
              type="button"
              className={styles.lightboxClose}
              aria-label={closeLabel}
              onClick={() => setActiveIndex(null)}
            >
              ✕
            </button>
          </div>
          <div className={styles.lightboxStage}>
            <button
              type="button"
              className={styles.lightboxNav}
              aria-label={prevLabel}
              onClick={() => showAt((activeIndex ?? 0) - 1)}
            >
              ‹
            </button>
            <figure className={styles.lightboxFigure}>
              {currentPhoto && (
                <>
                  <img
                    src={currentPhoto.image}
                    alt={currentPhoto.alt || currentPhoto.title}
                    referrerPolicy="no-referrer"
                  />
                  <figcaption className={styles.lightboxFigcaption}>
                    <h3 id={titleId}>{currentPhoto.title}</h3>
                    <p>{currentPhoto.caption}</p>
                    {currentPhoto.dateLabel && (
                      <span className={styles.lightboxDate}>
                        {currentPhoto.dateLabel}
                      </span>
                    )}
                  </figcaption>
                </>
              )}
            </figure>
            <button
              type="button"
              className={styles.lightboxNav}
              aria-label={nextLabel}
              onClick={() => showAt((activeIndex ?? 0) + 1)}
            >
              ›
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
