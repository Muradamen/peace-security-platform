import type { LanguageCode } from "../types/cms";

export type GalleryCategoryKey =
  | "all"
  | "dialogue"
  | "community"
  | "security"
  | "landmarks";

export interface GalleryPhotoRecord {
  image: string;
  category: Exclude<GalleryCategoryKey, "all">;
  alt: string;
  title: string;
  caption: string;
  dateLabel?: string;
}

export interface GalleryLabels {
  allLabel: string;
  filterAriaLabel: string;
  photosCountLabel: string;
  openLabel: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  emptyText: string;
  categories: Record<Exclude<GalleryCategoryKey, "all">, string>;
}

const LABELS_BY_LANG: Record<LanguageCode, GalleryLabels> = {
  en: {
    allLabel: "All Photos",
    filterAriaLabel: "Filter gallery photographs by category",
    photosCountLabel: "photos",
    openLabel: "View full photograph",
    closeLabel: "Close lightbox",
    prevLabel: "Previous photograph",
    nextLabel: "Next photograph",
    emptyText: "No photographs match this category.",
    categories: {
      dialogue: "Peace Dialogues",
      community: "Interfaith & Community",
      security: "Security & Rule of Law",
      landmarks: "Harar Landmarks",
    },
  },
  om: {
    allLabel: "Suuraalee Hunda",
    filterAriaLabel: "Suuraalee ramaddiin calali",
    photosCountLabel: "suuraalee",
    openLabel: "Suuraa guutuu ilaali",
    closeLabel: "Cufi",
    prevLabel: "Suuraa duraa",
    nextLabel: "Suuraa itti aanu",
    emptyText: "Ramaddii kana jalatti suuraan hin argamne.",
    categories: {
      dialogue: "Marii Nagaa",
      community: "Amantaa & Hawaasa",
      security: "Nageenya & Seera",
      landmarks: "Mallattoolee Hararii",
    },
  },
  am: {
    allLabel: "ሁሉም ፎቶዎች",
    filterAriaLabel: "ፎቶዎችን በምድብ ያጣሩ",
    photosCountLabel: "ፎቶዎች",
    openLabel: "ሙሉውን ፎቶ ይመልከቱ",
    closeLabel: "ዝጋ",
    prevLabel: "ቀዳሚ ፎቶ",
    nextLabel: "ቀጣይ ፎቶ",
    emptyText: "በዚህ ምድብ ውስጥ ፎቶ አልተገኘም።",
    categories: {
      dialogue: "የሰላም ውይይቶች",
      community: "ሃይማኖትና ማኅበረሰብ",
      security: "ጸጥታና የሕግ የበላይነት",
      landmarks: "የሐረር መገለጫዎች",
    },
  },
};

