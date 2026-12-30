import type { LanguageCode, Publication } from "../types/cms";

interface PublicationSeed {
  id: number;
  slug: string;
  category: "report" | "official_document" | "policy" | "guideline" | "research";
  published_at: string;
  translations: Record<
    LanguageCode,
    {
      category_display: string;
      title: string;
      description: string;
    }
  >;
}

const PUBLICATION_SEEDS: PublicationSeed[] = [
  {
    id: 5001,
    slug: "harari-peace-values-second-quarter-framework-2019",
    category: "report",
    published_at: "2026-11-30T09:00:00Z",
    translations: {
      en: {
        category_display: "Reports",
        title: "2019 E.C. Second-Quarter Peace Values Operational Checklist",
        description:
          "Summary framework outlining grassroots peace-structure coordination, interfaith dialogue priorities, and National Volunteer Community Development Service follow-up across woredas.",
      },
      om: {
        category_display: "Gabaasota",
        title: "Cheekliistii Hojii Kurmaana Lammaffaa Duudhaa Nagaa Bara 2019",
        description:
          "Cuunfaa qindoomina caasaa nagaa sadarkaa gandaa, dursa marii amantaalee fi hordoffii Tajaajila Tola-Ooltummaa Misooma Hawaasaa aanaalee keessatti raawwatamu.",
      },
      am: {
        category_display: "ሪፖርቶች",
        title: "የ2019 ዓ.ም የሁለተኛ ሩብ ዓመት የሰላም እሴት ግንባታ የሥራ ቼክሊስት",
        description:
          "የአካባቢ ሰላም አደረጃጀቶችን ማጠናከር፣ የሃይማኖት ተቋማት ትብብርን እና የብሔራዊ በጎ ፈቃድ አገልግሎት ክትትልን የሚያመላክት ማጠቃለያ።",
      },
    },
  },
  {
    id: 5002,
    slug: "regional-peace-security-mandate-framework",
    category: "policy",
    published_at: "2026-10-15T09:00:00Z",
    translations: {
      en: {
        category_display: "Laws & Policies",
        title: "Regional Peace & Security Institutional Mandate Overview",
        description:
          "Reference overview detailing statutory coordination between the Peace and Security Bureau, Harari Police Commission, Harari Region Militia Agency, and woreda focal offices.",
      },
      om: {
        category_display: "Seeraa & Imaammataalee",
        title: "Cuunfaa Aangoo Dhaabbataa Nagaa fi Tasgabbii Naannoo",
        description:
          "Sanada wabiif ta'u kan qindoomina seeraa Biiroo Nageenyaa, Komishinii Poolisii Hararii, Ejensii Milishaa fi waajjiraalee aanaalee ibsu.",
      },
      am: {
        category_display: "ሕጎችና ፖሊሲዎች",
        title: "የክልሉ ሰላምና ጸጥታ ተቋማዊ ሥልጣንና ኃላፊነት ማጠቃለያ",
        description:
          "በሰላምና ጸጥታ ቢሮ፣ በሐረሪ ፖሊስ ኮሚሽን፣ በሐረሪ ክልል ሚሊሻ ኤጀንሲና በወረዳ መዋቅሮች መካከል ያለውን ሕጋዊ ቅንጅት የሚገልጽ ማጣቀሻ ሰነድ።",
      },
    },
  },
  {
    id: 5003,
    slug: "community-peace-committee-guideline",
    category: "guideline",
    published_at: "2026-09-20T09:00:00Z",
    translations: {
      en: {
        category_display: "Guidelines & Documents",
        title: "Community Peace Committee & Early-Warning Operational Guide",
        description:
          "Practical administrative guideline for neighborhood elders, Peace Mothers committees, and local focal persons conducting early conflict reporting and mediation.",
      },
      om: {
        category_display: "Qajeelfamoota & Sanadoota",
        title: "Qajeelfama Hojii Koree Nagaa Hawaasaa fi Akeekkachiisa Duraa",
        description:
          "Qajeelfama bulchiinsaa jaarsolii biyyaa, koreewwan haadholii nagaa fi bakka bu'oota naannoo gabaasa akeekkachiisa duraa fi araara gaggeessaniif qophaa'e.",
      },
      am: {
        category_display: "መመሪያዎችና ሰነዶች",
        title: "የማኅበረሰብ ሰላም ኮሚቴና የቅድመ ማስጠንቀቂያ አሠራር መመሪያ",
        description:
          "ለሀገር ሽማግሌዎች፣ ለሰላም እናቶች ኮሚቴዎችና ለአካባቢ ተጠሪዎች የቅድመ ማስጠንቀቂያ ሪፖርትና የሽምግልና አሠራርን የሚያሳይ ተግባራዊ መመሪያ።",
      },
    },
  },
  {
    id: 5004,
    slug: "forgiveness-and-peace-civic-education-brief",
    category: "research",
    published_at: "2026-09-01T09:00:00Z",
    translations: {
      en: {
        category_display: "Research & Education",
        title: "Forgiveness, Tolerance & Peaceful Coexistence Civic Brief",
        description:
          "Trilingual educational resource prepared for interfaith community dialogues, family awareness sessions, and youth peace ambassador workshops across Harari Region.",
      },
      om: {
        category_display: "Qorannoo & Barnoota",
        title: "Sanada Barnoota Siiviikii Dhiifama, Wal-Danda'uu fi Nagaa",
        description:
          "Qabeenya barnootaa afaan sadiin qophaa'e kan marii amantaalee, hubannoo maatii fi leenjii ambaasaaddaroota nagaa dargaggootaaf tajaajilu.",
      },
      am: {
        category_display: "ጥናትና ትምህርት",
        title: "የይቅርታ፣ የመቻቻልና የሰላማዊ አብሮ መኖር የዜግነት መማሪያ ጽሑፍ",
        description:
          "በሐረሪ ክልል ለሃይማኖት ተቋማት ውይይቶች፣ ለቤተሰብ ግንዛቤ መድረኮችና ለወጣት ሰላም አምባሳደር ሥልጠናዎች በሦስት ቋንቋ የተዘጋጀ ግብዓት።",
      },
    },
  },
];

function toPublication(seed: PublicationSeed, lang: LanguageCode): Publication {
  const tr = seed.translations[lang] || seed.translations.en;
  return {
    id: seed.id,
    slug: seed.slug,
    category: seed.category,
    category_display: tr.category_display,
    document_file: "",
    access_status: "archive_reference",
    file_size_bytes: 0,
    status: "published",
    published_at: seed.published_at,
    translation: {
      language: lang,
      title: tr.title,
      description: tr.description,
      seo_title: tr.title,
      seo_description: tr.description,
    },
    created_at: seed.published_at,
  };
}

export function getFallbackPublications(lang: LanguageCode): Publication[] {
  return PUBLICATION_SEEDS.map((seed) => toPublication(seed, lang));
}

export function mergePublications(
  cmsItems: Publication[] | null | undefined,
  lang: LanguageCode
): Publication[] {
  const cmsList = cmsItems ?? [];
  const fallbackList = getFallbackPublications(lang);
  if (cmsList.length === 0) return fallbackList;

  const seen = new Set(cmsList.map((item) => item.slug));
  return [...cmsList, ...fallbackList.filter((item) => !seen.has(item.slug))];
}
