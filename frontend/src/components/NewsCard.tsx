import Link from "next/link";
import { resolveMediaUrl, sanitizeUrl } from "../lib/api";
import styles from "./NewsCard.module.css";

interface NewsCardProps {
  title: string;
  date: string;
  category: string;
  excerpt: string;
  href: string;
  imageUrl?: string | null;
  imageAlt?: string;
  readMoreLabel?: string;
  isExternal?: boolean;
}

export default function NewsCard({
  title,
  date,
  category,
  excerpt,
  href,
  imageUrl = null,
  imageAlt = title,
  readMoreLabel = "Read More →",
  isExternal = false,
}: NewsCardProps) {
  const resolvedImg = resolveMediaUrl(imageUrl);
  const safeHref = sanitizeUrl(href, "#");

  return (
    <article className={styles.newsCard}>
      {resolvedImg &&
        (isExternal ? (
          <a
            href={safeHref}
            className={styles.newsThumbLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={resolvedImg}
              alt={imageAlt}
              className={styles.newsThumb}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
          </a>
        ) : (
          <Link href={safeHref} className={styles.newsThumbLink}>
            <img
              src={resolvedImg}
              alt={imageAlt}
              className={styles.newsThumb}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
          </Link>
        ))}

      <div className={styles.newsCardBody}>
        <div className={styles.newsMeta}>
          <span className={styles.newsCategory}>{category}</span>
          <span className={styles.newsMetaSep} aria-hidden="true">
            ·
          </span>
          <time>{date}</time>
        </div>
        <h3>
          {isExternal ? (
            <a href={safeHref} target="_blank" rel="noopener noreferrer">
              {title}
            </a>
          ) : (
            <Link href={safeHref}>{title}</Link>
          )}
        </h3>
        <p>{excerpt}</p>
        {isExternal ? (
          <a
            className="text-link"
            href={safeHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Official Post ↗
          </a>
        ) : (
          <Link className="text-link" href={safeHref}>
            {readMoreLabel}
          </Link>
        )}
      </div>
    </article>
  );
}
