"use client";

import { useEffect, useRef, useState } from "react";
import { sanitizeUrl } from "../lib/api";
import type { LanguageCode } from "../types/cms";
import styles from "./FacebookPageEmbed.module.css";

interface FacebookPageEmbedProps {
  lang: LanguageCode;
  pageUrl: string;
  bureauName: string;
  logoUrl: string;
  policePageUrl: string;
  surface?: "white" | "light";
}

const COPY_BY_LANG: Record<
  LanguageCode,
  {
    eyebrow: string;
    heading: string;
    lead: string;
    highlights: string[];
    visitBureauCta: string;
    policeLinkLabel: string;
    embedHeader: string;
    fallbackNote: string;
    openExternalCta: string;
    iframeTitle: string;
  }
> = {
  en: {
    eyebrow: "OFFICIAL SOCIAL CHANNEL",
    heading: "Follow Official Facebook Updates",
    lead: "Stay informed with real-time posts, community dialogue coverage, public safety notices, and official press releases directly from the Harari Region Peace and Security Bureau.",
    highlights: [
      "Daily official announcements and public advisories",
      "Coverage of peace forums, trainings, and community events",
      "Coordinated updates from regional security partners",
    ],
    visitBureauCta: "Visit Official Facebook Page",
    policeLinkLabel: "Harari Police Commission Page",
    embedHeader: "Live Official Timeline",
    fallbackNote:
      "If the Facebook timeline does not load in your browser or network, open the official page directly.",
    openExternalCta: "Open on Facebook",
    iframeTitle: "Harari Region Peace and Security Bureau Official Facebook Timeline",
  },
  om: {
    eyebrow: "CHAAANALII HAWAASAA OFIISAA",
    heading: "Odeeffannoo Facebook Ofiisaa Hordofaa",
    lead: "Maxxansaalee yeroo yeroo, gabaasaalee marii hawaasaa, akeekkachiisaalee nageenyaa fi ibsaalee ofiisaa Biiroo Nagaa fi Tasgabbii Naannoo Hararii irraa kallattiin hordofaa.",
    highlights: [
      "Beeksisaalee fi gorsaalee nageenyaa guyyaa guyyaa",
      "Gabaasaalee waltajjiiwwan nagaa, leenjii fi taateewwanii",
      "Odeeffannoo qindaa'aa qaamolee nageenyaa naannichaa irraa",
    ],
    visitBureauCta: "Fuula Facebook Ofiisaa Daawwadhaa",
    policeLinkLabel: "Fuula Komishinii Poolisii Hararii",
    embedHeader: "Maxxansaalee Kallattii",
    fallbackNote:
      "Fuulli Facebook browser ykn neetworkii keessan irratti hin banamne yoo ta'e, kallattiin fuula ofiisaa banaa.",
    openExternalCta: "Facebook Irratti Bani",
    iframeTitle: "Maxxansaalee Facebook Ofiisaa Biiroo Nagaa fi Tasgabbii Naannoo Hararii",
  },
  am: {
    eyebrow: "ይፋዊ ማኅበራዊ ሚዲያ",
    heading: "የቢሮውን ይፋዊ የፌስቡክ ገጽ ይከተሉ",
    lead: "ወቅታዊ መረጃዎችን፣ የማኅበረሰብ ውይይት ዘገባዎችን፣ የደኅንነት ማሳሰቢያዎችንና ይፋዊ መግለጫዎችን በቀጥታ ከሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ ያግኙ።",
    highlights: [
      "ዕለታዊ ይፋዊ ማስታወቂያዎችና የሕዝብ ማሳሰቢያዎች",
      "የሰላም መድረኮች፣ ሥልጠናዎችና የማኅበረሰብ ዝግጅቶች ዘገባ",
      "ከክልሉ የጸጥታ አጋር ተቋማት ጋር የተቀናጁ መረጃዎች",
    ],
    visitBureauCta: "ይፋዊ የፌስቡክ ገጹን ይጎብኙ",
    policeLinkLabel: "የሐረሪ ፖሊስ ኮሚሽን ገጽ",
    embedHeader: "የቀጥታ ይፋዊ መረጃዎች",
    fallbackNote:
      "የፌስቡክ ገጹ በአሳሽዎ ወይም በኔትወርክ ምክንያት ካልተከፈተ፣ ይፋዊውን ገጽ በቀጥታ ይክፈቱ።",
    openExternalCta: "በፌስቡክ ይክፈቱ",
    iframeTitle: "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ ይፋዊ የፌስቡክ ገጽ",
  },
};

