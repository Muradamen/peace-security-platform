import type { LanguageCode } from "../types/cms";

export type CommitmentIconKey =
  | "shield-alert"
  | "bell-ring"
  | "messages-square"
  | "heart-handshake"
  | "users"
  | "building-2"
  | "megaphone"
  | "dove-check";

export interface CommitmentItem {
  icon: CommitmentIconKey;
  title: string;
  description: string;
}

export interface HeadMessageLocaleContent {
  lang: LanguageCode;
  tabLabel: string;
  eyebrow: string;
  pageTitle: string;
  heroSubtitle: string;
  breadcrumbLeadership: string;
  seoDescription: string;
  profileSection: {
    eyebrow: string;
    name: string;
    position: string;
    institution: string;
    officeLabel: string;
    regionLabel: string;
    photoAlt: string;
    introduction: string;
    placeholderNote: string;
    jumpToMessageCta: string;
  };
  selectorSection: {
    label: string;
    hint: string;
    activeStatusPrefix: string;
  };
  message: {
    heading: string;
    subtitle: string;
    salutation: string;
    openingParagraphs: string[];
    keyStatement: string;
    closingThanks: string;
    signOff: string;
    signatureTitle: string;
    signatureBureau: string;
    signatureRegion: string;
  };
  commitmentsSection: {
    eyebrow: string;
    heading: string;
    lead: string;
    disclaimer: string;
    items: CommitmentItem[];
  };
  ctaSection: {
    eyebrow: string;
    heading: string;
    description: string;
    peacebuildingBtn: string;
    contactBtn: string;
    homeBtn: string;
  };
  backToTopLabel: string;
}

export const BUREAU_HEAD_PORTRAIT = "/images/tofiq%20mohammed%20biro%20head.jpg";
export const BUREAU_HEAD_FALLBACK_PORTRAIT = "/images/tofiq_mohammed.jpeg";

