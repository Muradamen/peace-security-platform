import { useTranslations, type LanguageCode } from "../i18n/translations";

export interface NavSubItem {
  id: string;
  label: string;
  href: string;
  /** Paths or path prefixes that mark this submenu link active */
  matchPaths?: string[];
  /** Query category filter match when present (e.g. "report", "policy", "guideline") */
  queryCategory?: string;
}

export interface PrimaryNavItem {
  id: string;
  label: string;
  href: string;
  alignRight?: boolean;
  children: NavSubItem[];
}

export function getPrimaryNavigation(lang: LanguageCode): PrimaryNavItem[] {
  const t = useTranslations(lang);
  const base = `/${lang}`;

  return [
    {
      id: "home",
      label: t("nav.home"),
      href: base,
      children: [],
    },
    {
      id: "about",
      label: t("nav.about"),
      href: `${base}/about`,
      children: [
        {
          id: "about-bureau",
          label: t("nav.aboutBureau"),
          href: `${base}/about`,
        },
        {
          id: "mission-vision",
          label: t("nav.mission"),
          href: `${base}/mission-vision`,
        },
        {
          id: "leadership",
          label: t("nav.leadership"),
          href: `${base}/leadership`,
          matchPaths: [
            `${base}/leadership`,
            `${base}/about/leadership`,
            `${base}/message-from-head`,
            "/leadership",
            "/message-from-head",
          ],
        },
        {
          id: "history",
          label: t("nav.historyShort"),
          href: `${base}/about/history`,
        },
        {
          id: "departments-structure",
          label: t("nav.departmentsStructure"),
          href: `${base}/departments`,
          matchPaths: [`${base}/departments`, `${base}/structure`],
        },
        {
          id: "responsible-institutions",
          label: t("nav.responsibleInstitutions"),
          href: `${base}/institutions`,
        },
      ],
    },
    {
      id: "services",
      label: t("nav.services"),
      href: `${base}/peace-building`,
      children: [
        {
          id: "peacebuilding",
          label: t("nav.peacebuilding"),
          href: `${base}/peace-building`,
        },
        {
          id: "conflict-prevention",
          label: t("nav.conflictPrevention"),
          href: `${base}/peace-building#conflict-prevention`,
        },
        {
          id: "public-security",
          label: t("nav.security"),
          href: `${base}/public-security`,
        },
        {
          id: "community-engagement",
          label: t("nav.community"),
          href: `${base}/community-engagement`,
        },
        {
          id: "public-awareness",
          label: t("nav.publicAwareness"),
          href: `${base}/community-engagement#public-awareness`,
        },
      ],
    },
    {
      id: "news-events",
      label: t("nav.newsEvents"),
      href: `${base}/news`,
      children: [
        {
          id: "latest-news",
          label: t("nav.latestNews"),
          href: `${base}/news`,
          matchPaths: [`${base}/news`],
        },
        {
          id: "announcements",
          label: t("nav.announcements"),
          href: `${base}/announcements`,
        },
        {
          id: "upcoming-events",
          label: t("nav.upcomingEvents"),
          href: `${base}/events`,
        },
      ],
    },
    {
      id: "resources",
      label: t("nav.resources"),
      href: `${base}/publications`,
      alignRight: true,
      children: [
        {
          id: "publications",
          label: t("nav.publications"),
          href: `${base}/publications`,
        },
        {
          id: "reports",
          label: t("nav.reports"),
          href: `${base}/publications?category=report#archive`,
          queryCategory: "report",
        },
        {
          id: "laws-policies",
          label: t("nav.lawsPolicies"),
          href: `${base}/publications?category=policy#archive`,
          queryCategory: "policy",
        },
        {
          id: "guidelines-documents",
          label: t("nav.guidelinesDocuments"),
          href: `${base}/publications?category=guideline#archive`,
          queryCategory: "guideline",
        },
        {
          id: "media-gallery",
          label: t("nav.mediaGallery"),
          href: `${base}/gallery`,
        },
      ],
    },
    {
      id: "contact",
      label: t("nav.contact"),
      href: `${base}/contact`,
      alignRight: true,
      children: [
        {
          id: "contact-info",
          label: t("nav.contactInfo"),
          href: `${base}/contact#contact-info`,
        },
        {
          id: "contact-form",
          label: t("nav.contactForm"),
          href: `${base}/contact#contact-form`,
        },
        {
          id: "office-location-channels",
          label: t("nav.officeLocationChannels"),
          href: `${base}/contact#communication-channels`,
        },
        {
          id: "faq-guidance",
          label:
            lang === "om"
              ? "Gaaffilee & Qajeelfama"
              : lang === "am"
              ? "ተደጋጋሚ ጥያቄዎችና መመሪያ"
              : "FAQ & Woreda Guidance",
          href: `${base}/faq`,
        },
      ],
    },
  ];
}

