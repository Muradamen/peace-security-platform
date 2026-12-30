import type { Announcement, LanguageCode } from "../types/cms";

interface LocalizedNoticeText {
  title: string;
  description: string;
  category: string;
  location?: string;
}

interface NoticeSeed {
  id: number;
  slug: string;
  priority: "normal" | "high" | "urgent";
  is_event: boolean;
  published_at: string;
  event_date?: string | null;
  translations: Record<LanguageCode, LocalizedNoticeText>;
}

const ANNOUNCEMENT_SEEDS: NoticeSeed[] = [
  {
    id: 3001,
    slug: "public-safety-emergency-reporting-advisory",
    priority: "urgent",
    is_event: false,
    published_at: "2026-12-12T08:00:00Z",
    translations: {
      en: {
        category: "Public Advisory",
        title: "24/7 Emergency Reporting Channels and Community Safety Notice",
        description:
          "Residents witnessing immediate safety threats or emergencies are reminded to call Ethiopia's national emergency dispatch lines—991 (Police), 939 (Fire & Disaster), or 907 (Red Cross Ambulance)—or report to the nearest woreda administration office.",
      },
      om: {
        category: "Akeekkachiisa Uummataa",
        title: "Toora Bilbila Hatattamaa Sa'aatii 24 fi Beeksisa Nageenya Hawaasaa",
        description:
          "Jiraattonni sodaa nageenyaa ykn balaa hatattamaa yoo argan toora bilbila hatattamaa biyyaalessaa—991 (Poolisii), 939 (Ibiddaa fi Balaa) ykn 907 (Ambulaansii Fannoo Diimaa)—irratti akka bilbilan ykn waajjira aanaa dhihoo jirutti akka gabaasan yaadachiifna.",
      },
      am: {
        category: "የሕዝብ ማሳሰቢያ",
        title: "የ24 ሰዓት የአስቸኳይ ጊዜ ጥሪ መስመሮችና የማኅበረሰብ ደኅንነት ማሳሰቢያ",
        description:
          "ነዋሪዎች አስቸኳይ የጸጥታ ስጋት ወይም አደጋ ሲያጋጥም በሀገር አቀፍ የአስቸኳይ ጊዜ ጥሪ መስመሮች—991 (ፖሊስ)፣ 939 (እሳትና አደጋ) ወይም 907 (ቀይ መስቀል አምቡላንስ)—እንዲደውሉ ወይም በአቅራቢያው ለሚገኝ የወረዳ አስተዳደር እንዲያሳውቁ እናሳስባለን።",
      },
    },
  },
  {
    id: 3002,
    slug: "kebele-peace-committee-coordination-circular",
    priority: "high",
    is_event: false,
    published_at: "2026-12-06T09:00:00Z",
    translations: {
      en: {
        category: "Official Circular",
        title: "Strengthening Woreda and Kebele Peace Committee Coordination",
        description:
          "All woreda peace-value specialists and kebele peace committees are guided to submit regular early-warning and community dialogue summaries to support proactive conflict prevention across Harari Region.",
      },
      om: {
        category: "Qajeelfama Seera Qabeessa",
        title: "Qindoomina Koreewwan Nagaa Aanaa fi Gandaa Cimsuu",
        description:
          "Ogeeyyiin duudhaa nagaa aanaalee fi koreewwan nagaa gandootaa hundi waldhabdee duraan ittisuuf cuunfaa akeekkachiisa duraa fi marii hawaasaa yeroo yeroodhaan akka dhiyeessan qajeelfamni kennameera.",
      },
      am: {
        category: "ይፋዊ መመሪያ",
        title: "የወረዳና ቀበሌ የሰላም ኮሚቴዎች ቅንጅትን ማጠናከር",
        description:
          "ሁሉም የወረዳ የሰላም እሴት ባለሙያዎችና የቀበሌ ሰላም ኮሚቴዎች ግጭትን አስቀድሞ ለመከላከል መደበኛ የቅድመ ማስጠንቀቂያና የማኅበረሰብ ውይይት ማጠቃለያ ሪፖርቶችን እንዲያቀርቡ መመሪያ ተሰጥቷል።",
      },
    },
  },
  {
    id: 3003,
    slug: "interfaith-youth-peace-awareness-campaign",
    priority: "normal",
    is_event: false,
    published_at: "2026-11-28T09:30:00Z",
    translations: {
      en: {
        category: "Public Notice",
        title: "Regional Peace Values & Tolerance Public Awareness Program",
        description:
          "In partnership with the Harari Region Inter-Religious Council, community elders, and youth ambassadors, the Bureau continues neighborhood awareness sessions focused on peaceful coexistence and civic responsibility.",
      },
      om: {
        category: "Beeksisa Uummataa",
        title: "Sagantaa Hubannoo Duudhaa Nagaa fi Wal-Danda'uu Naannoo",
        description:
          "Mana Marii Dhaabbilee Amantaa Naannoo Hararii, jaarsolii biyyaa fi ambaasaaddaroota nagaa dargaggootaa waliin ta'uun Biiroon sagantaalee hubannoo waliin jireenya nagaa fi itti gaafatamummaa lammummaa itti fufee jira.",
      },
      am: {
        category: "የሕዝብ ማስታወቂያ",
        title: "ክልላዊ የሰላም እሴትና መቻቻል የግንዛቤ ማስጨበጫ መርሃግብር",
        description:
          "ቢሮው ከሐረሪ ክልል ሃይማኖት ተቋማት ጉባኤ፣ ከሀገር ሽማግሌዎችና ከወጣት የሰላም አምባሳደሮች ጋር በመተባበር በሰላማዊ አብሮ መኖርና በዜግነት ኃላፊነት ዙሪያ የግንዛቤ መርሃግብሮችን እያካሄደ ይገኛል።",
      },
    },
  },
  {
    id: 3004,
    slug: "official-public-correspondence-hours-notice",
    priority: "normal",
    is_event: false,
    published_at: "2026-11-20T08:30:00Z",
    translations: {
      en: {
        category: "Administration",
        title: "Public Service Desk and Official Correspondence Notice",
        description:
          "Citizens and institutional partners may submit written inquiries or requests during regular office hours (Monday–Friday, 8:30 AM – 5:30 PM EAT) at Bureau headquarters in Harar or via the online Contact page.",
      },
      om: {
        category: "Bulchiinsa",
        title: "Beeksisa Tajaajila Uummataa fi Quunnamtii Seera Qabeessaa",
        description:
          "Jiraattonnii fi dhaabbileen tumsa taasisan sa'aatii hojii idilee (Wiixata–Jimaata, 2:30 – 11:30) waajjira muummee Biiroo Harar keessatti ykn fuula Quunnamtii marsariitii kanaan gaaffii dhiyeessuu danda'u.",
      },
      am: {
        category: "አስተዳደር",
        title: "የሕዝብ አገልግሎት መስኮትና የይፋዊ ደብዳቤ ማስታወቂያ",
        description:
          "ነዋሪዎችና አጋር ተቋማት በመደበኛ የሥራ ሰዓት (ሰኞ–ዓርብ ከጠዋቱ 2:30 – ከሰዓት 11:30) በሐረር በሚገኘው የቢሮው ዋና ጽ/ቤት ወይም በድረ-ገጹ የእውቂያ ገጽ በኩል ጥያቄዎችን ማቅረብ ይችላሉ።",
      },
    },
  },
];

