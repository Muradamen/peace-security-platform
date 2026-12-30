"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import styles from "./SearchClient.module.css";

export type SearchItemType =
  | "news"
  | "announcement"
  | "event"
  | "publication"
  | "faq"
  | "page";

export interface LocalSearchItem {
  key: string;
  type: SearchItemType;
  title: string;
  description: string;
  searchText?: string;
  meta?: string;
  href: string;
}

export interface SearchLabels {
  placeholder: string;
  submitLabel: string;
  clearLabel: string;
  emptyText: string;
  initialPrompt: string;
  quickSearchTitle: string;
  resultsCount: string;
  sectionBadge: string;
  filterAriaLabel: string;
  types: Record<"all" | SearchItemType, string>;
  suggestions: string[];
}

interface SearchClientProps {
  apiBaseUrl: string;
  lang: string;
  base: string;
  labels: SearchLabels;
  localIndex: LocalSearchItem[];
}

const FILTER_ORDER: Array<"all" | SearchItemType> = [
  "all",
  "news",
  "announcement",
  "event",
  "publication",
  "faq",
  "page",
];

export default function SearchClient({
  apiBaseUrl,
  lang,
  base,
  labels,
  localIndex,
}: SearchClientProps) {
  const [query, setQuery] = useState("");
  const [activeType, setActiveType] = useState<"all" | SearchItemType>("all");
  const [results, setResults] = useState<LocalSearchItem[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const runSearch = useCallback(
    async (rawQuery: string, updateUrl = false) => {
      const trimmed = rawQuery.trim();
      if (updateUrl && typeof window !== "undefined") {
        const url = new URL(window.location.href);
        if (trimmed) {
          url.searchParams.set("q", trimmed);
        } else {
          url.searchParams.delete("q");
        }
        window.history.replaceState({}, "", url.toString());
      }

      if (!trimmed) {
        setResults([]);
        setHasSearched(false);
        setIsSearching(false);
        return;
      }

      setHasSearched(true);
      setIsSearching(true);
      const qLower = trimmed.toLowerCase();
      const collected: LocalSearchItem[] = [];
      const seenKeys = new Set<string>();
      const cleanBase = (apiBaseUrl || "").replace(/\/+$/, "");

      if (cleanBase) {
        const [newsRes, annRes, pubRes] = await Promise.allSettled([
          fetch(
            `${cleanBase}/api/v1/news/?lang=${encodeURIComponent(lang)}&search=${encodeURIComponent(trimmed)}`
          ),
          fetch(
            `${cleanBase}/api/v1/announcements/?lang=${encodeURIComponent(lang)}&search=${encodeURIComponent(trimmed)}`
          ),
          fetch(
            `${cleanBase}/api/v1/publications/?lang=${encodeURIComponent(lang)}&search=${encodeURIComponent(trimmed)}`
          ),
        ]);

        if (newsRes.status === "fulfilled" && newsRes.value.ok) {
          try {
            const payload = await newsRes.value.json();
            for (const article of payload.results || []) {
              const key = `news:${article.slug}`;
              if (seenKeys.has(key)) continue;
              seenKeys.add(key);
              collected.push({
                key,
                type: "news",
                title: article.translation?.title || article.slug,
                description: article.translation?.excerpt || "",
                meta: article.category?.name || "",
                href: `${base}/news/${encodeURIComponent(article.slug)}`,
              });
            }
          } catch {
            // Ignore malformed payload
          }
        }

        if (annRes.status === "fulfilled" && annRes.value.ok) {
          try {
            const payload = await annRes.value.json();
            for (const item of payload.results || []) {
              const itemType: SearchItemType = item.is_event ? "event" : "announcement";
              const key = `${itemType}:${item.slug}`;
              if (seenKeys.has(key)) continue;
              seenKeys.add(key);
              collected.push({
                key,
                type: itemType,
                title: item.translation?.title || item.slug,
                description: item.translation?.description || "",
                meta: item.event_location || item.category || "",
                href: `${base}/${item.is_event ? "events" : "announcements"}`,
              });
            }
          } catch {
            // Ignore malformed payload
          }
        }

        if (pubRes.status === "fulfilled" && pubRes.value.ok) {
          try {
            const payload = await pubRes.value.json();
            for (const pub of payload.results || []) {
              const key = `publication:${pub.slug}`;
              if (seenKeys.has(key)) continue;
              seenKeys.add(key);
              collected.push({
                key,
                type: "publication",
                title: pub.translation?.title || pub.slug,
                description: pub.translation?.description || "",
                meta: pub.category_display || "",
                href: `${base}/publications?category=${encodeURIComponent(pub.category || "all")}#archive`,
              });
            }
          } catch {
            // Ignore malformed payload
          }
        }
      }

      for (const item of localIndex) {
        if (seenKeys.has(item.key)) continue;
        const haystack = `${item.title} ${item.description} ${item.meta || ""} ${item.searchText || ""}`.toLowerCase();
        if (haystack.includes(qLower)) {
          seenKeys.add(item.key);
          collected.push(item);
        }
      }

      setResults(collected);
      setIsSearching(false);
    },
    [apiBaseUrl, base, lang, localIndex]
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get("q") || "";
    const initialType = params.get("type") || "all";
    if (FILTER_ORDER.includes(initialType as "all" | SearchItemType)) {
      setActiveType(initialType as "all" | SearchItemType);
    }
    if (initialQ) {
      setQuery(initialQ);
      void runSearch(initialQ, false);
    }
  }, [runSearch]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: results.length };
    for (const item of results) {
      map[item.type] = (map[item.type] || 0) + 1;
    }
    return map;
  }, [results]);

  const visibleResults = useMemo(() => {
    if (activeType === "all") return results;
    return results.filter((item) => item.type === activeType);
  }, [results, activeType]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setActiveType("all");
    void runSearch(query, true);
  };

  const handleQuickSearch = (term: string) => {
    setQuery(term);
    setActiveType("all");
    void runSearch(term, true);
  };

  const handleClear = () => {
    setQuery("");
    setActiveType("all");
    void runSearch("", true);
  };

  return (
    <div className={`container ${styles.searchContainer}`}>
      <form className={styles.searchBox} onSubmit={handleSubmit}>
        <input
          type="search"
          name="q"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={labels.placeholder}
          aria-label={labels.placeholder}
        />
        <div className={styles.searchActions}>
          <button type="submit" className="primary-button">
            {labels.submitLabel}
          </button>
          {query && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={handleClear}
            >
              {labels.clearLabel}
            </button>
          )}
        </div>
      </form>

      {!hasSearched && (
        <div className={styles.promptBox}>
          <p className={styles.promptText}>{labels.initialPrompt}</p>
          <span className={styles.quickLabel}>{labels.quickSearchTitle}</span>
          <div className={styles.suggestionsRow}>
            {labels.suggestions.map((term) => (
              <button
                key={term}
                type="button"
                className={styles.suggestionBtn}
                onClick={() => handleQuickSearch(term)}
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}

      {hasSearched && (
        <>
          <div
            className={styles.filterBar}
            role="tablist"
            aria-label={labels.filterAriaLabel}
          >
            {FILTER_ORDER.map((typeKey) => {
              const count = counts[typeKey] || 0;
              if (typeKey !== "all" && count === 0) return null;
              const isActive = activeType === typeKey;
              return (
                <button
                  key={typeKey}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.filterTab} ${isActive ? styles.filterTabActive : ""}`}
                  onClick={() => setActiveType(typeKey)}
                >
                  <span>{labels.types[typeKey]}</span>
                  <span className={styles.filterCount}>{count}</span>
                </button>
              );
            })}
          </div>

          <p className={styles.summaryLine} aria-live="polite">
            {isSearching
              ? `${labels.submitLabel}...`
              : `${visibleResults.length} ${labels.resultsCount}`}
          </p>
        </>
      )}

      <div className={styles.resultsList} aria-live="polite">
        {visibleResults.map((item) => (
          <Link key={item.key} href={item.href} className={`card ${styles.resultCard}`}>
            <div className={styles.resultMeta}>
              <span className={styles.typeBadge}>{labels.types[item.type]}</span>
              {item.meta && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{item.meta}</span>
                </>
              )}
            </div>
            <h3>{item.title}</h3>
            <p>{item.description || labels.sectionBadge}</p>
          </Link>
        ))}

        {hasSearched && !isSearching && visibleResults.length === 0 && (
          <div className={styles.emptyBox} role="status">
            <p>{labels.emptyText}</p>
          </div>
        )}
      </div>
    </div>
  );
}
