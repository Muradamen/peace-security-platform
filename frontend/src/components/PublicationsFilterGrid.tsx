"use client";

import { useEffect, useMemo, useState } from "react";
import { sanitizeUrl } from "../lib/api";
import styles from "./PublicationsFilterGrid.module.css";

export interface PublicationCardView {
  id: string;
  category: string;
  badge: string;
  title: string;
  description: string;
  fileUrl: string | null;
}

export interface PublicationCategoryTab {
  key: string;
  label: string;
}

interface PublicationsFilterGridProps {
  tabs: PublicationCategoryTab[];
  tabListLabel: string;
  publications: PublicationCardView[];
  fallbackCategories: PublicationCardView[];
  downloadLabel: string;
  archiveRefLabel: string;
  noMatchesText: string;
  emptyCmsMessage: string;
  offlineNote?: string | null;
}

export default function PublicationsFilterGrid({
  tabs,
  tabListLabel,
  publications,
  fallbackCategories,
  downloadLabel,
  archiveRefLabel,
  noMatchesText,
  emptyCmsMessage,
  offlineNote = null,
}: PublicationsFilterGridProps) {
  const [selectedCat, setSelectedCat] = useState("all");

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("category") || "all";
    const norm = param.trim().toLowerCase();
    if (tabs.some((tab) => tab.key === norm)) {
      setSelectedCat(norm);
    }
  }, [tabs]);

  const handleSelect = (key: string) => {
    setSelectedCat(key);
    const url = new URL(window.location.href);
    if (key === "all") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", key);
    }
    window.history.replaceState({}, "", url.toString());
  };

  const matchCategory = (cardCatRaw: string) => {
    const cardCat = (cardCatRaw || "").toLowerCase();
    return (
      selectedCat === "all" ||
      cardCat === selectedCat ||
      (selectedCat === "guideline" && cardCat === "official_document")
    );
  };

  const visiblePublications = useMemo(
    () => publications.filter((p) => matchCategory(p.category)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [publications, selectedCat]
  );

  const visibleFallback = useMemo(
    () => fallbackCategories.filter((c) => matchCategory(c.category)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [fallbackCategories, selectedCat]
  );

  return (
    <>
      <div className={styles.pubFilters} role="tablist" aria-label={tabListLabel}>
        {tabs.map((tab) => {
          const isActive = tab.key === selectedCat;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              className={`${styles.pubFilterTab} ${isActive ? styles.pubFilterTabActive : ""}`}
              aria-selected={isActive}
              onClick={() => handleSelect(tab.key)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {publications.length > 0 ? (
        visiblePublications.length > 0 ? (
          <div className="grid-3">
            {visiblePublications.map((pub) => {
              const safeUrl = pub.fileUrl ? sanitizeUrl(pub.fileUrl, "") : "";
              return (
                <article key={pub.id} className={`card ${styles.pubCard}`}>
                  <span className={styles.pubCategory}>{pub.badge}</span>
                  <h3>{pub.title}</h3>
                  <p>{pub.description}</p>
                  <div className={styles.pubStatus}>
                    {safeUrl ? (
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                      >
                        {downloadLabel}
                      </a>
                    ) : (
                      <span>{archiveRefLabel}</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className={styles.emptyFilterNote}>{noMatchesText}</p>
        )
      ) : (
        <>
          <div className={styles.emptyCmsBox} role="status">
            <p>{emptyCmsMessage}</p>
            {offlineNote && <p className={styles.offlineNote}>{offlineNote}</p>}
          </div>

          {visibleFallback.length > 0 ? (
            <div className="grid-2">
              {visibleFallback.map((cat) => (
                <article key={cat.id} className={`card ${styles.pubCard}`}>
                  <span className={styles.pubCategory}>{cat.badge}</span>
                  <h3>{cat.title}</h3>
                  <p>{cat.description}</p>
                </article>
              ))}
            </div>
          ) : (
            <p className={styles.emptyFilterNote}>{noMatchesText}</p>
          )}
        </>
      )}
    </>
  );
}
