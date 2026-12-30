import type { LanguageCode } from "../types/cms";

export interface LeadershipImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  position: string;
  level: "regional" | "bureau-head" | "bureau-vice-head";
  tierLabel: string;
  images: LeadershipImage[];
  biography?: string;
  portfolio?: string;
  isUnpublishedProfile?: boolean;
  unpublishedNote?: string;
  order: number;
}

export interface LeadershipCommitmentPillar {
  code: string;
  title: string;
  description: string;
}

export interface LeadershipPageLocaleContent {
  lang: LanguageCode;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  pageTitle: string;
  subtitle: string;
  introLabel: string;
  introParagraphs: string[];
  hierarchyNavLabel: string;
  hierarchySteps: Array<{
    code: string;
    label: string;
    href: string;
  }>;
  regionalSection: {
    eyebrow: string;
    heading: string;
    lead: string;
  };
  bureauHeadSection: {
    eyebrow: string;
    heading: string;
    lead: string;
    readMessageLabel: string;
  };
  viceHeadsSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  commitmentSection: {
    eyebrow: string;
    heading: string;
    lead: string;
    pillars: LeadershipCommitmentPillar[];
    links: Array<{
      label: string;
      path: string;
    }>;
  };
  sliderLabels: {
    carouselSuffix: string;
    prevLabel: string;
    nextLabel: string;
    dotLabelPrefix: string;
    slideOfSeparator: string;
    portraitFallbackNote: string;
    portfolioLabel: string;
  };
  members: LeadershipMember[];
}

export const BUREAU_EMBLEM_FALLBACK = "/images/bureau-emblem.jpeg";