const PHOTO_SEEDS: Array<{
  image: string;
  category: Exclude<GalleryCategoryKey, "all">;
  text: Record<LanguageCode, { title: string; caption: string; alt: string; dateLabel?: string }>;
}> = [
  {
    image: "/images/post.jpg",
    category: "dialogue",
    text: {
      en: {
        title: "Joint Regional Peace & Security Forum",
        caption:
          "Harari Region and neighboring East Oromia leaders convening under \"In Unity for Sustainable Development.\"",
        alt: "Officials convening at the joint peace and security dialogue forum",
        dateLabel: "Tahsas 2019 E.C.",
      },
      om: {
        title: "Waltajjii Marii Nageenyaa fi Tasgabbii Waloo",
        caption:
          "Hoggantoonni Naannoo Hararii fi aanaalee Oromiyaa Bahaa mata duree \"Tokkummaadhaan Misooma Itti Fufiinsa Qabuuf\" jedhuun mari'atan.",
        alt: "Hoggantoonni waltajjii marii nageenyaa waloo irratti",
        dateLabel: "Muddee 2019",
      },
      am: {
        title: "የጋራ ክልላዊ የሰላምና ጸጥታ ውይይት መድረክ",
        caption: "የሐረሪ ክልልና የምሥራቅ ኦሮሚያ አመራሮች \"በአንድነት ለዘላቂ ልማት\" በሚል መሪ ቃል ሲወያዩ።",
        alt: "በጋራ የሰላምና ጸጥታ ውይይት መድረክ ላይ የተገኙ አመራሮች",
        dateLabel: "ታህሳስ 2019 ዓ.ም",
      },
    },
  },
  {
    image: "/images/932529005_1132634862949397_681990908973090333_n.jpg",
    category: "community",
    text: {
      en: {
        title: "Inter-Religious Mothers Peace Training",
        caption:
          "Awareness training on forgiveness and peace in religious teachings with the Harari Inter-Religious Council.",
        alt: "Chairperson of the Harari Inter-Religious Council addressing mothers at the peace awareness training",
        dateLabel: "Hidar 2019 E.C.",
      },
      om: {
        title: "Leenjii Nagaa Haadholii Dhaabbilee Amantaa",
        caption:
          "Leenjii hubannoo dhiifamaafi nagaa barsiisa amantaalee keessatti Mana Marii Amantaawwan waliin qophaa'e.",
        alt: "Dura taa'aan Mana Marii Amantaawwan Hararii haadholii waliin mari'atan",
        dateLabel: "Sadaasa 2019",
      },
      am: {
        title: "የሃይማኖት ተቋማት እናቶች የሰላም ሥልጠና",
        caption: "ከሐረሪ ክልል ሃይማኖት ተቋማት ጉባኤ ጋር በጋራ የተካሄደ \"ይቅርታ እና ሰላም በሃይማኖቶች አስተምህሮ\" መርሃግብር።",
        alt: "የሐረሪ ክልል ሃይማኖት ተቋማት ጉባኤ ሰብሳቢ በእናቶች የሰላም ሥልጠና ላይ",
        dateLabel: "ህዳር 2019 ዓ.ም",
      },
    },
  },
  {
    image: "/images/929286893_1470013794498235_4362809507513938183_n.jpeg",
    category: "dialogue",
    text: {
      en: {
        title: "Peace Values Q2 Checklist Review",
        caption:
          "Peace Family members, Peace Mothers chairs, and Youth Peace Ambassadors reviewing second-quarter priorities.",
        alt: "Peace Values Building Directorate leading the second-quarter review meeting",
        dateLabel: "Hidar 2019 E.C.",
      },
      om: {
        title: "Gamaaggama Cheekliistii Kurmaana 2ffaa",
        caption:
          "Miseensonni Maatii Nagaa, Koree Haadholii Nagaa fi Ambaasaaddaroonni Dargaggootaa karoora kurmaana lammaffaa mari'atan.",
        alt: "Daayirektoreetiin Ijaarsa Duudhaa Nagaa marii gaggeessaa",
        dateLabel: "Sadaasa 2019",
      },
      am: {
        title: "የሰላም እሴት ሁለተኛ ሩብ ዓመት ግምገማ",
        caption: "የሰላም ቤተሰብ አባላት፣ የሰላም እናቶችና የወጣት አምባሳደሮች በሁለተኛው ሩብ ዓመት ሥራ ላይ ሲወያዩ።",
        alt: "የሰላም እሴት ግንባታ ዳይሬክቶሬት የሩብ ዓመት ውይይት ሲመራ",
        dateLabel: "ህዳር 2019 ዓ.ም",
      },
    },
  },
  {
    image: "/images/citizen%20discsucion.jpg",
    category: "dialogue",
    text: {
      en: {
        title: "Community Dialogue Forum",
        caption: "Residents, elders, and faith leaders participating in regional peace consultations.",
        alt: "Harari Region public peace and civic consultation forum",
      },
      om: {
        title: "Waltajjii Marii Hawaasaa",
        caption: "Jiraattonni, jaarsoliin fi abbootiin amantaa marii nagaa naannoo irratti yeroo hirmaatan.",
        alt: "Waltajjii marii hawaasaa Naannoo Hararii",
      },
      am: {
        title: "የማኅበረሰብ ውይይት መድረክ",
        caption: "ነዋሪዎች፣ ሽማግሌዎችና የሃይማኖት መሪዎች በክልላዊ የሰላም ምክክር ላይ ሲሳተፉ።",
        alt: "በሐረሪ ክልል የተካሄደ የሕዝብ ሰላም ምክክር መድረክ",
      },
    },
  },
  {
    image: "/images/peace%20biulding.jpg",
    category: "community",
    text: {
      en: {
        title: "Elders & Faith Peace Assembly",
        caption: "Traditional elders and religious leaders collaborating for social harmony.",
        alt: "Elders and religious leaders seated during reconciliation dialogue",
      },
      om: {
        title: "Gumii Nagaa Jaarsolii fi Abbootii Amantaa",
        caption: "Jaarsoliin aadaa fi abbootiin amantaa tokkummaa hawaasaatiif waliin hojjetan.",
        alt: "Jaarsolii fi abbootiin amantaa marii araaraa irratti",
      },
      am: {
        title: "የሽማግሌዎችና የሃይማኖት መሪዎች ጉባኤ",
        caption: "ባህላዊ ሽማግሌዎችና የሃይማኖት መሪዎች ለማኅበራዊ አብሮ መኖር በጋራ ሲሠሩ።",
        alt: "ሽማግሌዎችና የሃይማኖት መሪዎች በእርቅ ውይይት ላይ",
      },
    },
  },
  {
    image: "/images/with%20religion%20laeder.jpg",
    category: "community",
    text: {
      en: {
        title: "Interfaith Solidarity at Harar Gate",
        caption: "Joint peace leadership delegation alongside community religious representatives.",
        alt: "Bureau officials and religious leaders together at historic Harar gate",
      },
      om: {
        title: "Tokkummaa Amantaalee Karra Harar Irratti",
        caption: "Jila hoggansa nagaa fi bakka bu'oota amantaa hawaasaa waliin.",
        alt: "Hoggantoonni Biiroo fi abbootiin amantaa karra Harar duratti",
      },
      am: {
        title: "የሃይማኖት ተቋማት አንድነት በሐረር በር",
        caption: "የሰላም አመራር ልዑክ ከማኅበረሰቡ የሃይማኖት ተወካዮች ጋር።",
        alt: "የቢሮ አመራሮችና የሃይማኖት መሪዎች በታሪካዊው የሐረር በር",
      },
    },
  },
  {
    image: "/images/volurner.jpg",
    category: "community",
    text: {
      en: {
        title: "Youth Peace Volunteers",
        caption: "Community peace volunteers supporting civic awareness and neighborhood safety.",
        alt: "Youth community peace volunteers seated along historic Harar walls",
      },
      om: {
        title: "Tola-Ooltota Nagaa Dargaggootaa",
        caption: "Dargaggoonni tola-ooltootaa hubannoo siiviikii fi nageenya ollaa deeggaran.",
        alt: "Tola-ooltoota nagaa dargaggootaa dallaan Harar biratti",
      },
      am: {
        title: "የወጣት ሰላም በጎ ፈቃደኞች",
        caption: "የማኅበረሰብ ሰላም በጎ ፈቃደኞች የዜግነት ግንዛቤንና የሰፈር ደኅንነትን ሲደግፉ።",
        alt: "የወጣት ሰላም በጎ ፈቃደኞች በታሪካዊው የሐረር ግንብ አጠገብ",
      },
    },
  },
  {
    image: "/images/502857545_674657315413823_489846477964214385_n.jpg",
    category: "security",
    text: {
      en: {
        title: "Public Security Formation",
        caption: "Regional security officers dedicated to rule of law and citizen safety.",
        alt: "Harari Region uniformed public security officers in formation",
      },
      om: {
        title: "Hiriira Nageenya Uummataa",
        caption: "Qondaaltonni nageenyaa naannoo ol'aantummaa seeraa fi nageenya jiraattotaaf dhaabbatan.",
        alt: "Miseensonni nageenya uummataa Naannoo Hararii hiriiranii",
      },
      am: {
        title: "የሕዝብ ጸጥታ አካላት ሰልፍ",
        caption: "ለሕግ የበላይነትና ለዜጎች ደኅንነት የቆሙ የክልሉ የጸጥታ አባላት።",
        alt: "የሐረሪ ክልል የሕዝብ ጸጥታ አባላት በሥርዓት ተሰልፈው",
      },
    },
  },
  {
    image: "/images/hararipace.jpg",
    category: "security",
    text: {
      en: {
        title: "Law Enforcement Coordination",
        caption: "Regional officials and police leadership reviewing public safety operations.",
        alt: "Regional officials and uniformed police leaders coordinating public safety",
      },
      om: {
        title: "Qindoomina Seera Kabachiisaa",
        caption: "Hoggantoonni naannoo fi poolisii hojii nageenya uummataa yeroo qindeessan.",
        alt: "Hoggantoonni naannoo fi qondaaltonni poolisii waliin",
      },
      am: {
        title: "የሕግ አስከባሪዎች ቅንጅት",
        caption: "የክልሉ አመራሮችና የፖሊስ ኃላፊዎች የሕዝብ ደኅንነት ሥራዎችን ሲገመግሙ።",
        alt: "የክልሉ አመራሮችና የፖሊስ ኃላፊዎች የጸጥታ ሥራዎችን ሲያቀናጁ",
      },
    },
  },
  {
    image: "/images/recognation.jpg",
    category: "security",
    text: {
      en: {
        title: "Institutional Recognition Ceremony",
        caption: "Recognizing excellence in public service, peacebuilding, and security accountability.",
        alt: "Regional leadership presenting a recognition award beside the Harari flag",
      },
      om: {
        title: "Sagantaa Beekamtii fi Badhaasaa",
        caption: "Tajaajila uummataa, ijaarsa nagaa fi itti gaafatamummaa nageenyaa irratti beekamtii kennuu.",
        alt: "Hoggansi naannoo alaabaa Hararii biratti badhaasa yeroo kennan",
      },
      am: {
        title: "የተቋማዊ እውቅና ሥነ-ሥርዓት",
        caption: "በሕዝብ አገልግሎት፣ በሰላም ግንባታና በጸጥታ ተጠያቂነት የላቀ አፈጻጸም ላላቸው የተሰጠ እውቅና።",
        alt: "የክልሉ አመራሮች ከሐረሪ ሰንደቅ ዓላማ አጠገብ የእውቅና ሽልማት ሲሰጡ",
      },
    },
  },
  {
    image: "/images/harar.jpg",
    category: "landmarks",
    text: {
      en: {
        title: "Historic Harar Cityscape",
        caption: "UNESCO-recognized City of Peace known for enduring coexistence and heritage.",
        alt: "Panoramic view of historic Harar city",
      },
      om: {
        title: "Magaalaa Seenaa Qabeessa Harar",
        caption: "Magaalaa Nagaa waliin jireenya dheeraa fi hambaadhaan beekamtu.",
        alt: "Mul'ata waliigalaa magaalaa seena qabeessa Harar",
      },
      am: {
        title: "ታሪካዊቷ የሐረር ከተማ",
        caption: "በረጅም ዘመን ሰላማዊ አብሮ መኖርና በቅርስ የምትታወቀው የሰላም ከተማ።",
        alt: "የታሪካዊቷ የሐረር ከተማ ሰፊ እይታ",
      },
    },
  },
  {
    image: "/images/hararnight.jpg",
    category: "landmarks",
    text: {
      en: {
        title: "Peaceful Evening in Harar",
        caption: "Vibrant and secure public life across the historic center of Harar at dusk.",
        alt: "Historic Harar city illuminated peacefully in the evening",
      },
      om: {
        title: "Galgaloota Nagaa Harar Keessatti",
        caption: "Jireenya uummataa nagaa fi tasgabbaa'aa giddugala magaalaa Harar keessatti.",
        alt: "Magaalaa Harar galgala nagaa fi ifaa keessatti",
      },
      am: {
        title: "ሰላማዊ የሐረር ምሽት",
        caption: "በታሪካዊው የሐረር ከተማ ማዕከል የሚታይ ሰላማዊና ደኅንነቱ የተጠበቀ የሕዝብ እንቅስቃሴ።",
        alt: "በምሽት ሰላማዊ ብርሃን ያጌጠችው ታሪካዊቷ ሐረር",
      },
    },
  },
];

export function getGalleryLabels(lang: LanguageCode): GalleryLabels {
  return LABELS_BY_LANG[lang] || LABELS_BY_LANG.en;
}

export function getGalleryPhotos(lang: LanguageCode): GalleryPhotoRecord[] {
  return PHOTO_SEEDS.map((seed) => {
    const t = seed.text[lang] || seed.text.en;
    return {
      image: seed.image,
      category: seed.category,
      title: t.title,
      caption: t.caption,
      alt: t.alt,
      dateLabel: t.dateLabel,
    };
  });
}
