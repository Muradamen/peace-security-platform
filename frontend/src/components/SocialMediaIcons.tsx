"use client";

import { useEffect, useRef, useState } from "react";
import type { LanguageCode, SocialLink } from "../types/cms";
import { OFFICIAL_FACEBOOK_URL, sanitizeUrl } from "../lib/api";
import styles from "./SocialMediaIcons.module.css";

type PlatformKey =
  | "facebook"
  | "telegram"
  | "youtube"
  | "tiktok"
  | "instagram"
  | "twitter"
  | "linkedin";

interface SocialItem {
  key: PlatformKey;
  label: string;
  url: string | null;
  ariaLabel: string;
  tooltip: string;
  pendingMessage: string;
}

interface SocialMediaIconsProps {
  lang: LanguageCode;
  socialLinks?: SocialLink[];
  size?: "sm" | "md";
  variant?: "topbar" | "footer";
}

const COPY: Record<
  LanguageCode,
  {
    followUsAria: string;
    officialLabel: string;
    opensNewTab: string;
    comingSoonSuffix: string;
    pendingBody: (platform: string) => string;
  }
> = {
  en: {
    followUsAria: "Official social media channels",
    officialLabel: "Official",
    opensNewTab: "(opens in a new tab)",
    comingSoonSuffix: "coming soon",
    pendingBody: (platform) =>
      `The official ${platform} link is not yet published. It will be enabled here once verified.`,
  },
  om: {
    followUsAria: "Chaanaalota miidiyaa hawaasaa ofiisaa",
    officialLabel: "Ofiisaa",
    opensNewTab: "(tabii haaraa keessatti banama)",
    comingSoonSuffix: "dhiyootti",
    pendingBody: (platform) =>
      `Liinkiin ofiisaa ${platform} amma hin maxxanfamne. Yeroo mirkanaa'u asirratti banama.`,
  },
  am: {
    followUsAria: "ይፋዊ የማህበራዊ ሚዲያ ገጾች",
    officialLabel: "ይፋዊ",
    opensNewTab: "(በአዲስ ትር ይከፈታል)",
    comingSoonSuffix: "በቅርቡ",
    pendingBody: (platform) =>
      `ይፋዊው የ${platform} አድራሻ ገና አልተለቀቀም። ሲረጋገጥ እዚህ ይገኛል።`,
  },
};

function detectPlatform(raw: string): PlatformKey | null {
  const value = raw.toLowerCase();
  if (value.includes("facebook") || value === "fb") return "facebook";
  if (value.includes("telegram") || value === "tg") return "telegram";
  if (value.includes("youtube") || value === "yt") return "youtube";
  if (value.includes("tiktok")) return "tiktok";
  if (value.includes("instagram") || value === "ig") return "instagram";
  if (value.includes("twitter") || value === "x" || value.includes("x.com"))
    return "twitter";
  if (value.includes("linkedin")) return "linkedin";
  return null;
}

const PLATFORM_NAMES: Record<PlatformKey, string> = {
  facebook: "Facebook",
  telegram: "Telegram",
  youtube: "YouTube",
  tiktok: "TikTok",
  instagram: "Instagram",
  twitter: "X",
  linkedin: "LinkedIn",
};

const ENV_URLS: Partial<Record<PlatformKey, string>> = {
  telegram: process.env.NEXT_PUBLIC_TELEGRAM_URL?.trim() || "",
  youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL?.trim() || "",
  tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL?.trim() || "",
};

function getSafeExternalUrl(raw?: string | null): string | null {
  if (!raw || !raw.trim()) return null;
  const cleaned = sanitizeUrl(raw.trim(), "");
  return cleaned || null;
}

function PlatformIcon({ platform }: { platform: PlatformKey }) {
  switch (platform) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.iconSvg}>
          <path
            fill="currentColor"
            d="M14 8.5V6.7c0-.8.5-1.2 1.2-1.2H17V2h-2.5C11.4 2 10 4 10 6.5v2H7.5V12H10v10h4V12h2.7l.4-3.5H14z"
          />
        </svg>
      );
    case "telegram":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.iconSvg}>
          <path
            fill="currentColor"
            d="M21.4 4.3a1 1 0 0 0-1.1-.1L2.8 11.4a.9.9 0 0 0 .1 1.7l4.6 1.5 1.8 5.4c.2.5.8.7 1.2.4l2.7-2.2 4.6 3.4c.5.4 1.3.1 1.4-.5L22 5.4a1 1 0 0 0-.6-1.1zM9.2 14l8.8-5.6-7.1 6.9-.3 3.2-1.4-4.5z"
          />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.iconSvg}>
          <path
            fill="currentColor"
            d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.8 4.7 12 4.7 12 4.7s-6.8 0-8.5.5a2.8 2.8 0 0 0-2 2C1 9 1 12 1 12s0 3 .5 4.8a2.8 2.8 0 0 0 2 2c1.7.5 8.5.5 8.5.5s6.8 0 8.5-.5a2.8 2.8 0 0 0 2-2c.5-1.8.5-4.8.5-4.8s0-3-.5-4.8zM9.8 15.2V8.8l5.6 3.2-5.6 3.2z"
          />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.iconSvg}>
          <path
            fill="currentColor"
            d="M16.9 5.5A4.6 4.6 0 0 1 15.8 2h-3.1v13.2a2.6 2.6 0 1 1-1.8-2.5V9.5a5.7 5.7 0 1 0 5 5.7V8.6a7.6 7.6 0 0 0 4.4 1.4V6.9a4.6 4.6 0 0 1-3.4-1.4z"
          />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.iconSvg}>
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="12"
            cy="12"
            r="3.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.iconSvg}>
          <path
            fill="currentColor"
            d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.3L5.4 21H2.3l7.3-8.4L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.3 4.7H5.5l11.2 14.5z"
          />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.iconSvg}>
          <path
            fill="currentColor"
            d="M6.8 8.7H3.5V20h3.3V8.7zM5.1 3.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.5 20v-6.2c0-3.3-1.8-4.9-4.1-4.9-1.9 0-2.7 1-3.2 1.8V8.7H9.9V20h3.3v-5.6c0-1.5.3-2.9 2.1-2.9 1.8 0 1.9 1.7 1.9 3V20h3.3z"
          />
        </svg>
      );
  }
}

