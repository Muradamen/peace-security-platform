import type { LanguageCode } from "../types/cms";

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface WoredaGuidanceCard {
  id: string;
  title: string;
  summary: string;
  steps: string[];
}

export interface FaqPageCopy {
  pageTitle: string;
  subtitle: string;
  faqEyebrow: string;
  faqHeading: string;
  faqLead: string;
  guidanceEyebrow: string;
  guidanceHeading: string;
  guidanceLead: string;
  contactCtaTitle: string;
  contactCtaDesc: string;
  contactBtn: string;
  searchBtn: string;
  faqs: FaqEntry[];
  guidance: WoredaGuidanceCard[];
}

const FAQ_COPY: Record<LanguageCode, FaqPageCopy> = {
  en: {
    pageTitle: "Public FAQ & Woreda Guidance",
    subtitle:
      "Clear answers on emergency reporting, peace and security services, woreda coordination, and how citizens can engage with the Bureau.",
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqHeading: "Common Citizen Questions",
    faqLead:
      "Key guidance on public safety channels, Bureau responsibilities, community peace committees, and official documentation.",
    guidanceEyebrow: "LOCAL ACCESS",
    guidanceHeading: "Woreda & Kebele Service Guidance",
    guidanceLead:
      "How residents, elders, youth, and neighborhood committees can coordinate directly with local peace and security focal structures.",
    contactCtaTitle: "Need Further Assistance?",
    contactCtaDesc:
      "Submit a written inquiry to the Bureau or check verified national emergency dispatch numbers for urgent situations.",
    contactBtn: "Open Contact & Emergency Page",
    searchBtn: "Search Portal",
    faqs: [
      {
        id: "emergency-numbers",
        question: "What numbers should I call in an urgent emergency in Harari Region?",
        answer:
          "Call Ethiopia's standard toll-free national emergency dispatch numbers immediately: 991 for Police, 939 for Fire and Disaster Response, and 907 for Ethiopian Red Cross Ambulance. For non-emergency follow-up, report to your nearest woreda or kebele administration office.",
      },
      {
        id: "bureau-mandate",
        question: "What is the role of the Harari Region Peace and Security Bureau?",
        answer:
          "The Bureau coordinates regional peacebuilding, proactive conflict prevention, community dialogue, public safety administration, and early-warning networks across Harari People's Regional State in accordance with regional law.",
      },
      {
        id: "responsible-orgs",
        question: "Which law enforcement organizations respond to regional peace and security?",
        answer:
          "Direct operational law enforcement and regional security are carried out by the Harari Police Commission and the Harari Region Militia Agency in coordination with the Bureau and local administrations.",
      },
      {
        id: "community-dialogue",
        question: "How can community elders, mothers, or youth participate in peacebuilding?",
        answer:
          "Residents can participate through kebele Peace Committees, Peace Mothers committees, Youth Peace Ambassadors, and joint interfaith forums coordinated with the Bureau's Peace Values Building Directorate and local woreda offices.",
      },
      {
        id: "non-emergency-report",
        question: "How do I raise a non-emergency safety concern or written inquiry?",
        answer:
          "Non-emergency concerns and official correspondence may be delivered to Bureau headquarters in Harar during office hours (Monday–Friday, 8:30 AM – 5:30 PM EAT), raised with your local kebele focal office, or submitted online through the Contact page when the inquiry service is active.",
      },
      {
        id: "official-updates",
        question: "Where can I verify official announcements and public documents?",
        answer:
          "Check the Bureau's Announcements, Upcoming Events, News, and Publications sections on this portal, or follow the verified Harari Region Peace and Security Bureau and Harari Police Commission official Facebook pages.",
      },
    ],
    guidance: [
      {
        id: "urgent-safety",
        title: "Immediate Safety Incident",
        summary: "For active danger, fire, crime, or medical emergencies requiring rapid dispatch.",
        steps: [
          "Move to a safe location before placing a call.",
          "Dial 991 (Police), 939 (Fire & Disaster), or 907 (Ambulance).",
          "Share your kebele, landmark, and nature of the emergency clearly.",
        ],
      },
      {
        id: "neighborhood-dispute",
        title: "Neighborhood Conflict & Mediation",
        summary: "For early-stage community disagreements best addressed through peaceful dialogue.",
        steps: [
          "Notify your kebele Peace Committee or community elders.",
          "Request facilitation through the woreda peace-value focal specialist.",
          "Escalate unresolved legal or safety risks to Harari Police Commission.",
        ],
      },
      {
        id: "official-requests",
        title: "Written Inquiries & Programs",
        summary: "For civic organizations, faith leaders, schools, or citizens requesting collaboration.",
        steps: [
          "Prepare a brief written summary stating the topic and woreda location.",
          "Submit during office hours (Mon–Fri, 8:30 AM – 5:30 PM EAT) in Harar.",
          "Reference official notices in the Publications and Announcements archives.",
        ],
      },
    ],
  },
  om: {
    pageTitle: "Gaaffilee Yeroo Baay'ee Gaafataman & Qajeelfama Aanaa",
    subtitle:
      "Deebii ifaa gabaasa hatattamaa, tajaajila nagaa fi tasgabbii, qindoomina aanaa fi akkaataa jiraattonni Biiroo waliin hojjechuu danda'an.",
    faqEyebrow: "GAAFFILEE WALII GALAA",
    faqHeading: "Gaaffilee Jiraattotaa Yeroo Baay'ee Gaafataman",
    faqLead:
      "Qajeelfama ijoo toora bilbila hatattamaa, itti gaafatamummaa Biiroo, koreewwan nagaa hawaasaa fi sanadoota seera qabeessaa irratti.",
    guidanceEyebrow: "TAJAAJILA NAANNOO",
    guidanceHeading: "Qajeelfama Tajaajila Aanaa fi Gandaa",
    guidanceLead:
      "Akkaataa jiraattonni, jaarsoliin, dargaggoonnii fi koreewwan ollaa caasaa nagaa naannoo waliin kallattiin itti qindooman.",
    contactCtaTitle: "Gargaarsa Dabalataa Barbaadduu?",
    contactCtaDesc:
      "Gaaffii barreeffamaa Biiroof ergaa ykn haala hatattamaaf lakkoofsaalee bilbila hatattamaa biyyaalessaa mirkanaa'an ilaalaa.",
    contactBtn: "Fuula Quunnamtii & Hatattamaa Bani",
    searchBtn: "Marsariitii Barbaadi",
    faqs: [
      {
        id: "emergency-numbers",
        question: "Balaa hatattamaa Naannoo Hararii keessatti lakkoofsa kam irratti bilbilu?",
        answer:
          "Yeroodhuma sana lakkoofsaalee bilbila hatattamaa biyyaalessaa tolaa irratti bilbilaa: 991 (Poolisii), 939 (Ittisa Ibiddaa fi Balaa) fi 907 (Ambulaansii Fannoo Diimaa). Dhimmoota hatattamaa hin taaneef waajjira aanaa ykn gandaa dhihoo jirutti gabaasaa.",
      },
      {
        id: "bureau-mandate",
        question: "Gaheen Biiroo Nagaa fi Tasgabbii Naannoo Hararii maali?",
        answer:
          "Biiroon kun seera naannichaa bu'uura godhachuun ijaarsa nagaa, ittisa waldhabdee duraa, marii hawaasaa, bulchiinsa nageenya uummataa fi sirna akeekkachiisa duraa Naannoo Hararii keessatti qindeessa.",
      },
      {
        id: "responsible-orgs",
        question: "Qaamoleen seera kabachiisanii fi nageenya naannichaa eegan kam fa'i?",
        answer:
          "Hojii seera kabachiisaa fi nageenya naannichaa kallattiin kan raawwatan Komishinii Poolisii Naannoo Hararii fi Ejensii Milishaa Naannoo Hararii ta'anii Biiroo fi bulchiinsa naannoo waliin qindoominaan hojjetu.",
      },
      {
        id: "community-dialogue",
        question: "Jaarsoliin, haadholiin ykn dargaggoonni ijaarsa nagaa keessatti akkamiin hirmaatu?",
        answer:
          "Jiraattonni Koree Nagaa gandaa, Koree Haadholii Nagaa, Ambaasaaddaroota Nagaa Dargaggootaa fi waltajjiiwwan marii amantaalee Daayirektoreetii Ijaarsa Duudhaa Nagaa waliin qindaa'an keessatti hirmaachuu danda'u.",
      },
      {
        id: "non-emergency-report",
        question: "Gaaffii ykn yaada nageenyaa hatattamaa hin taane akkamiin dhiyeessa?",
        answer:
          "Gaaffii hatattamaa hin taane sa'aatii hojii idilee (Wiixata–Jimaata, 2:30 – 11:30) waajjira muummee Biiroo Harar keessatti, waajjira gandaa keessanitti ykn yeroo tajaajilli banaa ta'u fuula Quunnamtii marsariitii kanaan dhiyeessuu danda'u.",
      },
      {
        id: "official-updates",
        question: "Beeksisaalee fi sanadoota seera qabeessa eessatti mirkaneeffachuu danda'a?",
        answer:
          "Kutaa Beeksisaalee, Taateewwan Dhufan, Oduu fi Maxxansaalee marsariitii kanaa ilaalaa ykn fuulota Facebook ofiisaa Biiroo Nagaa fi Komishinii Poolisii Hararii hordofaa.",
      },
    ],
    guidance: [
      {
        id: "urgent-safety",
        title: "Balaa Nageenyaa Hatattamaa",
        summary: "Sodaa cimaa, ibidda, yakka ykn balaa fayyaa deeggarsa ariifataa barbaaduuf.",
        steps: [
          "Osooma hin bilbilin bakka nagaa qabutti siqaa.",
          "991 (Poolisii), 939 (Ibiddaa fi Balaa) ykn 907 (Ambulaansii) irratti bilbilaa.",
          "Ganda keessan, mallattoo iddoo fi gosa balaa ifatti himaa.",
        ],
      },
      {
        id: "neighborhood-dispute",
        title: "Waldhabdee Ollaa fi Araara",
        summary: "Waldhabdee hawaasaa sadarkaa jalqabaa irratti marii nagaatiin hiikamuu danda'uuf.",
        steps: [
          "Koree Nagaa gandaa ykn jaarsolii biyyaa beeksisaa.",
          "Ogeessa duudhaa nagaa aanaa irraa deeggarsa araaraa gaafadhaa.",
          "Sodaa seeraa ykn nageenyaa hin hiikamne Komishinii Poolisii Harariitti dabarsaa.",
        ],
      },
      {
        id: "official-requests",
        title: "Gaaffii Barreeffamaa & Sagantaalee",
        summary: "Dhaabbilee siivikii, abbootii amantaa, manneen barnootaa ykn jiraattota tumsa barbaadaniif.",
        steps: [
          "Cuunfaa barreeffamaa dhimmaa fi iddoo aanaa ibsu qopheessaa.",
          "Sa'aatii hojii (Wiixata–Jimaata, 2:30 – 11:30) Harar keessatti dhiyeessaa.",
          "Qajeelfamoota kuusaa Maxxansaalee fi Beeksisaalee ilaalaa.",
        ],
      },
    ],
  },
  am: {
    pageTitle: "ተደጋጋሚ ጥያቄዎችና የወረዳ መመሪያ",
    subtitle:
      "ስለ አስቸኳይ ጊዜ ጥሪዎች፣ የሰላምና ጸጥታ አገልግሎቶች፣ የወረዳ ቅንጅትና ነዋሪዎች ከቢሮው ጋር ስለሚሠሩበት መንገድ ግልጽ መልሶች።",
    faqEyebrow: "ተደጋጋሚ ጥያቄዎች",
    faqHeading: "የሕዝብ ተደጋጋሚ ጥያቄዎች",
    faqLead:
      "ስለ ደኅንነት ጥሪ መስመሮች፣ የቢሮው ኃላፊነት፣ የማኅበረሰብ ሰላም ኮሚቴዎችና ይፋዊ ሰነዶች ዋና ዋና መረጃዎች።",
    guidanceEyebrow: "የአካባቢ አገልግሎት",
    guidanceHeading: "የወረዳና ቀበሌ አገልግሎት መመሪያ",
    guidanceLead:
      "ነዋሪዎች፣ ሽማግሌዎች፣ ወጣቶችና የሰፈር ኮሚቴዎች ከአካባቢው የሰላምና ጸጥታ መዋቅር ጋር እንዴት በቀጥታ መቀናጀት እንደሚችሉ።",
    contactCtaTitle: "ተጨማሪ እርዳታ ይፈልጋሉ?",
    contactCtaDesc:
      "ለቢሮው የጽሑፍ ጥያቄ ያቅርቡ ወይም ለአስቸኳይ ጉዳዮች የተረጋገጡ ሀገር አቀፍ የአስቸኳይ ጊዜ ጥሪ ቁጥሮችን ይመልከቱ።",
    contactBtn: "የእውቂያና አስቸኳይ ገጽ ይክፈቱ",
    searchBtn: "ድረ-ገጹን ይፈልጉ",
    faqs: [
      {
        id: "emergency-numbers",
        question: "በሐረሪ ክልል አስቸኳይ አደጋ ሲያጋጥም በየትኞቹ ቁጥሮች መደወል አለብኝ?",
        answer:
          "ወዲያውኑ በኢትዮጵያ ነፃ ሀገር አቀፍ የአስቸኳይ ጊዜ ጥሪ ቁጥሮች ይደውሉ፦ 991 ለፖሊስ፣ 939 ለእሳትና አደጋ መከላከል እና 907 ለቀይ መስቀል አምቡላንስ። አስቸኳይ ላልሆኑ ጉዳዮች በአቅራቢያው ለሚገኝ የወረዳ ወይም ቀበሌ አስተዳደር ያሳውቁ።",
      },
      {
        id: "bureau-mandate",
        question: "የሐረሪ ክልል ሰላምና ጸጥታ ቢሮ ሚና ምንድን ነው?",
        answer:
          "ቢሮው በክልሉ ሕግ መሠረት የሰላም ግንባታን፣ ግጭትን አስቀድሞ መከላከልን፣ የማኅበረሰብ ውይይትን፣ የሕዝብ ደኅንነት አስተዳደርንና የቅድመ ማስጠንቀቂያ መረቦችን ያስተባብራል።",
      },
      {
        id: "responsible-orgs",
        question: "ለክልሉ ሰላምና ጸጥታ ቀጥታ ኃላፊነት ያላቸው የሕግ አስከባሪ ተቋማት እነማን ናቸው?",
        answer:
          "ቀጥተኛ የሕግ ማስከበርና የክልል ጸጥታ ሥራዎችን ከቢሮውና ከአካባቢ አስተዳደሮች ጋር በቅንጅት የሚፈጽሙት የሐረሪ ክልል ፖሊስ ኮሚሽንና የሐረሪ ክልል ሚሊሻ ኤጀንሲ ናቸው።",
      },
      {
        id: "community-dialogue",
        question: "የሀገር ሽማግሌዎች፣ እናቶች ወይም ወጣቶች በሰላም ግንባታ እንዴት መሳተፍ ይችላሉ?",
        answer:
          "ነዋሪዎች በቀበሌ ሰላም ኮሚቴዎች፣ በሰላም እናቶች ኮሚቴዎች፣ በወጣት ሰላም አምባሳደሮችና ከሰላም እሴት ግንባታ ዳይሬክቶሬት ጋር በሚዘጋጁ የሃይማኖት ተቋማት ውይይቶች መሳተፍ ይችላሉ።",
      },
      {
        id: "non-emergency-report",
        question: "አስቸኳይ ያልሆነ የደኅንነት ጉዳይ ወይም የጽሑፍ ጥያቄ እንዴት አቀርባለሁ?",
        answer:
          "በመደበኛ የሥራ ሰዓት (ሰኞ–ዓርብ ከጠዋቱ 2:30 – ከሰዓት 11:30) በሐረር በሚገኘው የቢሮው ዋና ጽ/ቤት፣ በቀበሌዎ ተጠሪ ቢሮ ወይም አገልግሎቱ ሲሠራ በእውቂያ ገጹ በኩል ማቅረብ ይችላሉ።",
      },
      {
        id: "official-updates",
        question: "ይፋዊ ማስታወቂያዎችንና ሰነዶችን የት ማረጋገጥ እችላለሁ?",
        answer:
          "በዚህ ድረ-ገጽ ላይ የማስታወቂያዎች፣ የመጪ መርሃግብሮች፣ የዜናዎችና የህትመቶች ክፍሎችን ይመልከቱ ወይም የተረጋገጡ የቢሮውንና የሐረሪ ፖሊስ ኮሚሽንን ይፋዊ የፌስቡክ ገጾች ይከተሉ።",
      },
    ],
    guidance: [
      {
        id: "urgent-safety",
        title: "አስቸኳይ የደኅንነት አደጋ",
        summary: "ፈጣን እርዳታ ለሚያስፈልጋቸው አደጋዎች፣ እሳት፣ ወንጀል ወይም የሕክምና ድንገተኛ ሁኔታዎች።",
        steps: [
          "ከመደወልዎ በፊት ወደ ደኅና ቦታ ይራቁ።",
          "991 (ፖሊስ)፣ 939 (እሳትና አደጋ) ወይም 907 (አምቡላንስ) ይደውሉ።",
          "ቀበሌዎን፣ የአካባቢውን ምልክትና የአደጋውን ዓይነት በግልጽ ይግለጹ።",
        ],
      },
      {
        id: "neighborhood-dispute",
        title: "የአካባቢ አለመግባባትና ሽምግልና",
        summary: "በሰላማዊ ውይይት ሊፈቱ ለሚችሉ የመጀመሪያ ደረጃ የማኅበረሰብ አለመግባባቶች።",
        steps: [
          "ለቀበሌው ሰላም ኮሚቴ ወይም ለሀገር ሽማግሌዎች ያሳውቁ።",
          "በወረዳው የሰላም እሴት ባለሙያ በኩል የማስታረቅ እገዛ ይጠይቁ።",
          "ያልተፈቱ የሕግ ወይም የጸጥታ ስጋቶችን ወደ ሐረሪ ፖሊስ ኮሚሽን ያቅርቡ።",
        ],
      },
      {
        id: "official-requests",
        title: "የጽሑፍ ጥያቄዎችና ትብብር",
        summary: "ትብብር ለሚጠይቁ የሲቪክ ተቋማት፣ የሃይማኖት መሪዎች፣ ትምህርት ቤቶችና ነዋሪዎች።",
        steps: [
          "ርዕሰ ጉዳዩንና ወረዳውን የሚገልጽ አጭር የጽሑፍ ማመልከቻ ያዘጋጁ።",
          "በሥራ ሰዓት (ሰኞ–ዓርብ 2:30 – 11:30) ሐረር በሚገኘው ጽ/ቤት ያቅርቡ።",
          "በህትመቶችና ማስታወቂያዎች ማኅደር ውስጥ ያሉ ይፋዊ መመሪያዎችን ይመልከቱ።",
        ],
      },
    ],
  },
};

export function getFaqCopy(lang: LanguageCode): FaqPageCopy {
  return FAQ_COPY[lang] || FAQ_COPY.en;
}
