import type { LanguageCode, PartnerOrganization } from "../types/cms";

interface PartnerSeed {
  id: number;
  slug: string;
  partner_type: PartnerOrganization["partner_type"];
  logo: string;
  website_url: string;
  display_order: number;
  translations: Record<LanguageCode, { name: string; description: string }>;
}

const VERIFIED_PARTNER_SEEDS: PartnerSeed[] = [
  {
    id: 2001,
    slug: "ministry-of-peace",
    partner_type: "government",
    logo: "/assets/aistudio/mopcirclelogo_d1863764.webp",
    website_url: "",
    display_order: 1,
    translations: {
      en: {
        name: "Ministry of Peace",
        description:
          "Federal institutional partner collaborating with the Bureau on peacebuilding, conflict prevention, and national social cohesion.",
      },
      om: {
        name: "Ministeera Nagaa",
        description:
          "Qooda fudhataa mootummaa federaalaa kan ijaarsa nagaa, ittisa waldhabdee fi tokkummaa hawaasaa irratti Biiroo waliin qindoominaan hojjetu.",
      },
      am: {
        name: "የሰላም ሚኒስቴር",
        description:
          "ከቢሮው ጋር በሰላም ግንባታ፣ በግጭት መከላከልና በማኅበራዊ ትስስር ዙሪያ በቅንጅት የሚሠራ የፌዴራል አጋር ተቋም።",
      },
    },
  },
  {
    id: 2002,
    slug: "harari-islamic-affairs-supreme-council",
    partner_type: "civic",
    logo: "/assets/aistudio/islamic_affairs_a5cffc2c.jpg",
    website_url: "",
    display_order: 2,
    translations: {
      en: {
        name: "Harari Region Islamic Affairs Supreme Council",
        description:
          "Faith-based institutional partner working with the Bureau to promote tolerance, forgiveness, community dialogue, and lasting peace across Harari Region.",
      },
      om: {
        name: "Mana Marii Olaanaa Dhimmoota Islaamummaa Naannoo Hararii",
        description:
          "Dhaabbata amantaa naannichaa kan wal-danda'uu, dhiifamaa, marii hawaasaa fi nagaa waaraa Naannoo Hararii keessatti cimsuuf Biiroo waliin qindoominaan hojjetu.",
      },
      am: {
        name: "የሐረሪ ክልል እስልምና ጉዳዮች ከፍተኛ ም/ቤት",
        description:
          "በሐረሪ ክልል መቻቻልን፣ ይቅርታን፣ የማኅበረሰብ ውይይትንና ዘላቂ ሰላምን ለማጠናከር ከቢሮው ጋር በቅንጅት የሚሠራ የሃይማኖት ተቋም አጋር።",
      },
    },
  },
  {
    id: 2003,
    slug: "inter-religious-council-harari",
    partner_type: "civic",
    logo: "/images/partner%20organization.jpg",
    website_url: "",
    display_order: 3,
    translations: {
      en: {
        name: "Inter-Religious Council of Harari Region — For Peace, Solidarity and Unity",
        description:
          "Collaborating closely with the Bureau on inter-faith dialogue, reconciliation, and community peace education across Harari Region.",
      },
      om: {
        name: "Mana Marii Amantaawwan Waloo Naannoo Hararii — Nagaa, Tokkummaa fi Wal-tumsuuf",
        description:
          "Dhiifama, araaraa fi waliin jireenya nagaa uummata naannichaa gidduutti cimsuuf Biiroo keenya waliin qindoominaan hojjeta.",
      },
      am: {
        name: "የሐረሪ ክልል የሃይማኖት ተቋማት ጉባኤ — ለሰላም፣ ለአብሮነትና ለአንድነት",
        description:
          "በክልሉ ማኅበረሰቦች መካከል ይቅርታን፣ እርቅንና ሰላማዊ አብሮ መኖርን ለማጠናከር ከቢሮው ጋር በቅንጅት ይሠራል።",
      },
    },
  },
  {
    id: 2004,
    slug: "harari-police-commission",
    partner_type: "government",
    logo: "/images/police%20commision.jpg",
    website_url: "https://web.facebook.com/hararipolice",
    display_order: 4,
    translations: {
      en: {
        name: "Harari Police Commission",
        description:
          "Statutory regional policing institution partnering with the Bureau on community policing, crime prevention, rule of law enforcement, and public safety coordination across Harari Region.",
      },
      om: {
        name: "Komishinii Poolisii Naannoo Hararii",
        description:
          "Dhaabbata poolisii naannichaa kan poolisii hawaasaa, ittisa yakkaa, ol'aantummaa seeraa fi qindoomina nageenya uummataa irratti Biiroo waliin hojjetu.",
      },
      am: {
        name: "የሐረሪ ክልል ፖሊስ ኮሚሽን",
        description:
          "ከቢሮው ጋር በማኅበረሰብ ፖሊስ አገልግሎት፣ በወንጀል መከላከል፣ በሕግ ማስከበርና በሕዝብ ደህንነት ቅንጅት ላይ በጋራ የሚሠራ የክልሉ ፖሊስ ተቋም።",
      },
    },
  },
];