export const HEAD_MESSAGE_CONTENT: Record<LanguageCode, HeadMessageLocaleContent> = {
  en: {
    lang: "en",
    tabLabel: "English",
    eyebrow: "HARARI REGION PEACE AND SECURITY BUREAU",
    pageTitle: "Message from the Head of the Bureau",
    heroSubtitle:
      "Our Commitment to Peace, Security, Unity and Sustainable Development.",
    breadcrumbLeadership: "Leadership",
    seoDescription:
      "Official three-language message from the Head of the Harari Region Peace and Security Bureau on peace, security, unity, and shared public responsibility.",
    profileSection: {
      eyebrow: "OFFICE OF THE BUREAU HEAD",
      name: "Tofiq Mohammed",
      position: "Head of the Harari Region Peace and Security Bureau",
      institution: "Harari Region Peace and Security Bureau",
      officeLabel: "Executive Leadership",
      regionLabel: "Harari Regional State, Ethiopia",
      photoAlt:
        "Official portrait of Tofiq Mohammed, Head of the Harari Region Peace and Security Bureau",
      introduction:
        "Guiding regional peacebuilding, proactive conflict prevention, accountable public security coordination, and inclusive community dialogue across the Harari People's Regional State.",
      placeholderNote:
        "Official leadership statement published for public transparency and citizen engagement.",
      jumpToMessageCta: "Read Full Message",
    },
    selectorSection: {
      label: "Select Message Language",
      hint: "Switch instantaneously between English, Afaan Oromoo, and Amharic.",
      activeStatusPrefix: "Currently displaying message in",
    },
    message: {
      heading: "MESSAGE FROM THE HEAD OF THE BUREAU",
      subtitle: "Harari Region Peace and Security Bureau",
      salutation: "Dear Citizens, Partners, and Visitors,",
      openingParagraphs: [
        "It is my great pleasure to welcome you to the official website of the Harari Region Peace and Security Bureau.",
        "Peace is the foundation of human dignity, social harmony, sustainable development, and prosperity. It is not merely the absence of conflict; it is the existence of mutual understanding, respect, justice, tolerance, trust, and shared responsibility among individuals and communities.",
        "The Harari Region is home to diverse communities, cultures, traditions, religions, and identities. This diversity is our strength and a valuable foundation for building a peaceful, inclusive, and united society. Preserving this heritage requires the active participation of every citizen, government institution, community organization, religious leader, traditional elder, youth, and women.",
        "The Harari Region Peace and Security Bureau is committed to strengthening sustainable peace and ensuring the safety and security of our communities. Our work focuses on preventing conflicts before they escalate, identifying potential sources of insecurity, strengthening early warning and early response mechanisms, facilitating dialogue and reconciliation, promoting peaceful coexistence, and coordinating with relevant government institutions and community stakeholders.",
        "We strongly believe that sustainable peace cannot be achieved through government efforts alone. It requires collective commitment, active public participation, respect for the rule of law, constructive dialogue, and cooperation among all sections of society. Traditional conflict-resolution mechanisms, the wisdom of community elders, religious institutions, youth participation, and women's contributions are essential pillars of our peacebuilding efforts.",
        "Our Bureau will continue working to strengthen public awareness, build a culture of peace, promote tolerance and mutual respect, enhance institutional coordination, and create an environment where every citizen can live safely, peacefully, and with dignity.",
        "I therefore call upon all residents of the Harari Region to take an active role in protecting peace, preventing conflict, resolving differences through dialogue, rejecting violence and misinformation, and strengthening our shared responsibility for the common good.",
      ],
      keyStatement:
        "Peace is our shared responsibility, our collective strength, and the foundation of our future. Let us work together to build a peaceful, secure, united, and prosperous Harari Region.",
      closingThanks:
        "Thank you for visiting our website and for your continued commitment to peace and security.",
      signOff: "With respect and commitment,",
      signatureTitle: "Head of the Bureau",
      signatureBureau: "Harari Region Peace and Security Bureau",
      signatureRegion: "Harari Regional State, Ethiopia",
    },
    commitmentsSection: {
      eyebrow: "LEADERSHIP PRIORITIES",
      heading: "Peacebuilding Commitments",
      lead:
        "Core institutional commitments expressed in the Bureau Head's message to safeguard peace, dignity, and community cohesion.",
      disclaimer:
        "Summarized directly from the commitments expressed in the Bureau Head's official message.",
      items: [
        {
          icon: "shield-alert",
          title: "Conflict Prevention",
          description:
            "Preventing conflicts before they escalate and identifying potential sources of insecurity early.",
        },
        {
          icon: "bell-ring",
          title: "Early Warning and Early Response",
          description:
            "Strengthening early warning and timely response mechanisms across woredas and communities.",
        },
        {
          icon: "messages-square",
          title: "Community Dialogue and Reconciliation",
          description:
            "Facilitating inclusive dialogue, reconciliation, and traditional conflict-resolution practices.",
        },
        {
          icon: "heart-handshake",
          title: "Peaceful Coexistence",
          description:
            "Promoting mutual understanding, respect, justice, and tolerance across diverse cultures and faiths.",
        },
        {
          icon: "users",
          title: "Social Cohesion and Unity",
          description:
            "Preserving Harari Region's diversity as a shared strength for an inclusive and united society.",
        },
        {
          icon: "building-2",
          title: "Institutional Coordination",
          description:
            "Coordinating closely with regional government institutions, elders, faith leaders, and stakeholders.",
        },
        {
          icon: "megaphone",
          title: "Public Participation",
          description:
            "Engaging citizens, youth, women, religious institutions, and community organizations in peacebuilding.",
        },
        {
          icon: "dove-check",
          title: "Sustainable Peace and Security",
          description:
            "Creating a safe environment where every resident can live peacefully, securely, and with dignity.",
        },
      ],
    },
    ctaSection: {
      eyebrow: "COLLECTIVE ACTION",
      heading: "Peace is Our Shared Responsibility",
      description:
        "Building sustainable peace requires the participation of every citizen, community, institution, youth, women, religious leader, and traditional elder.",
      peacebuildingBtn: "Explore Our Peacebuilding Activities",
      contactBtn: "Contact the Bureau",
      homeBtn: "Return to Homepage",
    },
    backToTopLabel: "Back to top",
  },
  om: {
    lang: "om",
    tabLabel: "Afaan Oromoo",
    eyebrow: "BIIROO NAGEENYAA FI TASGABBII NAANNOO HARARII",
    pageTitle: "Ergaa Itti Gaafatamaa Biiroo",
    heroSubtitle:
      "Kutannoo Keenya Nagaa, Tasgabbii, Tokkummaa fi Misooma Waaraaf.",
    breadcrumbLeadership: "Hoggansa",
    seoDescription:
      "Ergaa guutuu Itti Gaafatamaa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii afaan sadiin — nageenya, tasgabbii fi itti gaafatamummaa waliinii irratti.",
    profileSection: {
      eyebrow: "WAAJJIRA ITTI GAAFATAMAA BIIROO",
      name: "Tofiq Mohammed",
      position: "Itti Gaafatamaa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
      institution: "Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
      officeLabel: "Hoggansa Ol'aanaa",
      regionLabel: "Mootummaa Naannoo Hararii, Itoophiyaa",
      photoAlt:
        "Suuraa Tofiq Mohammed, Itti Gaafatamaa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
      introduction:
        "Ijaarsa nagaa naannichaa, ittisa walitti bu'iinsaa, qindoomina nageenya hawaasaa fi marii hawaasaa hirmaachisaa Mootummaa Naannoo Hararii keessatti hogganaa jiru.",
      placeholderNote:
        "Ergaan hoggansaa ofiisaa iftoomina uummataa fi hirmaannaa lammiileef maxxanfame.",
      jumpToMessageCta: "Ergaa Guutuu Dubbisaa",
    },
    selectorSection: {
      label: "Afaan Ergaa Filadhaa",
      hint: "Afaan Ingilizii, Afaan Oromoo fi Amaariffa gidduutti battalumatti jijjiiraa.",
      activeStatusPrefix: "Yeroo ammaa ergaan mul'achaa jiru:",
    },
    message: {
      heading: "ERGAAMAA GEGGEEFFAMAA ITTI GAAFATAMAA BIROO",
      subtitle: "Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
      salutation:
        "Kabajamtoota Jiraattota Naannoo Hararii, Hirmaattota, Michootaa fi Daawwattoota keenya,",
      openingParagraphs: [
        "Baga gara marsariitii ofiisaa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii nagaan dhuftan.",
        "Nageenyi bu'uura kabaja namoomaa, tokkummaa hawaasaa, misooma waaraa fi badhaadhinaati. Nageenyi jeequmsa dhabuu qofa osoo hin taane, hawaasa keessatti walhubannaan, walqixxummaan, haqummaan, obsi, walamantaa fi itti gaafatamummaan waliinii akka jiraatu gochuudha.",
        "Naannoon Hararii hawaasa saboota, aadaa, duudhaa, amantii fi eenyummaa garaagaraa qabuun kan ijaaramedha. Garaagarummaan kun humna keenyaafi bu'uura tokkummaa, waloomaa fi hawaasa nagaan waliin jiraatu ijaaruu keessatti qabeenya guddaadha. Qabeenya kana eeguun immoo hirmaannaa dammaqaa lammiilee, dhaabbilee mootummaa, jaarmiyaalee hawaasaa, abbootii amantaa, jaarsolii biyyaa, dargaggootaa fi dubartootaa hunda gaafata.",
        "Biiroon Nageenyaa fi Tasgabbii Naannoo Hararii nageenya waaraa cimsuu fi nageenya hawaasaa mirkaneessuuf kutannoo olaanaadhaan hojjechaa jira. Hojiiwwan keenya keessaa rakkooleen nageenyaa osoo hin babal'atin ittisuu, maddoota walitti bu'iinsaa adda baasuu, sirna akeekkachiisa duraa fi deebii ariifataa cimsuu, marii fi araara hawaasaa mijeessuu, waliin jireenya nagaa guddisuu, akkasumas dhaabbilee mootummaa fi qaamolee hawaasaa dhimmi ilaallatu waliin qindoominaan hojjechuun isa ijoodha.",
        "Nageenyi waaraan tattaaffii mootummaa qofaan galma gahuu akka hin dandeenye ni amanna. Hirmaannaa uummataa, itti gaafatamummaa waliinii, kabaja seeraa, marii ijaarsaa fi tumsa hawaasaa hunda barbaada. Sirnoonni aadaa araaraa fi furmaata walitti bu'iinsaa, muuxannoon jaarsolii biyyaa, dhaabbileen amantaa, hirmaannaan dargaggootaa fi gaheen dubartootaa bu'uura hojii ijaarsa nageenyaa keenyaati.",
        "Biiroon keenya hubannoo uummataa cimsuu, aadaa nageenyaa dagaagsuu, obsaafi walqixxummaa guddisuu, qindoomina dhaabbilee mootummaa fooyyessuu, akkasumas haala lammiileen hundi nagaan, tasgabbiin fi kabajaan jiraachuu danda'an uumuuf hojii isaa itti fufa.",
        "Kanaafuu, jiraattonni Naannoo Hararii hundi nageenya keenya eeguu, walitti bu'iinsa ittisuu, garaagarummaa mariidhaan furu, jeequmsaa fi odeeffannoo sobaa irraa of qusachuu, akkasumas faayidaa waliinii fi nageenya waaraa mirkaneessuuf gahee isaanii akka bahatan waamicha isiniif dhiyeessa.",
      ],
      keyStatement:
        "Nageenyi itti gaafatamummaa waliinii keenya, humna tokkummaa keenyaafi bu'uura egeree keenyaati. Naannoo Hararii nagaa, tasgabbaa'aa, tokkummaa qabuufi badhaadhaa ta'e ijaaruuf waliin haa hojjen nu.",
      closingThanks:
        "Marsariitii keenya daawwachuu keessaniif, akkasumas nageenyaafi tasgabbii keenyaaf deeggarsaafi kutannoo agarsiiftaniif galatoomaa.",
      signOff: "Kabajaa fi kutannoodhaan,",
      signatureTitle: "Itti Gaafatamaa Biiroo",
      signatureBureau: "Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
      signatureRegion: "Mootummaa Naannoo Hararii, Itoophiyaa",
    },
    commitmentsSection: {
      eyebrow: "XIYYEEFFANNOO HOGGANSAA",
      heading: "Kutannoo Ijaarsa Nagaa",
      lead:
        "Waadaa fi kallattiiwwan ijoo ergaa Itti Gaafatamaa Biiroo keessatti ibsaman.",
      disclaimer:
        "Ergaa ofiisaa Itti Gaafatamaa Biiroo keessaa kallattiin kan fudhatamedha.",
      items: [
        {
          icon: "shield-alert",
          title: "Ittisa Walitti Bu'iinsaa",
          description:
            "Rakkooleen nageenyaa osoo hin babal'atin ittisuu fi maddoota walitti bu'iinsaa adda baasuu.",
        },
        {
          icon: "bell-ring",
          title: "Akeekkachiisa Duraa fi Deebii Ariifataa",
          description:
            "Sirna akeekkachiisa duraa fi deebii ariifataa hawaasaa fi aanaalee keessatti cimsuu.",
        },
        {
          icon: "messages-square",
          title: "Marii Hawaasaa fi Araara",
          description:
            "Marii ijaarsaa, araaraa fi sirnoota aadaa furmaata walitti bu'iinsaa mijeessuu.",
        },
        {
          icon: "heart-handshake",
          title: "Waliin Jireenya Nagaa",
          description:
            "Walhubannaa, kabaja, haqummaa fi obsa hawaasaa fi amantaalee gidduutti guddisuu.",
        },
        {
          icon: "users",
          title: "Tokkummaa fi Walooma Hawaasaa",
          description:
            "Garaagarummaa aadaa fi eenyummaa humna tokkummaa fi nagaaf oolchuu.",
        },
        {
          icon: "building-2",
          title: "Qindoomina Dhaabbilee",
          description:
            "Dhaabbilee mootummaa, jaarsolii biyyaa fi abbootii amantaa waliin qindoominaan hojjechuu.",
        },
        {
          icon: "megaphone",
          title: "Hirmaannaa Uummataa",
          description:
            "Hirmaannaa dammaqaa lammiilee, dargaggootaa fi dubartootaa ijaarsa nagaa keessatti mirkaneessuu.",
        },
        {
          icon: "dove-check",
          title: "Nageenyaa fi Tasgabbii Waaraa",
          description:
            "Haala lammiileen hundi nagaan, tasgabbiin fi kabajaan jiraatan uumuu.",
        },
      ],
    },
    ctaSection: {
      eyebrow: "GAHEE WALIINII",
      heading: "Nageenyi Itti Gaafatamummaa Waliinii Keenya",
      description:
        "Nageenya waaraa ijaaruun hirmaannaa lammii hundaa, hawaasaa, dhaabbilee, dargaggootaa, dubartootaa, abbootii amantaa fi jaarsolii biyyaa barbaada.",
      peacebuildingBtn: "Hojiiwwan Ijaarsa Nagaa Ilaalaa",
      contactBtn: "Biiroo Qunnamaa",
      homeBtn: "Gara Fuula Duraatti Deebi'aa",
    },
    backToTopLabel: "Gara oliitti deebi'aa",
  },
  am: {
    lang: "am",
    tabLabel: "አማርኛ",
    eyebrow: "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ",
    pageTitle: "የቢሮ ኃላፊ መልዕክት",
    heroSubtitle:
      "ለሰላም፣ ለፀጥታ፣ ለአንድነትና ለዘላቂ ልማት ያለን ቁርጠኝነት።",
    breadcrumbLeadership: "አመራር",
    seoDescription:
      "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ ኃላፊ በሰላም፣ በፀጥታ፣ በአንድነትና በጋራ ኃላፊነት ዙሪያ ያስተላለፉት ሙሉ መልዕክት በሶስት ቋንቋዎች።",
    profileSection: {
      eyebrow: "የቢሮ ኃላፊ ጽሕፈት ቤት",
      name: "ቶፊቅ መሐመድ",
      position: "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ ኃላፊ",
      institution: "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ",
      officeLabel: "ከፍተኛ አመራር",
      regionLabel: "የሐረሪ ክልላዊ መንግሥት፣ ኢትዮጵያ",
      photoAlt: "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ ኃላፊ ቶፊቅ መሐመድ ይፋዊ ፎቶ",
      introduction:
        "በሐረሪ ክልላዊ መንግሥት የሰላም ግንባታን፣ ቀደምት የግጭት መከላከልን፣ ተጠያቂነት ያለውን የፀጥታ ቅንጅትና አካታች የማኅበረሰብ ውይይትን በመምራት ላይ።",
      placeholderNote:
        "ለሕዝብ ግልጽነትና ለዜጎች ተሳትፎ የቀረበ ይፋዊ የአመራር መልዕክት።",
      jumpToMessageCta: "ሙሉ መልዕክቱን ያንብቡ",
    },
    selectorSection: {
      label: "የመልዕክቱን ቋንቋ ይምረጡ",
      hint: "በእንግሊዝኛ፣ በአፋን ኦሮሞ እና በአማርኛ መካከል በቀጥታ ይቀይሩ።",
      activeStatusPrefix: "በአሁኑ ጊዜ የቀረበው ቋንቋ፡",
    },
    message: {
      heading: "የቢሮ ኃላፊ መልዕክት",
      subtitle: "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ",
      salutation: "የተከበራችሁ የሐረሪ ክልል ነዋሪዎች፣ አጋሮቻችንና የድረ-ገጻችን ጎብኚዎች፣",
      openingParagraphs: [
        "ወደ ሐረሪ ክልል ሰላምና ፀጥታ ቢሮ ይፋዊ ድረ-ገጽ በደህና መጡ!",
        "ሰላም የሰው ልጅ ክብር፣ የማህበራዊ አንድነት፣ የዘላቂ ልማትና የብልፅግና መሠረት ነው። ሰላም ግጭት አለመኖር ብቻ ሳይሆን በሰዎችና በማህበረሰቦች መካከል መግባባት፣ መከባበር፣ ፍትሕ፣ መቻቻል፣ መተማመንና የጋራ ኃላፊነት መኖር ማለት ነው።",
        "የሐረሪ ክልል የተለያዩ ማህበረሰቦችን፣ ባህሎችን፣ ወጎችን፣ ሃይማኖቶችንና ማንነቶችን ያቀፈ ክልል ነው። ይህ ብዝሃነት የጋራ ጥንካሬያችንና በሰላም፣ በአንድነትና በመቻቻል የሚኖር ማህበረሰብ ለመገንባት ያለን ትልቅ ሀብት ነው። ይህንን እሴት ለማስጠበቅ የሁሉም ዜጎች፣ የመንግሥት ተቋማት፣ የማህበረሰብ አደረጃጀቶች፣ የሃይማኖት መሪዎች፣ የሽማግሌዎች፣ የወጣቶችና የሴቶች ንቁ ተሳትፎ ያስፈልጋል።",
        "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ ዘላቂ ሰላምን ለማጠናከርና የማህበረሰቡን ደህንነት ለማረጋገጥ በቁርጠኝነት እየሠራ ይገኛል። የቢሮው ዋና ትኩረት ግጭቶች ከመባባሳቸው በፊት መከላከል፣ ሊያጋጥሙ የሚችሉ የፀጥታ ችግሮችን ቀድሞ መለየት፣ የቅድመ ማስጠንቀቂያና ፈጣን ምላሽ ሥርዓቶችን ማጠናከር፣ የማህበረሰብ ውይይትና እርቅን ማመቻቸት፣ ሰላማዊ አብሮ መኖርን ማበረታታት እና ከሚመለከታቸው የመንግሥት ተቋማትና የማህበረሰብ አካላት ጋር በቅንጅት መሥራት ነው።",
        "ዘላቂ ሰላም በመንግሥት ጥረት ብቻ ሊረጋገጥ እንደማይችል እናምናለን። የሁሉንም ዜጎች ተሳትፎ፣ የጋራ ኃላፊነት፣ ሕግን ማክበር፣ ገንቢ ውይይትና የማህበረሰቡን ትብብር ይጠይቃል። ባህላዊ የግጭት አፈታት ሥርዓቶች፣ የሽማግሌዎች ጥበብ፣ የሃይማኖት ተቋማት ሚና፣ የወጣቶች ተሳትፎና የሴቶች አስተዋፅኦ ለሰላም ግንባታ ወሳኝ መሠረቶች ናቸው።",
        "ቢሮው የህዝብ ግንዛቤን በማሳደግ፣ የሰላም ባህልን በማጎልበት፣ መቻቻልንና መከባበርን በማበረታታት፣ የተቋማትን ቅንጅት በማጠናከር እና ሁሉም ዜጎች በደህንነት፣ በሰላምና በክብር መኖር የሚችሉበትን ሁኔታ ለመፍጠር ያለውን ጥረት ያጠናክራል።",
        "በመሆኑም ሁሉም የሐረሪ ክልል ነዋሪዎች ሰላማችንን በመጠበቅ፣ ግጭቶችን በመከላከል፣ ልዩነቶችን በውይይት በመፍታት፣ ከዓመፅና ከሐሰተኛ መረጃ በመራቅ እንዲሁም ለጋራ ጥቅምና ለዘላቂ ሰላም የድርሻቸውን እንዲወጡ ጥሪዬን አቀርባለሁ።",
      ],
      keyStatement:
        "ሰላም የጋራ ኃላፊነታችን፣ የአንድነታችን ጥንካሬና የወደፊታችን መሠረት ነው። ሰላማዊ፣ ደህንነቱ የተጠበቀ፣ አንድነቱ የጸናና የበለፀገ የሐረሪ ክልል ለመገንባት በጋራ እንሥራ!",
      closingThanks:
        "ድረ-ገጻችንን ስለጎበኛችሁና ለሰላምና ለፀጥታ የምታደርጉትን ቀጣይ ድጋፍና ቁርጠኝነት እናመሰግናለን።",
      signOff: "ከአክብሮትና ከቁርጠኝነት ጋር፣",
      signatureTitle: "የቢሮ ኃላፊ",
      signatureBureau: "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ",
      signatureRegion: "የሐረሪ ክልላዊ መንግሥት፣ ኢትዮጵያ",
    },
    commitmentsSection: {
      eyebrow: "የአመራር ትኩረት አቅጣጫዎች",
      heading: "የሰላም ግንባታ ቁርጠኝነት",
      lead:
        "በቢሮው ኃላፊ መልዕክት የተገለጹ ዋና ዋና የሰላምና የፀጥታ ቁርጠኝነቶች።",
      disclaimer:
        "በቢሮ ኃላፊው ይፋዊ መልዕክት ከተገለጹት ቁርጠኝነቶች የተጠቃለለ።",
      items: [
        {
          icon: "shield-alert",
          title: "ግጭት መከላከል",
          description:
            "ግጭቶች ከመባባሳቸው በፊት መከላከልና የፀጥታ ሥጋቶችን ቀድሞ መለየት።",
        },
        {
          icon: "bell-ring",
          title: "ቅድመ ማስጠንቀቂያና ፈጣን ምላሽ",
          description:
            "በየደረጃው የቅድመ ማስጠንቀቂያና ፈጣን ምላሽ ሥርዓቶችን ማጠናከር።",
        },
        {
          icon: "messages-square",
          title: "የማኅበረሰብ ውይይትና እርቅ",
          description:
            "ገንቢ ውይይትን፣ እርቅንና ባህላዊ የግጭት አፈታት ሥርዓቶችን ማመቻቸት።",
        },
        {
          icon: "heart-handshake",
          title: "ሰላማዊ አብሮ መኖር",
          description:
            "በተለያዩ ባህሎችና እምነቶች መካከል መከባበርን፣ ፍትሕንና መቻቻልን ማሳደግ።",
        },
        {
          icon: "users",
          title: "ማኅበራዊ ትስስርና አንድነት",
          description:
            "የሐረሪ ክልልን ብዝኃነት ለአንድነትና ለአካታች ማኅበረሰብ ግንባታ መጠቀም።",
        },
        {
          icon: "building-2",
          title: "ተቋማዊ ቅንጅት",
          description:
            "ከመንግሥት ተቋማት፣ ከሃይማኖት አባቶች፣ ከሽማግሌዎችና ከባለድርሻዎች ጋር በቅንጅት መሥራት።",
        },
        {
          icon: "megaphone",
          title: "የሕዝብ ተሳትፎ",
          description:
            "የዜጎችን፣ የወጣቶችን፣ የሴቶችንና የማኅበረሰብ አደረጃጀቶችን ተሳትፎ ማጎልበት።",
        },
        {
          icon: "dove-check",
          title: "ዘላቂ ሰላምና ፀጥታ",
          description:
            "ሁሉም ዜጋ በደኅንነት፣ በሰላምና በክብር የሚኖርበትን ሁኔታ መፍጠር።",
        },
      ],
    },
    ctaSection: {
      eyebrow: "የጋራ ኃላፊነት",
      heading: "ሰላም የጋራ ኃላፊነታችን ነው",
      description:
        "ዘላቂ ሰላም መገንባት የእያንዳንዱ ዜጋ፣ ማኅበረሰብ፣ ተቋም፣ ወጣት፣ ሴቶች፣ የሃይማኖት መሪዎችና የአገር ሽማግሌዎችን ተሳትፎ ይጠይቃል።",
      peacebuildingBtn: "የሰላም ግንባታ ተግባራትን ይመልከቱ",
      contactBtn: "ቢሮውን ያነጋግሩ",
      homeBtn: "ወደ መነሻ ገጽ ይመለሱ",
    },
    backToTopLabel: "ወደ ላይ ይመለሱ",
  },
};