export const LEADERSHIP_PAGE_DATA: Record<LanguageCode, LeadershipPageLocaleContent> = {
  en: {
    lang: "en",
    seoTitle: "Leadership",
    seoDescription:
      "Institutional leadership hierarchy of the Harari Region Peace and Security Bureau, uniting Regional Executive Leadership, the Bureau Head, and four Bureau Vice Heads.",
    eyebrow: "HARARI REGION PEACE AND SECURITY BUREAU",
    pageTitle: "Leadership",
    subtitle: "Committed Leadership for Peace, Security, Unity and Sustainable Development.",
    introLabel: "INSTITUTIONAL LEADERSHIP",
    introParagraphs: [
      "The Harari Region Peace and Security Bureau works in coordination with regional leadership, government institutions, and community stakeholders to strengthen peace, prevent conflicts, promote peaceful coexistence, and ensure a secure environment for all citizens.",
      "Our leadership team is committed to institutional responsibility, effective coordination, public participation, and sustainable peacebuilding across the Harari Region.",
    ],
    hierarchyNavLabel: "Leadership structure tiers",
    hierarchySteps: [
      { code: "01", label: "Regional Executive Leadership", href: "#regional-leadership" },
      { code: "02", label: "Bureau Leadership", href: "#bureau-leadership" },
      { code: "03", label: "Vice Heads of the Bureau", href: "#vice-heads" },
    ],
    regionalSection: {
      eyebrow: "LEVEL 1 · REGIONAL EXECUTIVE AUTHORITY",
      heading: "Regional Executive Leadership",
      lead: "Highest executive leadership of the Harari People's Regional State guiding regional stability, constitutional governance, and public service.",
    },
    bureauHeadSection: {
      eyebrow: "LEVEL 2 · OFFICE OF THE BUREAU HEAD",
      heading: "Bureau Leadership",
      lead: "Executive stewardship of the Harari Region Peace and Security Bureau across conflict prevention, public safety coordination, and community peacebuilding.",
      readMessageLabel: "Read Full Message",
    },
    viceHeadsSection: {
      eyebrow: "LEVEL 3 · OPERATIONAL & SECTOR LEADERSHIP",
      heading: "Vice Heads of the Bureau",
      subtitle:
        "Supporting institutional leadership, coordination, and the implementation of the Bureau's peace and security responsibilities.",
    },
    commitmentSection: {
      eyebrow: "INSTITUTIONAL MANDATE",
      heading: "Our Shared Commitment to Peace and Security",
      lead: "Every tier of regional and Bureau leadership works in principled coordination to safeguard public dignity, rule of law, and lasting community harmony across Harari Region.",
      pillars: [
        {
          code: "01",
          title: "Institutional Accountability",
          description:
            "Delivering transparent public administration aligned with constitutional standards and citizen trust.",
        },
        {
          code: "02",
          title: "Conflict Prevention & Dialogue",
          description:
            "Strengthening early warning systems, community mediation, and peaceful dispute resolution across woredas.",
        },
        {
          code: "03",
          title: "Inter-Agency Coordination",
          description:
            "Uniting regional bureaus, security institutions, traditional elders, and religious leaders around shared stability.",
        },
        {
          code: "04",
          title: "Citizen-Centered Service",
          description:
            "Empowering neighborhoods, youth, and women to uphold peace as a collective regional responsibility.",
        },
      ],
      links: [
        { label: "Message from the Bureau Head", path: "/message-from-head" },
        { label: "Organizational Structure", path: "/structure" },
        { label: "About the Bureau", path: "/about" },
        { label: "Contact Us", path: "/contact" },
      ],
    },
    sliderLabels: {
      carouselSuffix: "official portrait gallery",
      prevLabel: "Previous photograph",
      nextLabel: "Next photograph",
      dotLabelPrefix: "View photograph",
      slideOfSeparator: "of",
      portraitFallbackNote: "Official Bureau Emblem",
      portfolioLabel: "Portfolio",
    },
    members: [
      {
        id: "regional-president",
        name: "H.E. Ordin Bedri",
        position: "President, Harari People's Regional State",
        level: "regional",
        tierLabel: "Regional Executive Leadership",
        order: 1,
        images: [
          {
            src: "/images/ordin%20bedri%20presient%20of%20harari%20regioanl%20state.jpg",
            alt: "Official portrait of H.E. Ordin Bedri, President, Harari People's Regional State, seated beside the Ethiopian and Harari flags",
            caption: "H.E. Ordin Bedri — President, Harari People's Regional State",
          },
        ],
      },
      {
        id: "regional-vice-president",
        name: "H.E. Roza Umar",
        position: "Vice President, Harari People's Regional State; Head, Agriculture Development Bureau",
        level: "regional",
        tierLabel: "Regional Executive Leadership",
        order: 2,
        images: [
          {
            src: "/images/roza%20umar%20vice%20presdient.jpeg",
            alt: "Official portrait of H.E. Roza Umar, Vice President, Harari People's Regional State and Head, Agriculture Development Bureau, seated before the regional flags",
            caption: "H.E. Roza Umar — Vice President, Harari People's Regional State",
          },
        ],
      },
      {
        id: "harari-prosperity-party-head",
        name: "Getu Weyessa",
        position: "Head, Harari Prosperity Party Branch Office",
        level: "regional",
        tierLabel: "Regional Executive Leadership",
        order: 3,
        images: [
          {
            src: "/images/getu%20wayyes.jpeg",
            alt: "Official portrait of Getu Weyessa, Head, Harari Prosperity Party Branch Office, seated beside the Ethiopian and Prosperity Party flags",
            caption: "Getu Weyessa — Head, Harari Prosperity Party Branch Office",
          },
        ],
      },
      {
        id: "bureau-head",
        name: "Tofiq Mohammed",
        position: "Head of the Harari Region Peace and Security Bureau",
        level: "bureau-head",
        tierLabel: "Office of the Bureau Head",
        order: 1,
        biography:
          "Leading regional peacebuilding, proactive conflict prevention, accountable public security coordination, and inclusive community dialogue in partnership with regional executive leadership, security institutions, religious leaders, and elders across the Harari People's Regional State.",
        images: [
          {
            src: "/images/tofiq%20mohammed%20biro%20head.jpg",
            alt: "Official portrait of Tofiq Mohammed, Head of the Harari Region Peace and Security Bureau",
            caption: "Tofiq Mohammed — Head of the Peace and Security Bureau",
          },
        ],
      },
      {
        id: "bureau-vice-head-1",
        name: "Nasri Zakaruya",
        position: "Vice Head, Harari Region Peace and Security Bureau",
        level: "bureau-vice-head",
        tierLabel: "Bureau Vice Head · 01",
        order: 1,
        images: [
          {
            src: "/images/nasri%20zakaruya%20vicehead.jpeg",
            alt: "Official portrait of Nasri Zakaruya, Vice Head of the Harari Region Peace and Security Bureau",
            caption: "Nasri Zakaruya — Bureau Vice Head",
          },
        ],
      },
      {
        id: "bureau-vice-head-2",
        name: "Kamal Shamasu",
        position: "Vice Head, Harari Region Peace and Security Bureau",
        portfolio: "Militia Office Leadership",
        level: "bureau-vice-head",
        tierLabel: "Bureau Vice Head · 02",
        order: 2,
        images: [
          {
            src: "/images/kamal%20shmasu.jpg",
            alt: "Official portrait of Kamal Shamasu, Vice Head and Head of Militia Office at the Harari Region Peace and Security Bureau",
            caption: "Kamal Shamasu — Bureau Vice Head",
          },
        ],
      },
      {
        id: "bureau-vice-head-3",
        name: "Bureau Vice Head",
        position: "Office of the Vice Head, Harari Region Peace and Security Bureau",
        level: "bureau-vice-head",
        tierLabel: "Bureau Vice Head · 03",
        order: 3,
        isUnpublishedProfile: true,
        unpublishedNote:
          "Official portrait and biographical details are updated through verified Bureau records.",
        images: [],
      },
      {
        id: "bureau-vice-head-4",
        name: "Bureau Vice Head",
        position: "Office of the Vice Head, Harari Region Peace and Security Bureau",
        level: "bureau-vice-head",
        tierLabel: "Bureau Vice Head · 04",
        order: 4,
        isUnpublishedProfile: true,
        unpublishedNote:
          "Official portrait and biographical details are updated through verified Bureau records.",
        images: [],
      },
    ],
  },
  om: {
    lang: "om",
    seoTitle: "Hoggansa",
    seoDescription:
      "Caasaa hoggansa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii — Hoggansa Ol'aanaa Naannoo, Hogganaa Biiroo fi Itti Aantota Hogganaa Biiroo Afur.",
    eyebrow: "BIIROO NAGEENYAA FI TASGABBII NAANNOO HARARII",
    pageTitle: "Hoggansa",
    subtitle: "Hoggansa Kutannoo Qabu Nagaa, Tasgabbii, Tokkummaa fi Misooma Waaraaf.",
    introLabel: "HOGGANSA DHAABBATA",
    introParagraphs: [
      "Biiroon Nageenyaa fi Tasgabbii Naannoo Hararii hoggansa naannoo, dhaabbilee mootummaa fi qooda fudhattoota hawaasaa waliin qindoominaan hojjechuun nagaa cimsuu, walitti bu'iinsa ittisuu, waliin jireenya nagaa guddisuu fi naannoo tasgabbaa'aa lammiilee hundaaf mirkaneessuuf hojjeta.",
      "Gareen hoggansa keenyaa itti gaafatamummaa dhaabbataa, qindoomina bu'a qabeessa, hirmaannaa uummataa fi ijaarsa nagaa waaraa Naannoo Hararii keessatti mirkaneessuuf kutannoodhaan hojjeta.",
    ],
    hierarchyNavLabel: "Sadarkaawwan caasaa hoggansaa",
    hierarchySteps: [
      { code: "01", label: "Hoggansa Ol'aanaa Naannoo", href: "#regional-leadership" },
      { code: "02", label: "Hoggansa Biiroo", href: "#bureau-leadership" },
      { code: "03", label: "Itti Aantota Hogganaa Biiroo", href: "#vice-heads" },
    ],
    regionalSection: {
      eyebrow: "SADARKAA 1 · AANGOO RAAWWACHIISA NAANNOO",
      heading: "Hoggansa Ol'aanaa Naannoo",
      lead: "Hoggansa olaanaa Mootummaa Naannoo Hararii kan tasgabbii naannoo, bulchiinsa heera mootummaa fi tajaajila uummataa qajeelchu.",
    },
    bureauHeadSection: {
      eyebrow: "SADARKAA 2 · WAAJJIRA HOGGANAA BIIROO",
      heading: "Hoggansa Biiroo",
      lead: "Hoggansa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii ittisa walitti bu'iinsaa, qindoomina nageenya uummataa fi ijaarsa nagaa hawaasaa irratti.",
      readMessageLabel: "Ergaa Guutuu Dubbisaa",
    },
    viceHeadsSection: {
      eyebrow: "SADARKAA 3 · HOGGANSA HOJII FI DAMEEWWANII",
      heading: "Itti Aantota Hogganaa Biiroo",
      subtitle:
        "Hoggansa dhaabbataa, qindoominaa fi raawwii itti gaafatamummaa nagaa fi tasgabbii Biiroo deeggaruu.",
    },
    commitmentSection: {
      eyebrow: "AANGOO DHAABBATA",
      heading: "Kutannoo Waliinii Keenya Nagaa fi Tasgabbiif",
      lead: "Sadarkaan hoggansa naannoo fi Biiroo hundi kabaja uummataa, ol'aantummaa seeraa fi tokkummaa hawaasaa eegsisuuf qindoominaan hojjeta.",
      pillars: [
        {
          code: "01",
          title: "Gaafatamummaa Dhaabbataa",
          description:
            "Bulchiinsa mootummaa iftoomina qabuu fi ulaagaa heera mootummaatiin amantaa uummataa cimsuu.",
        },
        {
          code: "02",
          title: "Ittisa Walitti Bu'iinsaa fi Marii",
          description:
            "Sirna akeekkachiisa duraa, araara hawaasaa fi hiikkaa wal dhabdee karaa nagaa aanaalee keessatti cimsuu.",
        },
        {
          code: "03",
          title: "Qindoomina Dhaabbilee",
          description:
            "Biiroolee naannoo, qaamolee nageenyaa, jaarsolii biyyaa fi abbootii amantaa tasgabbii waliiniif walitti qindeessuu.",
        },
        {
          code: "04",
          title: "Tajaajila Lammii Bu'uureffate",
          description:
            "Hawaasa, dargaggootaa fi dubartoota nageenya naannichaa eegsisuu keessatti abbummaa qabaachuu isaanii cimsuu.",
        },
      ],
      links: [
        { label: "Ergaa Hogganaa Biiroo", path: "/message-from-head" },
        { label: "Caasaa Dhaabbataa", path: "/structure" },
        { label: "Waa'ee Biiroo", path: "/about" },
        { label: "Nu Qunnamaa", path: "/contact" },
      ],
    },
    sliderLabels: {
      carouselSuffix: "galmee suuraa ofiisaa",
      prevLabel: "Suuraa duraa",
      nextLabel: "Suuraa itti aanu",
      dotLabelPrefix: "Suuraa ilaali",
      slideOfSeparator: "irraa",
      portraitFallbackNote: "Mallattoo Biiroo Seera Qabeessa",
      portfolioLabel: "Damee Hojii",
    },
    members: [
      {
        id: "regional-president",
        name: "Kabajamoo Obbo Ordin Bedri",
        position: "Pireezidaantii, Mootummaa Naannoo Hararii",
        level: "regional",
        tierLabel: "Hoggansa Ol'aanaa Naannoo",
        order: 1,
        images: [
          {
            src: "/images/ordin%20bedri%20presient%20of%20harari%20regioanl%20state.jpg",
            alt: "Suuraa Kabajamoo Obbo Ordin Bedri, Pireezidaantii Mootummaa Naannoo Hararii",
            caption: "Kabajamoo Obbo Ordin Bedri — Pireezidaantii Mootummaa Naannoo Hararii",
          },
        ],
      },
      {
        id: "regional-vice-president",
        name: "Kabajamtuu Aadde Roza Umar",
        position: "Itti Aantuu Pireezidaantii, Mootummaa Naannoo Hararii; Hogganaa Biiroo Misooma Qonnaa",
        level: "regional",
        tierLabel: "Hoggansa Ol'aanaa Naannoo",
        order: 2,
        images: [
          {
            src: "/images/roza%20umar%20vice%20presdient.jpeg",
            alt: "Suuraa Kabajamtuu Aadde Roza Umar, Itti Aantuu Pireezidaantii Mootummaa Naannoo Hararii fi Hogganaa Biiroo Misooma Qonnaa",
            caption: "Kabajamtuu Aadde Roza Umar — Itti Aantuu Pireezidaantii Naannoo Hararii",
          },
        ],
      },
      {
        id: "harari-prosperity-party-head",
        name: "Getu Weyessa",
        position: "Hogganaa Waajjira Damee Paartii Badhaadhinaa Naannoo Hararii",
        level: "regional",
        tierLabel: "Hoggansa Ol'aanaa Naannoo",
        order: 3,
        images: [
          {
            src: "/images/getu%20wayyes.jpeg",
            alt: "Suuraa Getu Weyessa, Hogganaa Waajjira Damee Paartii Badhaadhinaa Naannoo Hararii",
            caption: "Getu Weyessa — Hogganaa Waajjira Damee Paartii Badhaadhinaa Naannoo Hararii",
          },
        ],
      },
      {
        id: "bureau-head",
        name: "Tofiq Mohammed",
        position: "Hogganaa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
        level: "bureau-head",
        tierLabel: "Waajjira Hogganaa Biiroo",
        order: 1,
        biography:
          "Ijaarsa nagaa naannichaa, ittisa walitti bu'iinsaa, qindoomina nageenya uummataa fi marii hawaasaa hirmaachisaa hoggansa naannoo, qaamolee nageenyaa, abbootii amantaa fi jaarsolii biyyaa waliin qindoominaan hogganaa jiru.",
        images: [
          {
            src: "/images/tofiq%20mohammed%20biro%20head.jpg",
            alt: "Suuraa Tofiq Mohammed, Hogganaa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
            caption: "Tofiq Mohammed — Hogganaa Biiroo Nageenyaa fi Tasgabbii",
          },
        ],
      },
      {
        id: "bureau-vice-head-1",
        name: "Nasri Zakaruya",
        position: "Itti Aanaa Hogganaa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
        level: "bureau-vice-head",
        tierLabel: "Itti Aanaa Hogganaa · 01",
        order: 1,
        images: [
          {
            src: "/images/nasri%20zakaruya%20vicehead.jpeg",
            alt: "Suuraa Nasri Zakaruya, Itti Aanaa Hogganaa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
            caption: "Nasri Zakaruya — Itti Aanaa Hogganaa Biiroo",
          },
        ],
      },
      {
        id: "bureau-vice-head-2",
        name: "Kamal Shamasu",
        position: "Itti Aanaa Hogganaa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
        portfolio: "Hogganaa Waajjira Milishaa",
        level: "bureau-vice-head",
        tierLabel: "Itti Aanaa Hogganaa · 02",
        order: 2,
        images: [
          {
            src: "/images/kamal%20shmasu.jpg",
            alt: "Suuraa Kamal Shamasu, Itti Aanaa Hogganaa Biiroo fi Hogganaa Waajjira Milishaa",
            caption: "Kamal Shamasu — Itti Aanaa Hogganaa Biiroo",
          },
        ],
      },
      {
        id: "bureau-vice-head-3",
        name: "Itti Aanaa Hogganaa Biiroo",
        position: "Waajjira Itti Aanaa Hogganaa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
        level: "bureau-vice-head",
        tierLabel: "Itti Aanaa Hogganaa · 03",
        order: 3,
        isUnpublishedProfile: true,
        unpublishedNote:
          "Suuraan seera qabeessaa fi odeeffannoon piroofaayilii galmee Biiroo mirkanaa'een haaromfama.",
        images: [],
      },
      {
        id: "bureau-vice-head-4",
        name: "Itti Aanaa Hogganaa Biiroo",
        position: "Waajjira Itti Aanaa Hogganaa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
        level: "bureau-vice-head",
        tierLabel: "Itti Aanaa Hogganaa · 04",
        order: 4,
        isUnpublishedProfile: true,
        unpublishedNote:
          "Suuraan seera qabeessaa fi odeeffannoon piroofaayilii galmee Biiroo mirkanaa'een haaromfama.",
        images: [],
      },
    ],
  },
  am: {
    lang: "am",
    seoTitle: "አመራር",
    seoDescription:
      "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ የአመራር መዋቅር — የክልል ከፍተኛ አመራር፣ የቢሮ ኃላፊና አራቱ የቢሮው ምክትል ኃላፊዎች።",
    eyebrow: "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ",
    pageTitle: "አመራር",
    subtitle: "ለሰላም፣ ለፀጥታ፣ ለአንድነትና ለዘላቂ ልማት ቁርጠኛ የሆነ አመራር።",
    introLabel: "ተቋማዊ አመራር",
    introParagraphs: [
      "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ ሰላምን ለማጠናከር፣ ግጭቶችን ለመከላከል፣ ሰላማዊ አብሮ መኖርን ለማጎልበትና ለሁሉም ዜጎች ደኅንነቱ የተጠበቀ አካባቢን ለማረጋገጥ ከክልል አመራር፣ ከመንግሥት ተቋማትና ከማኅበረሰብ ባለድርሻ አካላት ጋር በቅንጅት ይሠራል።",
      "የአመራር ቡድናችን በሐረሪ ክልል ውስጥ ተቋማዊ ኃላፊነትን፣ ውጤታማ ቅንጅትን፣ የሕዝብ ተሳትፎንና ዘላቂ የሰላም ግንባታን ለማረጋገጥ ቁርጠኛ ነው።",
    ],
    hierarchyNavLabel: "የአመራር እርከኖች",
    hierarchySteps: [
      { code: "01", label: "የክልል ከፍተኛ አመራር", href: "#regional-leadership" },
      { code: "02", label: "የቢሮው አመራር", href: "#bureau-leadership" },
      { code: "03", label: "የቢሮው ምክትል ኃላፊዎች", href: "#vice-heads" },
    ],
    regionalSection: {
      eyebrow: "ደረጃ 1 · የክልል አስፈጻሚ ከፍተኛ አመራር",
      heading: "የክልል ከፍተኛ አመራር",
      lead: "የሐረሪ ሕዝብ ክልላዊ መንግሥትን መረጋጋት፣ ሕገ-መንግሥታዊ አስተዳደርና የሕዝብ አገልግሎት የሚመራ ከፍተኛ ክልላዊ አመራር።",
    },
    bureauHeadSection: {
      eyebrow: "ደረጃ 2 · የቢሮ ኃላፊ ጽሕፈት ቤት",
      heading: "የቢሮው አመራር",
      lead: "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮን የግጭት መከላከል፣ የሕዝብ ደኅንነት ቅንጅትና የማኅበረሰብ ሰላም ግንባታ ሥራዎችን በበላይነት የሚመራ አመራር።",
      readMessageLabel: "ሙሉ መልዕክቱን ያንብቡ",
    },
    viceHeadsSection: {
      eyebrow: "ደረጃ 3 · የዘርፍና የሥራ አፈጻጸም አመራር",
      heading: "የቢሮው ምክትል ኃላፊዎች",
      subtitle:
        "ተቋማዊ አመራርን፣ ቅንጅትንና የቢሮውን የሰላምና ፀጥታ ኃላፊነቶች አፈጻጸም በመደገፍ ላይ።",
    },
    commitmentSection: {
      eyebrow: "ተቋማዊ ኃላፊነት",
      heading: "ለሰላምና ለፀጥታ ያለን የጋራ ቁርጠኝነት",
      lead: "እያንዳንዱ የክልልና የቢሮ አመራር እርከን በሐረሪ ክልል የዜጎችን ክብር፣ የሕግ የበላይነትንና ዘላቂ ማኅበራዊ ሰላምን ለመጠበቅ በቅንጅት ይሠራል።",
      pillars: [
        {
          code: "01",
          title: "ተቋማዊ ተጠያቂነት",
          description:
            "ከሕገ-መንግሥታዊ መስፈርቶችና ከሕዝብ አመኔታ ጋር የተጣጣመ ግልጽ የመንግሥት አስተዳደር መስጠት።",
        },
        {
          code: "02",
          title: "ግጭት መከላከልና ውይይት",
          description:
            "በየወረዳው የቅድመ ማስጠንቀቂያ ሥርዓቶችን፣ የማኅበረሰብ እርቅንና ሰላማዊ አፈታትን ማጠናከር።",
        },
        {
          code: "03",
          title: "የተቋማት ቅንጅት",
          description:
            "የክልል ቢሮዎችን፣ የፀጥታ አካላትን፣ ሽማግሌዎችንና የሃይማኖት መሪዎችን ለጋራ መረጋጋት ማስተባበር።",
        },
        {
          code: "04",
          title: "ዜጋ-ተኮር አገልግሎት",
          description:
            "ነዋሪዎችን፣ ወጣቶችንና ሴቶችን ሰላምን የጋራ ክልላዊ ኃላፊነት አድርገው እንዲጠብቁ ማብቃት።",
        },
      ],
      links: [
        { label: "የቢሮ ኃላፊ መልዕክት", path: "/message-from-head" },
        { label: "ተቋማዊ መዋቅር", path: "/structure" },
        { label: "ስለ ቢሮው", path: "/about" },
        { label: "ያግኙን", path: "/contact" },
      ],
    },
    sliderLabels: {
      carouselSuffix: "ይፋዊ የፎቶ ማዕከል",
      prevLabel: "ቀዳሚ ፎቶ",
      nextLabel: "ቀጣይ ፎቶ",
      dotLabelPrefix: "ፎቶውን ይመልከቱ",
      slideOfSeparator: "ከ",
      portraitFallbackNote: "የቢሮው ይፋዊ ዓርማ",
      portfolioLabel: "የሥራ ዘርፍ",
    },
    members: [
      {
        id: "regional-president",
        name: "ክቡር አቶ ኦርዲን በድሪ",
        position: "የሐረሪ ሕዝብ ክልላዊ መንግሥት ርዕሰ መስተዳድር",
        level: "regional",
        tierLabel: "የክልል ከፍተኛ አመራር",
        order: 1,
        images: [
          {
            src: "/images/ordin%20bedri%20presient%20of%20harari%20regioanl%20state.jpg",
            alt: "የሐረሪ ሕዝብ ክልላዊ መንግሥት ርዕሰ መስተዳድር ክቡር አቶ ኦርዲን በድሪ ይፋዊ ፎቶ",
            caption: "ክቡር አቶ ኦርዲን በድሪ — የሐረሪ ሕዝብ ክልላዊ መንግሥት ርዕሰ መስተዳድር",
          },
        ],
      },
      {
        id: "regional-vice-president",
        name: "ክብርት ወ/ሮ ሮዛ ዑመር",
        position: "የሐረሪ ሕዝብ ክልላዊ መንግሥት ምክትል ርዕሰ መስተዳድር፤ የግብርና ልማት ቢሮ ኃላፊ",
        level: "regional",
        tierLabel: "የክልል ከፍተኛ አመራር",
        order: 2,
        images: [
          {
            src: "/images/roza%20umar%20vice%20presdient.jpeg",
            alt: "የሐረሪ ሕዝብ ክልላዊ መንግሥት ምክትል ርዕሰ መስተዳድርና የግብርና ልማት ቢሮ ኃላፊ ክብርት ወ/ሮ ሮዛ ዑመር ይፋዊ ፎቶ",
            caption: "ክብርት ወ/ሮ ሮዛ ዑመር — የሐረሪ ክልል ምክትል ርዕሰ መስተዳድር",
          },
        ],
      },
      {
        id: "harari-prosperity-party-head",
        name: "ጌቱ ወየሳ",
        position: "የሐረሪ ክልል ብልጽግና ፓርቲ ቅርንጫፍ ጽሕፈት ቤት ኃላፊ",
        level: "regional",
        tierLabel: "የክልል ከፍተኛ አመራር",
        order: 3,
        images: [
          {
            src: "/images/getu%20wayyes.jpeg",
            alt: "የሐረሪ ክልል ብልጽግና ፓርቲ ቅርንጫፍ ጽሕፈት ቤት ኃላፊ አቶ ጌቱ ወየሳ ይፋዊ ፎቶ",
            caption: "አቶ ጌቱ ወየሳ — የሐረሪ ብልጽግና ፓርቲ ቅርንጫፍ ጽ/ቤት ኃላፊ",
          },
        ],
      },
      {
        id: "bureau-head",
        name: "ቶፊቅ መሐመድ",
        position: "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ ኃላፊ",
        level: "bureau-head",
        tierLabel: "የቢሮ ኃላፊ ጽሕፈት ቤት",
        order: 1,
        biography:
          "በሐረሪ ክልላዊ መንግሥት ከክልሉ ከፍተኛ አመራር፣ ከፀጥታ ተቋማት፣ ከሃይማኖት አባቶችና ከአገር ሽማግሌዎች ጋር በመተባበር የሰላም ግንባታን፣ ቀደምት ግጭት መከላከልን፣ የሕዝብ ፀጥታ ቅንጅትንና አካታች የማኅበረሰብ ውይይትን በመምራት ላይ ይገኛሉ።",
        images: [
          {
            src: "/images/tofiq%20mohammed%20biro%20head.jpg",
            alt: "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ ኃላፊ አቶ ቶፊቅ መሐመድ ይፋዊ ፎቶ",
            caption: "አቶ ቶፊቅ መሐመድ — የሰላምና ፀጥታ ቢሮ ኃላፊ",
          },
        ],
      },
      {
        id: "bureau-vice-head-1",
        name: "ናስሪ ዘካሩያ",
        position: "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ ምክትል ኃላፊ",
        level: "bureau-vice-head",
        tierLabel: "ምክትል ቢሮ ኃላፊ · 01",
        order: 1,
        images: [
          {
            src: "/images/nasri%20zakaruya%20vicehead.jpeg",
            alt: "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ ምክትል ኃላፊ አቶ ናስሪ ዘካሩያ ይፋዊ ፎቶ",
            caption: "አቶ ናስሪ ዘካሩያ — የቢሮ ምክትል ኃላፊ",
          },
        ],
      },
      {
        id: "bureau-vice-head-2",
        name: "ከማል ሸምሱ",
        position: "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ ምክትል ኃላፊ",
        portfolio: "የሚሊሻ ጽ/ቤት ኃላፊ",
        level: "bureau-vice-head",
        tierLabel: "ምክትል ቢሮ ኃላፊ · 02",
        order: 2,
        images: [
          {
            src: "/images/kamal%20shmasu.jpg",
            alt: "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ ምክትል ኃላፊና የሚሊሻ ጽ/ቤት ኃላፊ አቶ ከማል ሸምሱ ይፋዊ ፎቶ",
            caption: "አቶ ከማል ሸምሱ — የቢሮ ምክትል ኃላፊ",
          },
        ],
      },
      {
        id: "bureau-vice-head-3",
        name: "የቢሮ ምክትል ኃላፊ",
        position: "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ ምክትል ኃላፊ ጽሕፈት ቤት",
        level: "bureau-vice-head",
        tierLabel: "ምክትል ቢሮ ኃላፊ · 03",
        order: 3,
        isUnpublishedProfile: true,
        unpublishedNote:
          "ይፋዊ ፎቶና የመገለጫ መረጃ በተረጋገጠ የቢሮው መዝገብ መሠረት ይዘመናል።",
        images: [],
      },
      {
        id: "bureau-vice-head-4",
        name: "የቢሮ ምክትል ኃላፊ",
        position: "የሐረሪ ክልል ሰላምና ፀጥታ ቢሮ ምክትል ኃላፊ ጽሕፈት ቤት",
        level: "bureau-vice-head",
        tierLabel: "ምክትል ቢሮ ኃላፊ · 04",
        order: 4,
        isUnpublishedProfile: true,
        unpublishedNote:
          "ይፋዊ ፎቶና የመገለጫ መረጃ በተረጋገጠ የቢሮው መዝገብ መሠረት ይዘመናል።",
        images: [],
      },
    ],
  },
};

export function getLeadershipByLevel(
  data: LeadershipPageLocaleContent,
  level: LeadershipMember["level"]
): LeadershipMember[] {
  return data.members
    .filter((member) => member.level === level)
    .sort((a, b) => a.order - b.order);
}