export function normalizePathname(pathname: string): string {
  return pathname.replace(/\/+$/, "") || "/";
}

export function stripHashAndQuery(href: string): string {
  return href.split("#")[0].split("?")[0].replace(/\/+$/, "") || "/";
}

export function isSubItemActive(
  item: NavSubItem,
  currentPathname: string,
  base: string
): boolean {
  const normCurrent = normalizePathname(currentPathname);
  const baseHref = stripHashAndQuery(item.href);

  // Query-category subitems (Reports, Laws & Policies, Guidelines) match client-side via queryCategory
  if (item.queryCategory) {
    return false;
  }

  // Hash-only anchors on same base path do not highlight concurrently with the base link in SSR
  if (item.href.includes("#")) {
    return false;
  }

  if (item.matchPaths && item.matchPaths.length > 0) {
    return item.matchPaths.some((mp) => {
      const cleanMp = mp.replace(/\/+$/, "") || "/";
      if (cleanMp === base || cleanMp === "/") {
        return normCurrent === cleanMp;
      }
      return normCurrent === cleanMp || normCurrent.startsWith(`${cleanMp}/`);
    });
  }

  if (baseHref === base) {
    return normCurrent === base;
  }

  return normCurrent === baseHref || normCurrent.startsWith(`${baseHref}/`);
}

export function isPrimaryItemActive(
  group: PrimaryNavItem,
  currentPathname: string,
  base: string
): boolean {
  const normCurrent = normalizePathname(currentPathname);
  if (group.id === "home") {
    return normCurrent === base || normCurrent === "/";
  }

  return group.children.some((child) => {
    const childBase = stripHashAndQuery(child.href);
    if (child.matchPaths?.length) {
      return child.matchPaths.some((mp) => {
        const cleanMp = mp.replace(/\/+$/, "") || "/";
        if (cleanMp === base || cleanMp === "/") return normCurrent === cleanMp;
        return normCurrent === cleanMp || normCurrent.startsWith(`${cleanMp}/`);
      });
    }
    return normCurrent === childBase || normCurrent.startsWith(`${childBase}/`);
  });
}

export function getAccountNavigation(lang: LanguageCode) {
  const t = useTranslations(lang);
  const base = `/${lang}`;
  return {
    id: "account",
    label: t("nav.account"),
    loginLabel: t("nav.login"),
    loginHref: `${base}/login`,
    signupLabel: t("nav.signup"),
    signupHref: `${base}/signup`,
    accountLabel: t("nav.myAccount"),
    accountHref: `${base}/account`,
    signOutLabel: t("nav.signOut"),
    signedInAsLabel: t("nav.signedInAs"),
  };
}

export function getSearchableSections(lang: LanguageCode): Array<{ title: string; href: string }> {
  const t = useTranslations(lang);
  const base = `/${lang}`;
  const items = getPrimaryNavigation(lang);
  const seen = new Set<string>();
  const results: Array<{ title: string; href: string }> = [];

  for (const group of items) {
    if (group.children.length === 0) {
      if (!seen.has(group.href)) {
        seen.add(group.href);
        results.push({ title: group.label, href: group.href });
      }
      continue;
    }
    for (const child of group.children) {
      if (seen.has(child.href)) continue;
      seen.add(child.href);
      results.push({ title: child.label, href: child.href });
    }
  }

  for (const extra of [
    { title: `${t("nav.account")} — ${t("nav.login")}`, href: `${base}/login` },
    { title: `${t("nav.account")} — ${t("nav.signup")}`, href: `${base}/signup` },
    { title: t("nav.myAccount"), href: `${base}/account` },
  ]) {
    if (!seen.has(extra.href)) {
      seen.add(extra.href);
      results.push(extra);
    }
  }

  return results;
}
