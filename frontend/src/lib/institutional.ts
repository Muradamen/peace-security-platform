import { resolveMediaUrl } from "./api";
import type { InstitutionalIdentityPayload, LanguageCode } from "../types/cms";

export const DEFAULT_LOGO_PATH = "/images/bureau-emblem.jpeg";

export const DEFAULT_INSTITUTIONAL_IDENTITY = {
  names: {
    en: "Harari Region Peace and Security Bureau",
    om: "Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
    am: "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ",
    short_en: "Harari Peace & Security Bureau",
    short_om: "Biiroo Nageenyaa fi Tasgabbii",
    short_am: "የሐረሪ ክልል ሰላምና ጸጥታ ቢሮ",
    extended_om: "Biiroo Bulchiinsa Nageenyaa fi Tasgabbii Naannoo Hararii",
    use_extended_name_om: false,
  },
  mottos: {
    en: "Peace for all!!\nAll for peace!!",
    om: "Nagaa hundaaf!!\nHundi nagaaf!!",
    am: "ሰላም ለሁሉም!!\nሁሉም ለሰላም!!",
  },
  taglines: {
    en: "Harari People's Regional State · Official Portal",
    om: "Mootummaa Naannoo Hararii · Marsariitii Seera Qabeessa",
    am: "የሐረሪ ሕዝቦች ክልላዊ መንግሥት · ይፋዊ ፖርታል",
  },
  copyrights: {
    en: "Harari Region Peace and Security Bureau. All rights reserved.",
    om: "Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii. Mirgi hundaa eegamaadha.",
    am: "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ። መብቱ በህግ የተጠበቀ ነው።",
  },
} as const;

export interface ResolvedInstitutionalIdentity {
  language: LanguageCode;
  bureauName: string;
  shortName: string;
  tagline: string;
  motto: string;
  mottoLines: string[];
  mottoInline: string;
  logoUrl: string;
  showMottoInHero: boolean;
  showTrilingualMottoInFooter: boolean;
  footerCopyright: string;
  trilingualMottos: Array<{
    lang: LanguageCode;
    label: string;
    lines: string[];
    inline: string;
  }>;
}

export function splitMottoLines(motto: string): string[] {
  return motto
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function formatMottoInline(motto: string): string {
  return splitMottoLines(motto).join(" ");
}

export function resolveInstitutionalIdentity(
  lang: LanguageCode,
  cmsSite?: InstitutionalIdentityPayload | null
): ResolvedInstitutionalIdentity {
  const safeLang: LanguageCode = lang === "om" || lang === "am" ? lang : "en";

  const defaultFullName =
    safeLang === "om" && DEFAULT_INSTITUTIONAL_IDENTITY.names.use_extended_name_om
      ? DEFAULT_INSTITUTIONAL_IDENTITY.names.extended_om
      : DEFAULT_INSTITUTIONAL_IDENTITY.names[safeLang];

  const defaultShortName = DEFAULT_INSTITUTIONAL_IDENTITY.names[`short_${safeLang}`];
  const defaultMotto = DEFAULT_INSTITUTIONAL_IDENTITY.mottos[safeLang];
  const defaultTagline = DEFAULT_INSTITUTIONAL_IDENTITY.taglines[safeLang];
  const defaultCopyright = DEFAULT_INSTITUTIONAL_IDENTITY.copyrights[safeLang];

  const bureauName = cmsSite?.bureau_name?.trim() || defaultFullName;
  const shortName = cmsSite?.short_name?.trim() || defaultShortName;
  const tagline = cmsSite?.tagline?.trim() || defaultTagline;
  const motto = cmsSite?.motto?.trim() || defaultMotto;
  const footerCopyright = cmsSite?.footer_copyright?.trim() || defaultCopyright;
  const logoUrl = resolveMediaUrl(cmsSite?.logo_url) || DEFAULT_LOGO_PATH;

  const mottosByLang = {
    am: cmsSite?.mottos?.am?.trim() || DEFAULT_INSTITUTIONAL_IDENTITY.mottos.am,
    om: cmsSite?.mottos?.om?.trim() || DEFAULT_INSTITUTIONAL_IDENTITY.mottos.om,
    en: cmsSite?.mottos?.en?.trim() || DEFAULT_INSTITUTIONAL_IDENTITY.mottos.en,
  };

  return {
    language: safeLang,
    bureauName,
    shortName,
    tagline,
    motto,
    mottoLines: splitMottoLines(motto),
    mottoInline: formatMottoInline(motto),
    logoUrl,
    showMottoInHero: cmsSite?.show_motto_in_hero ?? true,
    showTrilingualMottoInFooter: cmsSite?.show_trilingual_motto_in_footer ?? true,
    footerCopyright,
    trilingualMottos: [
      {
        lang: "am",
        label: "አማርኛ",
        lines: splitMottoLines(mottosByLang.am),
        inline: formatMottoInline(mottosByLang.am),
      },
      {
        lang: "om",
        label: "Afaan Oromoo",
        lines: splitMottoLines(mottosByLang.om),
        inline: formatMottoInline(mottosByLang.om),
      },
      {
        lang: "en",
        label: "English",
        lines: splitMottoLines(mottosByLang.en),
        inline: formatMottoInline(mottosByLang.en),
      },
    ],
  };
}
