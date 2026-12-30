"use client";

import { useMemo, useState } from "react";
import { sanitizeUrl } from "../lib/api";
import styles from "./AnnouncementsFilterGrid.module.css";

export interface AnnouncementItemView {
  slug: string;
  title: string;
  desc: string;
  priority: string;
  formattedDate: string;
  category: string;
  fileUrl: string | null;
}

interface AnnouncementsFilterGridProps {
  items: AnnouncementItemView[];
  searchPlaceholder: string;
  allPrioritiesLabel: string;
  downloadLabel: string;
  priorityLabels?: {
    urgent: string;
    high: string;
    normal: string;
  };
  emptyFilterMessage?: string;
}

export default function AnnouncementsFilterGrid({
  items,
  searchPlaceholder,
  allPrioritiesLabel,
  downloadLabel,
  priorityLabels = { urgent: "Urgent", high: "High", normal: "Normal" },
  emptyFilterMessage = "No announcements match your current search or filter.",
}: AnnouncementsFilterGridProps) {
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState("");

  const getPriorityText = (raw: string) => {
    const key = (raw || "normal").toLowerCase();
    if (key === "urgent") return priorityLabels.urgent;
    if (key === "high") return priorityLabels.high;
    return priorityLabels.normal;
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const prio = priority.trim().toLowerCase();
    return items.filter((item) => {
      const okTitle =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      const okPrio = !prio || (item.priority || "normal").toLowerCase() === prio;
      return okTitle && okPrio;
    });
  }, [items, query, priority]);

  return (
    <>
      <div className={styles.filterBar}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          className={styles.searchInput}
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label={allPrioritiesLabel}
          className={styles.prioritySelect}
        >
          <option value="">{allPrioritiesLabel}</option>
          <option value="urgent">{priorityLabels.urgent}</option>
          <option value="high">{priorityLabels.high}</option>
          <option value="normal">{priorityLabels.normal}</option>
        </select>
      </div>

      {filtered.length > 0 ? (
        <div className="grid-2">
          {filtered.map((item) => {
            const safeFileUrl = item.fileUrl ? sanitizeUrl(item.fileUrl, "") : "";
            const prioKey = (item.priority || "normal").toLowerCase();
            return (
              <article key={item.slug} className={`card ${styles.annCard}`}>
                <div className={styles.annMeta}>
                  <span
                    className={`${styles.annPriority} ${
                      prioKey === "urgent"
                        ? styles.priorityUrgent
                        : prioKey === "high"
                        ? styles.priorityHigh
                        : ""
                    }`}
                  >
                    {getPriorityText(item.priority)}
                  </span>
                  {item.formattedDate && (
                    <>
                      <span aria-hidden="true">·</span>
                      <time>{item.formattedDate}</time>
                    </>
                  )}
                  {item.category && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                    </>
                  )}
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                {safeFileUrl && (
                  <a
                    href={safeFileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-link ${styles.annLink}`}
                  >
                    {downloadLabel} ↗
                  </a>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className={styles.emptyState} role="status">
          <p>{emptyFilterMessage}</p>
        </div>
      )}
    </>
  );
}
