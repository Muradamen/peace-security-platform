import Link from "next/link";
import {
  defaultLang,
  isLanguageCode,
  useTranslations,
  type LanguageCode,
} from "../i18n/translations";
import styles from "./PageBanner.module.css";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  lang?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export default function PageBanner({
  title,
  subtitle,
  eyebrow,
  lang = "en",
  breadcrumbs = [],
}: PageBannerProps) {
  const safeLang: LanguageCode = isLanguageCode(lang) ? lang : defaultLang;
  const t = useTranslations(safeLang);
  const base = `/${safeLang}`;
  const resolvedEyebrow = eyebrow || t("site.title").toUpperCase();
  const breadcrumbAriaLabel =
    safeLang === "om"
      ? "Daandii fuulaa"
      : safeLang === "am"
        ? "የገጽ መንገድ"
        : "Breadcrumb";

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: t("nav.home"), href: base },
    ...breadcrumbs,
    { label: title },
  ];

  return (
    <section className={styles.pageBanner} aria-labelledby="page-banner-title">
      <div className={styles.bannerDecoration} aria-hidden="true">
        <span className={`${styles.decorationCircle} ${styles.circleOne}`} />
        <span className={`${styles.decorationCircle} ${styles.circleTwo}`} />
        <span className={styles.decorationLine} />
      </div>

      <div className={`container ${styles.bannerContent}`}>
        <nav aria-label={breadcrumbAriaLabel} className={styles.breadcrumb}>
          <ol>
            {breadcrumbItems.map((item, index) => {
              const isLast = index === breadcrumbItems.length - 1;
              return (
                <li key={`${item.label}-${index}`}>
                  {item.href && !isLast ? (
                    <Link href={item.href}>{item.label}</Link>
                  ) : (
                    <span
                      className={styles.breadcrumbCurrent}
                      aria-current={isLast ? "page" : undefined}
                    >
                      {item.label}
                    </span>
                  )}
                  {!isLast && (
                    <svg
                      className={styles.breadcrumbSeparator}
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                    >
                      <path d="m6 3 5 5-5 5" />
                    </svg>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className={styles.bannerHeading}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            {resolvedEyebrow}
          </span>
          <h1 id="page-banner-title">{title}</h1>
          {subtitle && <p className={styles.bannerSubtitle}>{subtitle}</p>}
        </div>
      </div>
    </section>
  );
}