const EVENT_SEEDS: NoticeSeed[] = [
  {
    id: 4001,
    slug: "harari-neighboring-peace-review-forum",
    priority: "high",
    is_event: true,
    published_at: "2026-12-10T09:00:00Z",
    event_date: "2027-01-14T09:00:00Z",
    translations: {
      en: {
        category: "Regional Forum",
        location: "Harar, Regional Administration Hall",
        title: "Harari & Neighboring Woredas Joint Peace Review Forum",
        description:
          "A quarterly coordination meeting bringing together regional security leaders, woreda administrators, and East Oromia counterparts to review joint border peace initiatives and information sharing.",
      },
      om: {
        category: "Waltajjii Naannoo",
        location: "Harar, Galma Bulchiinsa Naannoo",
        title: "Waltajjii Gamaaggama Nagaa Waloo Hararii fi Aanaalee Ollaa",
        description:
          "Walga'ii qindoominaa kurmaana kurmaanaan gaggeeffamu kan hoggantoota nageenyaa, bulchitoota aanaalee fi qaamolee Oromiyaa Bahaa waliin qindoomina nagaa daangaa gamaaggamu.",
      },
      am: {
        category: "ክልላዊ መድረክ",
        location: "ሐረር፣ የክልሉ አስተዳደር አዳራሽ",
        title: "የሐረሪና የአጎራባች ወረዳዎች የጋራ የሰላም ግምገማ መድረክ",
        description:
          "የክልሉ የጸጥታ አመራሮችን፣ የወረዳ አስተዳዳሪዎችንና የምሥራቅ ኦሮሚያ አቻ አካላትን በማሳተፍ የጋራ የሰላምና የመረጃ ልውውጥ ሥራዎች የሚገመገሙበት የሩብ ዓመት መድረክ።",
      },
    },
  },
  {
    id: 4002,
    slug: "community-elders-women-peace-dialogue",
    priority: "normal",
    is_event: true,
    published_at: "2026-12-08T09:00:00Z",
    event_date: "2027-01-22T09:00:00Z",
    translations: {
      en: {
        category: "Community Dialogue",
        location: "Harar, Cultural & Civic Center",
        title: "Peace Mothers & Community Elders Consultation Workshop",
        description:
          "An interactive workshop focused on grassroots mediation, family-level peace values education, and strengthening neighborhood solidarity across Harari woredas.",
      },
      om: {
        category: "Marii Hawaasaa",
        location: "Harar, Giddugala Aadaa fi Siivikii",
        title: "Wookshooppii Marii Haadholii Nagaa fi Jaarsolii Biyyaa",
        description:
          "Wookshooppii araara hawaasaa, barnoota duudhaa nagaa sadarkaa maatii fi tokkummaa ollaa aanaalee Hararii keessatti cimsuu irratti xiyyeeffatu.",
      },
      am: {
        category: "የማኅበረሰብ ውይይት",
        location: "ሐረር፣ የባህልና ሲቪክ ማዕከል",
        title: "የሰላም እናቶችና የሀገር ሽማግሌዎች የምክክር አውደ ጥናት",
        description:
          "በአካባቢ ደረጃ የግጭት ማብረጃ ሥርዓትን፣ በቤተሰብ ደረጃ የሰላም እሴት ትምህርትንና የጎረቤት አንድነትን ለማጠናከር የሚካሄድ የምክክር መድረክ።",
      },
    },
  },
  {
    id: 4003,
    slug: "youth-peace-ambassadors-civic-training",
    priority: "normal",
    is_event: true,
    published_at: "2026-12-05T09:00:00Z",
    event_date: "2027-02-05T09:00:00Z",
    translations: {
      en: {
        category: "Training",
        location: "Harar, Youth Center Auditorium",
        title: "Youth Peace Ambassadors Civic Leadership & Mediation Training",
        description:
          "Capacity-building program equipping young volunteers with constructive dialogue, digital rumor verification, and community outreach skills.",
      },
      om: {
        category: "Leenjii",
        location: "Harar, Galma Giddugala Dargaggootaa",
        title: "Leenjii Hoggansa Siivikii fi Araaraa Ambaasaaddaroota Nagaa Dargaggootaa",
        description:
          "Sagantaa dandeettii cimsuu dargaggoota tola-ooltootaaf ogummaa marii ijaaraa, oduu sobaa addaan baasuu fi hawaasa dammaqsuu barsiisu.",
      },
      am: {
        category: "ሥልጠና",
        location: "ሐረር፣ የወጣቶች ማዕከል አዳራሽ",
        title: "የወጣት ሰላም አምባሳደሮች የዜግነት አመራርና ሽምግልና ሥልጠና",
        description:
          "በጎ ፈቃደኛ ወጣቶችን በገንቢ ውይይት፣ በሐሰተኛ መረጃ ማጣራትና በማኅበረሰብ ግንዛቤ ማስጨበጥ ክህሎቶች የሚያበቃ የአቅም ግንባታ መርሃግብር።",
      },
    },
  },
];

