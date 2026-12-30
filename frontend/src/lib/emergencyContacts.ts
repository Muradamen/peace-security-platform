import type { LanguageCode } from "../types/cms";

export const HARARI_POLICE_FACEBOOK_URL = "https://web.facebook.com/hararipolice";

export interface EmergencyContactItem {
  id: "police" | "fire" | "ambulance";
  number: string;
  href: string;
  label: string;
  shortLabel: string;
  description: string;
}

export interface EmergencyCopy {
  barAriaLabel: string;
  barTitle: string;
  barMoreLink: string;
  sectionEyebrow: string;
  sectionHeading: string;
  sectionLead: string;
  callAction: string;
  dispatchNote: string;
  policePageLabel: string;
  policePageDesc: string;
  policePageCta: string;
  items: EmergencyContactItem[];
}

const EMERGENCY_COPY: Record<LanguageCode, EmergencyCopy> = {
  en: {
    barAriaLabel: "Emergency dispatch contacts",
    barTitle: "Emergency Lines",
    barMoreLink: "All emergency contacts",
    sectionEyebrow: "URGENT ASSISTANCE",
    sectionHeading: "Emergency Dispatch & Safety Contacts",
    sectionLead:
      "Immediate toll-free emergency dispatch numbers operating across Ethiopia for police, fire & disaster, and ambulance response.",
    callAction: "Call",
    dispatchNote:
      "These are Ethiopia's standard national emergency dispatch numbers. For official Harari Region policing updates, visit the verified Harari Police Commission page.",
    policePageLabel: "Harari Police Commission",
    policePageDesc:
      "Verified official public updates, safety advisories, and community policing notices for Harari Region.",
    policePageCta: "Visit Official Page",
    items: [
      {
        id: "police",
        number: "991",
        href: "tel:991",
        label: "Police Emergency",
        shortLabel: "Police",
        description: "Immediate law enforcement response for active security threats, crime, or public-order incidents.",
      },
      {
        id: "fire",
        number: "939",
        href: "tel:939",
        label: "Fire & Disaster Response",
        shortLabel: "Fire",
        description: "Report fires, rescue emergencies, structural hazards, and disaster risk incidents immediately.",
      },
      {
        id: "ambulance",
        number: "907",
        href: "tel:907",
        label: "Red Cross Ambulance",
        shortLabel: "Ambulance",
        description: "Emergency medical dispatch and ambulance services provided by the Ethiopian Red Cross Society.",
      },
    ],
  },
  om: {
    barAriaLabel: "Bilbila hatattamaa nageenyaa",
    barTitle: "Bilbila Hatattamaa",
    barMoreLink: "Quunnamtii hatattamaa hunda",
    sectionEyebrow: "GARGAARSA HATATTAMAA",
    sectionHeading: "Toora Bilbila Hatattamaa fi Nageenyaa",
    sectionLead:
      "Lakkoofsaalee bilbila hatattamaa biyyaalessaa tolaa kan Itoophiyaa guutuu keessatti poolisii, ibiddaa fi ambulaansiif tajaajilan.",
    callAction: "Bilbili",
    dispatchNote:
      "Lakkoofsonni kunneen toora bilbila hatattamaa biyyaalessaa Itoophiyaati. Odeeffannoo ofiisaa poolisii Naannoo Harariif fuula Komishinii Poolisii Hararii daawwadhaa.",
    policePageLabel: "Komishinii Poolisii Hararii",
    policePageDesc:
      "Odeeffannoo ofiisaa, akeekkachiisa nageenyaa fi beeksisaalee poolisii hawaasaa Naannoo Hararii.",
    policePageCta: "Fuula Ofiisaa Daawwadhu",
    items: [
      {
        id: "police",
        number: "991",
        href: "tel:991",
        label: "Poolisii Hatattamaa",
        shortLabel: "Poolisii",
        description: "Sodaa nageenyaa, yakka ykn balaa tasgabbii uummataa irratti deebii poolisii hatattamaa argachuuf.",
      },
      {
        id: "fire",
        number: "939",
        href: "tel:939",
        label: "Ittisa Ibiddaa fi Balaa",
        shortLabel: "Ibidda",
        description: "Balaa ibiddaa, lubbuu baraaruu fi balaa uumamaa ykn nam-tolchee hatattamaan gabaasuuf.",
      },
      {
        id: "ambulance",
        number: "907",
        href: "tel:907",
        label: "Ambulaansii Fannoo Diimaa",
        shortLabel: "Ambulaansii",
        description: "Tajaajila ambulaansii fi deeggarsa yaalaa hatattamaa Waldaa Fannoo Diimaa Itoophiyaatiin kennamu.",
      },
    ],
  },
  am: {
    barAriaLabel: "የአስቸኳይ ጊዜ ጥሪ መስመሮች",
    barTitle: "የአስቸኳይ ጥሪዎች",
    barMoreLink: "ሁሉም የአስቸኳይ አድራሻዎች",
    sectionEyebrow: "አስቸኳይ እርዳታ",
    sectionHeading: "የአስቸኳይ ጊዜ ጥሪና የደኅንነት መስመሮች",
    sectionLead:
      "በመላው ኢትዮጵያ ለፖሊስ፣ ለእሳትና አደጋ መከላከል እና ለአምቡላንስ አገልግሎት የሚሠሩ ነፃ የአስቸኳይ ጊዜ ጥሪ መስመሮች።",
    callAction: "ይደውሉ",
    dispatchNote:
      "እነዚህ የኢትዮጵያ መደበኛ ሀገር አቀፍ የአስቸኳይ ጊዜ ጥሪ ቁጥሮች ናቸው። ለሐረሪ ክልል ይፋዊ የፖሊስ መረጃዎች የተረጋገጠውን የሐረሪ ፖሊስ ኮሚሽን ገጽ ይጎብኙ።",
    policePageLabel: "የሐረሪ ፖሊስ ኮሚሽን",
    policePageDesc:
      "ለሐረሪ ክልል ይፋዊ የፖሊስ መረጃዎች፣ የደኅንነት ማሳሰቢያዎችና የማኅበረሰብ ፖሊስ ማስታወቂያዎች።",
    policePageCta: "ይፋዊ ገጹን ይጎብኙ",
    items: [
      {
        id: "police",
        number: "991",
        href: "tel:991",
        label: "ፖሊስ አስቸኳይ ጥሪ",
        shortLabel: "ፖሊስ",
        description: "ለአስቸኳይ የጸጥታ ስጋት፣ ወንጀል ወይም የሕዝብ ሰላም መታወክ ፈጣን የፖሊስ እርዳታ ለማግኘት።",
      },
      {
        id: "fire",
        number: "939",
        href: "tel:939",
        label: "እሳትና አደጋ መከላከል",
        shortLabel: "እሳትና አደጋ",
        description: "የእሳት አደጋ፣ የነፍስ አድን ጥሪዎችና ድንገተኛ አደጋዎችን ወዲያውኑ ሪፖርት ለማድረግ።",
      },
      {
        id: "ambulance",
        number: "907",
        href: "tel:907",
        label: "ቀይ መስቀል አምቡላንስ",
        shortLabel: "አምቡላንስ",
        description: "በኢትዮጵያ ቀይ መስቀል ማኅበር የሚሰጥ የአስቸኳይ ሕክምናና የአምቡላንስ አገልግሎት።",
      },
    ],
  },
};

export function getEmergencyCopy(lang: LanguageCode): EmergencyCopy {
  return EMERGENCY_COPY[lang] || EMERGENCY_COPY.en;
}