function normalizeFacebookPluginHref(rawUrl: string): string {
  const safe = sanitizeUrl(rawUrl, "https://www.facebook.com/profile.php?id=100086086821577");
  try {
    const parsed = new URL(safe);
    if (parsed.hostname === "web.facebook.com" || parsed.hostname === "m.facebook.com") {
      parsed.hostname = "www.facebook.com";
    }
    return parsed.toString();
  } catch {
    return "https://www.facebook.com/profile.php?id=100086086821577";
  }
}

export default function FacebookPageEmbed({
  lang,
  pageUrl,
  bureauName,
  logoUrl,
  policePageUrl,
  surface = "white",
}: FacebookPageEmbedProps) {
  const copy = COPY_BY_LANG[lang] || COPY_BY_LANG.en;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [pluginWidth, setPluginWidth] = useState(460);

  const safeExternalUrl = sanitizeUrl(pageUrl, "https://web.facebook.com/profile.php?id=100086086821577");
  const safePoliceUrl = sanitizeUrl(policePageUrl, "https://web.facebook.com/hararipolice");
  const pluginHref = normalizeFacebookPluginHref(pageUrl);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const measured = Math.floor(el.getBoundingClientRect().width);
      if (measured > 0) {
        const clamped = Math.max(280, Math.min(500, measured));
        setPluginWidth(clamped);
      }
    };

    updateWidth();
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateWidth);
      observer.observe(el);
      return () => observer.disconnect();
    }
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const pluginHeight = 480;
  const params = new URLSearchParams({
    href: pluginHref,
    tabs: "timeline",
    width: String(pluginWidth),
    height: String(pluginHeight),
    small_header: "true",
    adapt_container_width: "true",
    hide_cover: "false",
    show_facepile: "false",
  });
  const iframeSrc = `https://www.facebook.com/plugins/page.php?${params.toString()}`;

  return (
    <section
      id="official-facebook"
      className={`section ${surface === "light" ? "bg-light" : ""}`}
      aria-labelledby="section-facebook-heading"
    >
      <div className={`container ${styles.layout}`}>
        <div className={styles.infoColumn}>
          <span className="section-label">{copy.eyebrow}</span>
          <h2 id="section-facebook-heading">{copy.heading}</h2>
          <p className={styles.lead}>{copy.lead}</p>

          <div className={styles.pageIdentity}>
            <img
              src={logoUrl}
              alt={bureauName}
              width={52}
              height={52}
              loading="lazy"
              decoding="async"
              className={styles.emblem}
            />
            <div className={styles.identityText}>
              <strong>{bureauName}</strong>
              <span>Facebook</span>
            </div>
          </div>

          <ul className={styles.highlightsList}>
            {copy.highlights.map((item) => (
              <li key={item}>
                <span className={styles.checkIcon} aria-hidden="true">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <a
              href={safeExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button"
            >
              {copy.visitBureauCta} ↗
            </a>
            <a
              href={safePoliceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryLink}
            >
              {copy.policeLinkLabel} ↗
            </a>
          </div>
        </div>

        <div className={`card ${styles.embedCard}`}>
          <div className={styles.embedHeader}>
            <span className={styles.headerBadge}>
              <svg
                width={15}
                height={15}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
              {copy.embedHeader}
            </span>
            <a
              href={safeExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.headerExternal}
            >
              {copy.openExternalCta} ↗
            </a>
          </div>

          <div ref={containerRef} className={styles.frameWrap}>
            <iframe
              src={iframeSrc}
              title={copy.iframeTitle}
              width={pluginWidth}
              height={pluginHeight}
              className={styles.iframe}
              loading="lazy"
              scrolling="no"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <p className={styles.fallbackCaption}>{copy.fallbackNote}</p>
        </div>
      </div>
    </section>
  );
}