function toAnnouncement(seed: NoticeSeed, lang: LanguageCode): Announcement {
  const tr = seed.translations[lang] || seed.translations.en;
  return {
    id: seed.id,
    slug: seed.slug,
    category: tr.category,
    priority: seed.priority,
    is_event: seed.is_event,
    event_date: seed.event_date ?? null,
    event_location: tr.location ?? "",
    attachment: null,
    status: "published",
    published_at: seed.published_at,
    expires_at: null,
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

export function getFallbackAnnouncements(lang: LanguageCode): Announcement[] {
  return ANNOUNCEMENT_SEEDS.map((seed) => toAnnouncement(seed, lang));
}

export function getFallbackEvents(lang: LanguageCode): Announcement[] {
  return EVENT_SEEDS.map((seed) => toAnnouncement(seed, lang));
}

export function mergeAnnouncements(
  cmsItems: Announcement[] | null | undefined,
  lang: LanguageCode
): Announcement[] {
  const cmsList = (cmsItems ?? []).filter((item) => !item.is_event);
  const fallbackList = getFallbackAnnouncements(lang);
  if (cmsList.length === 0) return fallbackList;

  const seen = new Set(cmsList.map((item) => item.slug));
  return [...cmsList, ...fallbackList.filter((item) => !seen.has(item.slug))];
}

export function mergeEvents(
  cmsItems: Announcement[] | null | undefined,
  lang: LanguageCode
): Announcement[] {
  const cmsList = (cmsItems ?? []).filter((item) => item.is_event);
  const fallbackList = getFallbackEvents(lang);
  if (cmsList.length === 0) return fallbackList;

  const seen = new Set(cmsList.map((item) => item.slug));
  return [...cmsList, ...fallbackList.filter((item) => !seen.has(item.slug))];
}

export function getPriorityLabels(lang: LanguageCode): {
  urgent: string;
  high: string;
  normal: string;
} {
  if (lang === "om") {
    return {
      urgent: "Hatattamaa",
      high: "Olaanaa",
      normal: "Idilee",
    };
  }
  if (lang === "am") {
    return {
      urgent: "አስቸኳይ",
      high: "ከፍተኛ",
      normal: "መደበኛ",
    };
  }
  return {
    urgent: "Urgent",
    high: "High",
    normal: "Normal",
  };
}