export function getFallbackPartners(lang: LanguageCode): PartnerOrganization[] {
  return VERIFIED_PARTNER_SEEDS.map((seed) => {
    const tr = seed.translations[lang] || seed.translations.en;
    return {
      id: seed.id,
      slug: seed.slug,
      partner_type: seed.partner_type,
      logo: seed.logo,
      website_url: seed.website_url,
      is_verified: true,
      display_order: seed.display_order,
      translation: {
        language: lang,
        name: tr.name,
        description: tr.description,
      },
    };
  });
}

export function mergePartners(
  cmsPartners: PartnerOrganization[] | null | undefined,
  lang: LanguageCode
): PartnerOrganization[] {
  const cmsList = cmsPartners ?? [];
  const fallbackList = getFallbackPartners(lang);
  if (cmsList.length === 0) return fallbackList;

  const seenSlugs = new Set(cmsList.map((p) => p.slug));
  return [...cmsList, ...fallbackList.filter((item) => !seenSlugs.has(item.slug))].sort(
    (a, b) => a.display_order - b.display_order
  );
}

const PARTNER_TYPE_LABELS: Record<string, Record<LanguageCode, string>> = {
  government: {
    en: "Federal & Regional Government",
    om: "Mootummaa Federaalaa fi Naannoo",
    am: "የፌዴራልና ክልል መንግሥት",
  },
  federal: {
    en: "Federal Government Institution",
    om: "Dhaabbata Mootummaa Federaalaa",
    am: "የፌዴራል መንግሥት ተቋም",
  },
  regional: {
    en: "Regional Peace Partner",
    om: "Dhaabbata Tumsa Nagaa Naannoo",
    am: "ክልላዊ የሰላም አጋር ተቋም",
  },
  civic: {
    en: "Civic & Faith-Based Organization",
    om: "Dhaabbata Hawaasaa fi Amantaa",
    am: "የሃይማኖትና ሲቪክ ተቋም",
  },
  community: {
    en: "Community & Traditional Elders",
    om: "Jaarsolii Biyyaa fi Hawaasaa",
    am: "የማኅበረሰብና አገር ሽማግሌዎች",
  },
  academic: {
    en: "Academic & Research Institution",
    om: "Dhaabbata Barnootaa fi Qorannoo",
    am: "የትምህርትና ምርምር ተቋም",
  },
  international: {
    en: "Development & Humanitarian Partner",
    om: "Qooda Fudhataa Misoomaa",
    am: "የልማትና ሰብዓዊ አጋር",
  },
};

export function getPartnerTypeLabel(type: string, lang: LanguageCode): string {
  return PARTNER_TYPE_LABELS[type]?.[lang] || PARTNER_TYPE_LABELS[type]?.en || type;
}
