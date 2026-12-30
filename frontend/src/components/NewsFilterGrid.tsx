"use client";

import { useMemo, useState } from "react";
import NewsCard from "./NewsCard";
import styles from "./NewsFilterGrid.module.css";

export interface NewsGridItem {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  href: string;
  imageUrl: string | null;
  imageAlt: string;
}

interface NewsFilterGridProps {
  items: NewsGridItem[];
  categories: string[];
  searchPlaceholder: string;
  allCategoriesLabel: string;
  readMoreLabel: string;
  emptyMessage: string;
  offlineNote?: string | null;
}

export default function NewsFilterGrid({
  items,
  categories,
  searchPlaceholder,
  allCategoriesLabel,
  readMoreLabel,
  emptyMessage,
  offlineNote = null,
}: NewsFilterGridProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const filteredItems = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const cat = selectedCategory.trim().toLowerCase();
    return items.filter((item) => {
      const titleLower = item.title.toLowerCase();
      const catLower = item.category.toLowerCase();
      const matchesTerm = !term || titleLower.includes(term) || catLower.includes(term);
      const matchesCat = !cat || catLower === cat;
      return matchesTerm && matchesCat;
    });
  }, [items, searchTerm, selectedCategory]);

  return (
    <>
      <div className={styles.filterBar}>
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          className={styles.searchInput}
        />
        {categories.length > 0 && (
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label={allCategoriesLabel}
            className={styles.categorySelect}
          >
            <option value="">{allCategoriesLabel}</option>
            {categories.map((cat) => (
              <option key={cat} value={cat.toLowerCase()}>
                {cat}
              </option>
            ))}
          </select>
        )}
      </div>

      {filteredItems.length > 0 ? (
        <div className="grid-3">
          {filteredItems.map((article) => (
            <div key={article.slug}>
              <NewsCard
                title={article.title}
                date={article.date}
                category={article.category}
                excerpt={article.excerpt}
                href={article.href}
                imageUrl={article.imageUrl}
                imageAlt={article.imageAlt}
                readMoreLabel={readMoreLabel}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.emptyCmsBox} role="status">
          <p>{emptyMessage}</p>
          {offlineNote && <p className={styles.offlineNote}>{offlineNote}</p>}
        </div>
      )}
    </>
  );
}
