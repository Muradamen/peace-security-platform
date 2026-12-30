"use client";

import { useId, useState, type ChangeEvent } from "react";
import { usePathname } from "next/navigation";
import {
  defaultLang,
  isLanguageCode,
  languages,
  useTranslations,
  type LanguageCode,
} from "../i18n/translations";
import styles from "./LanguageSwitcher.module.css";

interface LanguageSwitcherProps {
  lang?: string;
}

const KNOWN_LOCALIZED_ROUTES = new Set([
  "",
  "about",
  "about/history",
  "about/leadership",
  "account",
  "announcements",
  "community-engagement",
  "contact",
  "departments",
  "events",
  "gallery",
  "institutions",
  "leadership",
  "login",
  "message-from-head",
  "mission-vision",
  "news",
  "peace-building",
  "public-security",
  "publications",
  "search",
  "signup",
  "structure",
]);

export default function LanguageSwitcher({ lang: propLang }: LanguageSwitcherProps) {
  const pathname = usePathname() || "/";
  const selectId = useId();
  const [busy, setBusy] = useState(false);

  const pathSegments = pathname.split("/").filter(Boolean);
  const firstSegment = pathSegments[0] ?? "";

  const currentLanguage: LanguageCode =
    propLang && isLanguageCode(propLang)
      ? propLang
      : isLanguageCode(firstSegment)
        ? firstSegment
        : defaultLang;

  const remainingSegments = [...pathSegments];
  while (remainingSegments.length > 0 && isLanguageCode(remainingSegments[0])) {
    remainingSegments.shift();
  }

  const subPath = remainingSegments.join("/");
  const isKnownStaticRoute = KNOWN_LOCALIZED_ROUTES.has(subPath);
  const isDynamicContentRoute =
    subPath.startsWith("news/") || subPath.startsWith("publications/");
  const canResolveEquivalentRoute = isKnownStaticRoute || isDynamicContentRoute;
  const needsRouteCheck = !isKnownStaticRoute && isDynamicContentRoute;

  const t = useTranslations(currentLanguage);
  const selectLabel = t("header.selectLanguage");

  const languageOptions = (
    Object.entries(languages) as [LanguageCode, string][]
  ).map(([code, label]) => {
    const fallbackUrl = `/${code}`;
    const targetPath = canResolveEquivalentRoute
      ? subPath
        ? `/${code}/${subPath}`
        : fallbackUrl
      : fallbackUrl;

    return {
      code,
      label,
      targetPath,
      fallbackUrl,
    };
  });

  const handleChange = async (event: ChangeEvent<HTMLSelectElement>) => {
    const selectedOption = event.target.options[event.target.selectedIndex];
    if (!selectedOption) return;

    const selectedLang = selectedOption.dataset.langCode || "";
    if (!selectedLang || selectedLang === currentLanguage) return;

    const targetPath = selectedOption.value || `/${selectedLang}`;
    const fallbackUrl = selectedOption.dataset.fallbackUrl || `/${selectedLang}`;
    const search = window.location.search || "";
    const hash = window.location.hash || "";
    const targetWithParams = `${targetPath}${search}${hash}`;

    if (!needsRouteCheck || targetPath === fallbackUrl) {
      window.location.assign(targetWithParams);
      return;
    }

    setBusy(true);
    try {
      const response = await fetch(targetPath, {
        method: "HEAD",
        credentials: "same-origin",
      });
      window.location.assign(response.ok ? targetWithParams : fallbackUrl);
    } catch {
      window.location.assign(fallbackUrl);
    } finally {
      setBusy(false);
    }
  };

  const currentValue =
    languageOptions.find((o) => o.code === currentLanguage)?.targetPath ??
    `/${currentLanguage}`;

  return (
    <div className={styles.languageSwitcher} aria-busy={busy || undefined}>
      <label htmlFor={selectId} className={styles.srOnly}>
        {selectLabel}
      </label>

      <span className={styles.languageIndicator} aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      </span>

      <select
        id={selectId}
        className={styles.languageSelect}
        aria-label={selectLabel}
        value={currentValue}
        disabled={busy}
        onChange={handleChange}
      >
        {languageOptions.map((option) => (
          <option
            key={option.code}
            value={option.targetPath}
            lang={option.code}
            data-lang-code={option.code}
            data-fallback-url={option.fallbackUrl}
          >
            {option.label}
          </option>
        ))}
      </select>

      <span className={styles.dropdownIndicator} aria-hidden="true" />
    </div>
  );
}
