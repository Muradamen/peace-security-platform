"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./HomepageGalleryShowcase.module.css";

export interface HomepageGalleryPhoto {
  image: string;
  alt: string;
  title: string;
  caption: string;
}

interface HomepageGalleryShowcaseProps {
  photos: HomepageGalleryPhoto[];
  openLightboxLabel: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
}

export default function HomepageGalleryShowcase({
  photos,
  openLightboxLabel,
  closeLabel,
  prevLabel,
  nextLabel,
}: HomepageGalleryShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (activeIndex !== null) {
      if (!dlg.open) {
        if (typeof dlg.showModal === "function") {
          dlg.showModal();
        } else {
          dlg.setAttribute("open", "true");
        }
      }
    } else if (dlg.open) {
      if (typeof dlg.close === "function") {
        dlg.close();
      } else {
        dlg.removeAttribute("open");
      }
    }
  }, [activeIndex]);

  const showAt = (idx: number) => {
    if (photos.length === 0) return;
    setActiveIndex((idx + photos.length) % photos.length);
  };

  const currentPhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <>
      <div className={styles.galleryShowcaseGrid}>
        {photos.map((item, idx) => (
          <button
            key={`${item.image}-${idx}`}
            type="button"
            className={styles.galleryShowcaseCard}
            onClick={() => setActiveIndex(idx)}
            aria-label={`${openLightboxLabel}: ${item.title}`}
          >
            <div className={styles.galleryThumbWrap}>
              <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
            </div>
            <div className={styles.galleryCardCaption}>
              <h3>{item.title}</h3>
              <p>{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className={styles.galleryLightbox}
        aria-labelledby={titleId}
        aria-modal="true"
        onClose={() => setActiveIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveIndex(null);
        }}
        onKeyDown={(e) => {
          if (activeIndex === null) return;
          if (e.key === "ArrowLeft") showAt(activeIndex - 1);
          if (e.key === "ArrowRight") showAt(activeIndex + 1);
        }}
      >
        <div className={styles.lightboxSurface}>
          <div className={styles.lightboxTopbar}>
            <span className={styles.lightboxCounter}>
              {(activeIndex ?? 0) + 1} / {photos.length}
            </span>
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
                  <img src={currentPhoto.image} alt={currentPhoto.alt || currentPhoto.title} />
                  <figcaption className={styles.lightboxFigcaption}>
                    <h3 id={titleId}>{currentPhoto.title}</h3>
                    <p>{currentPhoto.caption}</p>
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