export default function SocialMediaIcons({
  lang,
  socialLinks = [],
  size = "sm",
  variant = "topbar",
}: SocialMediaIconsProps) {
  const copy = COPY[lang] || COPY.en;
  const [activePending, setActivePending] = useState<PlatformKey | null>(null);
  const groupRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!activePending) return;

    const handleOutside = (event: MouseEvent) => {
      if (
        groupRef.current &&
        event.target instanceof Node &&
        !groupRef.current.contains(event.target)
      ) {
        setActivePending(null);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePending(null);
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [activePending]);

  const cmsByPlatform = new Map<PlatformKey, SocialLink>();
  for (const link of socialLinks) {
    if (!link.is_verified || !link.url?.trim()) continue;
    const key = detectPlatform(link.platform);
    if (key && !cmsByPlatform.has(key)) {
      cmsByPlatform.set(key, link);
    }
  }

  const coreOrder: PlatformKey[] = ["facebook", "telegram", "youtube", "tiktok"];
  const extraKeys: PlatformKey[] = [];
  for (const key of cmsByPlatform.keys()) {
    if (!coreOrder.includes(key)) {
      extraKeys.push(key);
    }
  }

  const orderedKeys: PlatformKey[] = [...coreOrder, ...extraKeys];

  const items: SocialItem[] = orderedKeys.map((key) => {
    const name = PLATFORM_NAMES[key];
    const cmsEntry = cmsByPlatform.get(key);
    const resolvedUrl =
      getSafeExternalUrl(cmsEntry?.url) ||
      (key === "facebook" ? OFFICIAL_FACEBOOK_URL : null) ||
      getSafeExternalUrl(ENV_URLS[key]);

    const label = cmsEntry?.label?.trim() || `${copy.officialLabel} ${name}`;
    return {
      key,
      label,
      url: resolvedUrl,
      ariaLabel: resolvedUrl
        ? `${label} ${copy.opensNewTab}`
        : `${name} — ${copy.comingSoonSuffix}`,
      tooltip: resolvedUrl ? name : `${name} · ${copy.comingSoonSuffix}`,
      pendingMessage: copy.pendingBody(name),
    };
  });

  const platformClass: Record<PlatformKey, string> = {
    facebook: styles.facebook,
    telegram: styles.telegram,
    youtube: styles.youtube,
    tiktok: styles.tiktok,
    instagram: styles.instagram,
    twitter: styles.twitter,
    linkedin: styles.linkedin,
  };

  return (
    <div
      ref={groupRef}
      className={`${styles.socialGroup} ${
        size === "md" ? styles.sizeMd : styles.sizeSm
      } ${variant === "footer" ? styles.variantFooter : styles.variantTopbar}`}
      role="group"
      aria-label={copy.followUsAria}
    >
      {items.map((item) => {
        const isPendingOpen = activePending === item.key;

        return (
          <div key={item.key} className={styles.socialItem}>
            {item.url ? (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.ariaLabel}
                title={item.tooltip}
                className={`${styles.socialBtn} ${platformClass[item.key]}`}
              >
                <span className={styles.btnShine} aria-hidden="true" />
                <PlatformIcon platform={item.key} />
              </a>
            ) : (
              <button
                type="button"
                aria-label={item.ariaLabel}
                aria-expanded={isPendingOpen}
                title={item.tooltip}
                className={`${styles.socialBtn} ${styles.pendingBtn} ${platformClass[item.key]}`}
                onClick={() =>
                  setActivePending((prev) =>
                    prev === item.key ? null : item.key
                  )
                }
              >
                <span className={styles.btnShine} aria-hidden="true" />
                <PlatformIcon platform={item.key} />
                <span className={styles.pendingDot} aria-hidden="true" />
              </button>
            )}

            <span className={styles.hoverTooltip} aria-hidden="true">
              {item.tooltip}
            </span>

            {!item.url && isPendingOpen && (
              <div role="status" className={styles.pendingPopover}>
                <strong>{PLATFORM_NAMES[item.key]}</strong>
                <span>{item.pendingMessage}</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
