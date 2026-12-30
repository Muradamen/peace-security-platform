import type { LanguageCode } from "../types/cms";

export interface HomepageLocalizedCopy {
  heroSlides: Array<{
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    alt: string;
    ctaLabel: string;
    ctaPath: string;
    secondaryLabel: string;
    secondaryPath: string;
  }>;
  aboutSection: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
    imageCaption: string;
    logoEyebrow: string;
    establishedLabel: string;
    establishedValue: string;
    jurisdictionLabel: string;
    jurisdictionValue: string;
    seatLabel: string;
    seatValue: string;
    readMoreCta: string;
    structureCta: string;
    visionLabel: string;
    visionBody: string;
    missionLabel: string;
    missionBody: string;
  };
  pillarsSection: {
    eyebrow: string;
    heading: string;
    lead: string;
    cards: Array<{
      id: string;
      icon: "handshake" | "messages" | "shield";
      title: string;
      description: string;
      image: string;
      imageAlt: string;
      ctaLabel: string;
      path: string;
    }>;
  };
  leadershipSection: {
    eyebrow: string;
    heading: string;
    officeLabel: string;
    verifiedBadge: string;
    bureauHeadName: string;
    bureauHeadTitle: string;
    bureauHeadPhoto: string;
    bureauHeadAlt: string;
    emptyNotice: string;
    hierarchyLabel: string;
    hierarchyTiers: Array<{
      level: string;
      title: string;
    }>;
    readMoreCta: string;
    viewLeadershipCta: string;
  };
  responsibilitiesSection: {
    eyebrow: string;
    heading: string;
    lead: string;
    readMoreCta: string;
    disclaimer: string;
    items: Array<{
      code: string;
      icon: "peace" | "shield" | "mediation" | "community" | "emergency" | "education";
      title: string;
      description: string;
      image: string;
      imageAlt: string;
      path: string;
    }>;
  };
  stakeholdersSection: {
    eyebrow: string;
    heading: string;
    lead: string;
    verifiedPartnersLabel: string;
    visitSite: string;
    groups: Array<{
      code: string;
      title: string;
      description: string;
    }>;
  };
  newsSection: {
    eyebrow: string;
    heading: string;
    lead: string;
    publishedFallback: string;
    categoryFallback: string;
    readMoreCta: string;
    viewAllCta: string;
  };
  announcementsSection: {
    eyebrow: string;
    heading: string;
    lead: string;
    announcementsTitle: string;
    eventsTitle: string;
    viewDetailsCta: string;
    emptyEvents: string;
    dateTba: string;
  };
  publicationsSection: {
    eyebrow: string;
    heading: string;
    lead: string;
    categoriesList: string[];
    downloadCta: string;
    viewAllCta: string;
    formatLabel: string;
  };
  awarenessSection: {
    eyebrow: string;
    heading: string;
    lead: string;
    image: string;
    imageAlt: string;
    themes: Array<{ title: string; desc: string }>;
    ctaLabel: string;
  };
  gallerySection: {
    eyebrow: string;
    heading: string;
    lead: string;
    openLightboxLabel: string;
    viewGalleryCta: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
    items: Array<{
      image: string;
      alt: string;
      title: string;
      caption: string;
    }>;
  };
  contactSection: {
    eyebrow: string;
    heading: string;
    lead: string;
    addressLabel: string;
    hoursLabel: string;
    phoneEmailLabel: string;
    socialLabel: string;
    defaultAddress: string;
    defaultHours: string;
    verifiedContactPending: string;
    facebookCta: string;
    formTitle: string;
    nameLabel: string;
    emailLabel: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    subjects: Array<{ value: string; label: string }>;
    messageLabel: string;
    submitLabel: string;
    submittingLabel: string;
    successMessage: string;
    errorMessage: string;
    offlineFormMessage: string;
    networkErrorMessage: string;
    validationMessage: string;
  };
  backToTopLabel: string;
}

export const HOMEPAGE_COPY: Record<LanguageCode, HomepageLocalizedCopy> = {
  en: {
    heroSlides: [
      {
        eyebrow: "HARARI PEOPLE'S REGIONAL STATE",
        title: "Building a Peaceful and Secure Harari",
        description:
          "Working together to promote peace, prevent conflict and strengthen public security throughout the Harari Regional State.",
        image: "/images/harar.jpg",
        alt: "Harar hilltop landmark overlooking lush green hills in Harari Region",
        ctaLabel: "Discover Our Bureau",
        ctaPath: "/about",
        secondaryLabel: "Our Responsibilities",
        secondaryPath: "#core-pillars",
      },
      {
        eyebrow: "COMMUNITY PARTICIPATION & DIALOGUE",
        title: "Peace Begins with Community Participation",
        description:
          "Strengthening dialogue, mutual understanding and peaceful coexistence among communities.",
        image: "/images/citizen%20discsucion.jpg",
        alt: "Harari Region community dialogue forum bringing together elders, religious leaders, women, and residents",
        ctaLabel: "Explore Peacebuilding",
        ctaPath: "/peace-building",
        secondaryLabel: "Community Engagement",
        secondaryPath: "/community-engagement",
      },
      {
        eyebrow: "CONFLICT PREVENTION & STABILITY",
        title: "Preventing Conflict, Strengthening Stability",
        description:
          "Supporting early warning, peaceful conflict resolution and institutional coordination.",
        image: "/images/hararnight.jpg",
        alt: "Illuminated historic Harar gate and peaceful community gathering at night",
        ctaLabel: "Learn More",
        ctaPath: "/about",
        secondaryLabel: "Public Security",
        secondaryPath: "/public-security",
      },
    ],
    aboutSection: {
      eyebrow: "ABOUT THE BUREAU",
      heading: "About Harari Region Peace and Security Bureau",
      paragraphs: [
        "The Harari Region Peace and Security Bureau is a regional government institution mandated to promote peace, strengthen public security, prevent and address conflicts, and foster peaceful coexistence throughout the Harari Regional State.",
        "The Bureau works in collaboration with relevant government institutions, security bodies, religious organizations, community elders, and other stakeholders to strengthen peacebuilding initiatives, promote mutual understanding, improve security coordination, and support a stable and peaceful society.",
        "Through conflict prevention, early warning, peace education, community engagement, dialogue, and institutional coordination, the Bureau works towards creating a peaceful, secure, and harmonious environment where all communities can live together and contribute to regional development.",
      ],
      image: "/images/bureau-emblem.jpeg",
      imageAlt: "Official emblem and seal of the Harari Region Peace and Security Bureau",
      imageCaption: "Harar — City of Peace · Harari People's Regional State",
      logoEyebrow: "OFFICIAL INSTITUTIONAL EMBLEM",
      establishedLabel: "Established",
      establishedValue: "2014 E.C. / 2021 G.C.",
      jurisdictionLabel: "Jurisdiction",
      jurisdictionValue: "Harari Regional State",
      seatLabel: "Headquarters",
      seatValue: "Harar",
      readMoreCta: "Read More",
      structureCta: "Organizational Structure",
      visionLabel: "OUR VISION",
      visionBody:
        "A peaceful, secure, and inclusive Harari Region where human rights, rule of law, good governance, and lasting stability are upheld.",
      missionLabel: "OUR MISSION",
      missionBody:
        "Promoting conflict prevention, accountable public security coordination, and citizen-centered peacebuilding across every woreda and kebele.",
    },
    pillarsSection: {
      eyebrow: "CENTRAL MANDATE",
      heading: "Our Core Responsibilities",
      lead:
        "Three interconnected institutional pillars guiding regional peacebuilding, early warning, and lawful public security.",
      cards: [
        {
          id: "peacebuilding",
          icon: "handshake",
          title: "Peacebuilding",
          description:
            "Promoting peaceful coexistence, peace education, dialogue, reconciliation and community participation.",
          image: "/images/peace%20biulding.jpg",
          imageAlt: "Community elders and religious leaders participating in a regional peacebuilding dialogue",
          ctaLabel: "Explore Peacebuilding",
          path: "/peace-building",
        },
        {
          id: "conflict-prevention",
          icon: "messages",
          title: "Conflict Prevention and Resolution",
          description:
            "Supporting early warning, identifying potential conflicts, mediation and peaceful dispute resolution.",
          image: "/images/with%20religion%20laeder.jpg",
          imageAlt: "Bureau officials and religious leaders standing together at a historic Harar gate for peace mediation",
          ctaLabel: "Explore Conflict Prevention",
          path: "/peace-building",
        },
        {
          id: "public-security",
          icon: "shield",
          title: "Public Security",
          description:
            "Strengthening security coordination, public safety, institutional cooperation and community participation.",
          image: "/images/502857545_674657315413823_489846477964214385_n.jpg",
          imageAlt: "Harari Region uniformed public security officers standing in ceremonial formation",
          ctaLabel: "Explore Public Security",
          path: "/public-security",
        },
      ],
    },
    leadershipSection: {
      eyebrow: "EXECUTIVE LEADERSHIP",
      heading: "Message from the Bureau Head",
      officeLabel: "Office of the Bureau Head",
      verifiedBadge: "Published via Bureau CMS",
      bureauHeadName: "Tofiq Mohammed",
      bureauHeadTitle: "Bureau Head, Harari Region Peace and Security Bureau",
      bureauHeadPhoto: "/images/tofiq%20mohammed%20biro%20head.jpg",
      bureauHeadAlt: "Tofiq Mohammed, Head of the Harari Region Peace and Security Bureau",
      emptyNotice:
        "The official written leadership statement from the Bureau Head is available in English, Afaan Oromoo, and Amharic.",
      hierarchyLabel: "Institutional Leadership Hierarchy",
      hierarchyTiers: [
        { level: "Level 1", title: "Regional President, Vice President & Party Branch Head" },
        { level: "Level 2", title: "Head of the Peace & Security Bureau" },
        { level: "Level 3", title: "Four Bureau Vice Heads" },
      ],
      readMoreCta: "Read Full Message",
      viewLeadershipCta: "View All Leadership",
    },
    responsibilitiesSection: {
      eyebrow: "WORKING AREAS",
      heading: "Our Institutional Responsibilities",
      lead:
        "Coordinated operational areas supporting regional harmony, early conflict mitigation, and community-anchored public safety.",
      readMoreCta: "Read More",
      disclaimer:
        "Operational focus areas summarized for public information; statutory mandates are governed by regional proclamation.",
      items: [
        {
          code: "01",
          icon: "peace",
          title: "Peacebuilding and Peaceful Coexistence",
          description:
            "Facilitating inclusive dialogue, reconciliation initiatives, and mutual understanding across Harari communities.",
          image: "/images/peace%20biulding.jpg",
          imageAlt: "Traditional elders and religious leaders engaged in regional peacebuilding dialogue",
          path: "/peace-building",
        },
        {
          code: "02",
          icon: "shield",
          title: "Public Security and Safety",
          description:
            "Coordinating regional safety measures and protecting citizens' constitutional rights and public spaces.",
          image: "/images/502857545_674657315413823_489846477964214385_n.jpg",
          imageAlt: "Regional police honor formation upholding public safety and order",
          path: "/public-security",
        },
        {
          code: "03",
          icon: "mediation",
          title: "Conflict Resolution and Mediation",
          description:
            "Working with community elders and local institutions to resolve disputes constructively before escalation.",
          image: "/images/with%20religion%20laeder.jpg",
          imageAlt: "Religious leaders and Bureau representatives collaborating at historic Harar gate",
          path: "/peace-building",
        },
        {
          code: "04",
          icon: "community",
          title: "Community Policing and Public Participation",
          description:
            "Strengthening neighborhood trust, volunteer peace committees, and active citizen partnership.",
          image: "/images/volurner.jpg",
          imageAlt: "Youth community peace volunteers gathered in blue uniforms along the historic Jegol wall",
          path: "/community-engagement",
        },
        {
          code: "05",
          icon: "emergency",
          title: "Emergency Response and Institutional Coordination",
          description:
            "Maintaining rapid information-sharing and inter-agency coordination across woredas and kebeles.",
          image: "/images/hararipace.jpg",
          imageAlt: "Regional officials and uniformed security officers coordinating joint public safety operations",
          path: "/departments",
        },
        {
          code: "06",
          icon: "education",
          title: "Peace Education and Social Harmony",
          description:
            "Expanding youth and civic peace awareness programs celebrating diversity, tolerance, and rule of law.",
          image: "/images/citizen%20discsucion.jpg",
          imageAlt: "Full hall of Harari residents participating in peace education and public dialogue",
          path: "/community-engagement",
        },
      ],
    },
    stakeholdersSection: {
      eyebrow: "PARTNERSHIP & COORDINATION",
      heading: "Working Together for Peace",
      lead:
        "Sustainable peace relies on coordinated collaboration among public institutions, community elders, civic associations, and regional partners.",
      verifiedPartnersLabel: "Our Partners",
      visitSite: "Visit Official Website",
      groups: [
        {
          code: "01",
          title: "Regional Government Institutions",
          description: "Coordinated policy alignment with Harari regional bureaus, justice bodies, and executive offices.",
        },
        {
          code: "02",
          title: "Police and Relevant Security Institutions",
          description: "Joint public safety planning, early-warning communication, and rights-respecting coordination.",
        },
        {
          code: "03",
          title: "Woreda and Kebele Administrations",
          description: "Grassroots peace structures operating at neighborhood and local administrative levels.",
        },
        {
          code: "04",
          title: "Religious Institutions and Community Leaders",
          description: "Interfaith cooperation promoting compassion, mutual respect, and community reconciliation.",
        },
        {
          code: "05",
          title: "Elders and Traditional Conflict-Resolution Institutions",
          description: "Customary mediation assemblies preserving social harmony and restorative dispute resolution.",
        },
        {
          code: "06",
          title: "Youth and Women's Associations",
          description: "Inclusive leadership of youth and women in community peace dialogues and awareness efforts.",
        },
        {
          code: "07",
          title: "Civil Society Organizations",
          description: "Collaborative civic education, peace research, and neighborhood resilience initiatives.",
        },
        {
          code: "08",
          title: "Neighboring Regional Administrations",
          description: "Cross-boundary peace dialogue, corridor security coordination, and shared stability frameworks.",
        },
      ],
    },
    newsSection: {
      eyebrow: "NEWS & UPDATES",
      heading: "Latest News and Updates",
      lead: "Published news reports, peace dialogues, and official institutional activities of the Bureau.",
      publishedFallback: "Published",
      categoryFallback: "News",
      readMoreCta: "Read More",
      viewAllCta: "View All News",
    },
    announcementsSection: {
      eyebrow: "PUBLIC NOTICES",
      heading: "Announcements and Events",
      lead: "Active public notices, official directives, and scheduled regional engagements.",
      announcementsTitle: "Official Announcements",
      eventsTitle: "Upcoming Events",
      viewDetailsCta: "View Details",
      emptyEvents: "No scheduled upcoming events are currently posted.",
      dateTba: "Date TBA",
    },
    publicationsSection: {
      eyebrow: "OFFICIAL DOCUMENTS",
      heading: "Publications and Resources",
      lead: "Download verified reports, strategic plans, policy guidelines, and public awareness documents.",
      categoriesList: [
        "Reports",
        "Strategic Plans",
        "Policies",
        "Guidelines",
        "Institutional Documents",
        "Public Awareness Materials",
      ],
      downloadCta: "Download Document",
      viewAllCta: "Browse All Publications",
      formatLabel: "PDF Document",
    },
    awarenessSection: {
      eyebrow: "PUBLIC AWARENESS",
      heading: "Building a Culture of Peace",
      lead:
        "Sustaining long-term stability through civic education, mutual respect, tolerance, and active neighborhood dialogue across Harari Region.",
      image: "/images/volurner.jpg",
      imageAlt: "Community peace volunteers in Harar collaborating along historic Jegol walls",
      themes: [
        {
          title: "Peace Education",
          desc: "Workshops and educational materials equipping schools, youth, and neighborhoods with non-violent dialogue skills.",
        },
        {
          title: "Mutual Respect & Tolerance",
          desc: "Honoring Harari Region's rich cultural, linguistic, and religious diversity as a foundation for shared prosperity.",
        },
        {
          title: "Community Dialogue & Coexistence",
          desc: "Inclusive neighborhood consultations reinforcing trust, public participation, and collective responsibility.",
        },
      ],
      ctaLabel: "View Public Awareness Materials",
    },
    gallerySection: {
      eyebrow: "PHOTO GALLERY",
      heading: "Peace and Security Activities",
      lead: "Photographs from Harar landmarks, civic complexes, and regional peace and community gatherings.",
      openLightboxLabel: "Open image in lightbox",
      viewGalleryCta: "Open Full Gallery Page",
      closeLabel: "Close lightbox",
      prevLabel: "Previous photograph",
      nextLabel: "Next photograph",
      items: [
        {
          image: "/images/citizen%20discsucion.jpg",
          alt: "Harari Region public peace and civic consultation forum",
          title: "Community Dialogue Forum",
          caption: "Residents, elders, and faith leaders participating in regional peace consultations.",
        },
        {
          image: "/images/peace%20biulding.jpg",
          alt: "Elders and religious leaders seated during reconciliation dialogue",
          title: "Elders & Faith Peace Assembly",
          caption: "Traditional elders and religious leaders collaborating for social harmony.",
        },
        {
          image: "/images/with%20religion%20laeder.jpg",
          alt: "Bureau officials and religious leaders together at historic Harar gate",
          title: "Interfaith Solidarity at Harar Gate",
          caption: "Joint peace leadership delegation alongside community religious representatives.",
        },
        {
          image: "/images/volurner.jpg",
          alt: "Youth community peace volunteers seated along historic Harar walls",
          title: "Youth Peace Volunteers",
          caption: "Community peace volunteers supporting civic awareness and neighborhood safety.",
        },
        {
          image: "/images/502857545_674657315413823_489846477964214385_n.jpg",
          alt: "Harari Region uniformed public security officers in formation",
          title: "Public Security Formation",
          caption: "Regional security officers dedicated to rule of law and citizen safety.",
        },
        {
          image: "/images/hararipace.jpg",
          alt: "Regional officials and uniformed police officers coordinating in the field",
          title: "Joint Security Coordination",
          caption: "Inter-agency leadership and security personnel coordinating public safety operations.",
        },
        {
          image: "/images/recognaiton.jpg",
          alt: "Peace recognition plaque presented with regional and religious leaders",
          title: "Interfaith Peace Recognition",
          caption: "Honoring shared contributions to unity and peacebuilding across Harari Region.",
        },
        {
          image: "/images/recognation.jpg",
          alt: "Regional leadership presenting a peace recognition award beside the Harari flag",
          title: "Regional Peace Award Ceremony",
          caption: "Recognizing institutional excellence in regional peace and public service.",
        },
        {
          image: "/images/harar.jpg",
          alt: "Harar hilltop landmark overlooking lush green hills",
          title: "Harar Regional Landscape",
          caption: "Harar City of Peace overlooking the green hills of Harari People's Regional State.",
        },
        {
          image: "/images/city%20of%20peace.jpeg",
          alt: "Harar City of Peace civic campus and regional administrative complex",
          title: "City of Peace Civic Complex",
          caption: "Regional administrative buildings and green public grounds in Harar.",
        },
        {
          image: "/images/710253114_1031297152584931_6725352737510199055_n.jpg",
          alt: "Aerial night panorama of illuminated Harar City and central fountain plaza",
          title: "Harar Night Panorama",
          caption: "Illuminated evening view of Harar's peaceful civic center and corridors.",
        },
        {
          image: "/images/859281256_1803216067630261_5942371720909492161_n.jpeg",
          alt: "Historic carved wooden facade of Harar heritage house",
          title: "Harar Cultural Heritage",
          caption: "Preserving Harar's living architectural heritage and peaceful civic identity.",
        },
      ],
    },
    contactSection: {
      eyebrow: "PUBLIC COMMUNICATION",
      heading: "Contact and Public Communication",
      lead:
        "Reach the Harari Region Peace and Security Bureau for public inquiries, community coordination, or official correspondence.",
      addressLabel: "Office Address",
      hoursLabel: "Office Working Hours",
      phoneEmailLabel: "Telephone & Email",
      socialLabel: "Official Social Media",
      defaultAddress: "Harar, Harari People's Regional State, Ethiopia",
      defaultHours: "Office hours managed via Bureau CMS",
      verifiedContactPending: "Verified telephone numbers and official email addresses appear here once published in the Bureau CMS.",
      facebookCta: "Official Facebook Page",
      formTitle: "Send a Public Inquiry",
      nameLabel: "Full Name *",
      emailLabel: "Email Address or Telephone *",
      subjectLabel: "Subject *",
      subjectPlaceholder: "Select an inquiry subject",
      subjects: [
        { value: "peace-building", label: "Peacebuilding & Community Dialogue" },
        { value: "public-security", label: "Public Safety & Security Inquiry" },
        { value: "administration", label: "Administrative & Official Correspondence" },
        { value: "other", label: "General Public Inquiry" },
      ],
      messageLabel: "Message *",
      submitLabel: "Submit Inquiry",
      submittingLabel: "Sending inquiry...",
      successMessage: "Thank you. Your inquiry has been submitted to the Bureau.",
      errorMessage: "Unable to submit inquiry. Please verify your inputs and try again.",
      offlineFormMessage:
        "CMS inquiry submission endpoint (NEXT_PUBLIC_API_BASE_URL) is not configured in this preview. Please use our Contact page or official Facebook channel.",
      networkErrorMessage: "Unable to reach the Bureau inquiry service right now. Please try again later.",
      validationMessage: "Please complete all required fields before submitting.",
    },
    backToTopLabel: "Back to top",
  },

  om: {
    heroSlides: [
      {
        eyebrow: "MOOTUMMAA NAANNOO HARARII",
        title: "Hararii Nagaa fi Tasgabbii Qabdu Ijaaruu",
        description:
          "Naannoo Hararii guutuu keessatti nagaa buusuuf, wal dhabdee ittisuuf fi nageenya uummataa cimsuuf waliin hojjechuu.",
        image: "/images/harar.jpg",
        alt: "Mallattoo magaalaa Harar gaara magariisa irratti mul'atu",
        ctaLabel: "Biiroo Keenya Hubadhaa",
        ctaPath: "/about",
        secondaryLabel: "Itti Gaafatamummaa Keenya",
        secondaryPath: "#core-pillars",
      },
      {
        eyebrow: "HIRMAANNAA HAWAASAA FI MARII",
        title: "Nageenyi Hirmaannaa Hawaasaatiin Jalqaba",
        description:
          "Marii hawaasaa, wal hubannoo fi waliin jireenya nagaa hawaasa gidduutti cimsuu.",
        image: "/images/citizen%20discsucion.jpg",
        alt: "Waltajjii marii hawaasaa jaarsolii biyyaa, abbootii amantaa fi jiraattota Naannoo Hararii hirmaachise",
        ctaLabel: "Ijaarsa Nagaa Sakatta'aa",
        ctaPath: "/peace-building",
        secondaryLabel: "Hirmaannaa Hawaasaa",
        secondaryPath: "/community-engagement",
      },
      {
        eyebrow: "ITTISA WAL DHABDEE FI TASGABBII",
        title: "Wal Dhabdee Ittisuu, Tasgabbii Cimsuu",
        description:
          "Akeekkachiisa duraa, hiikkaa wal dhabdee karaa nagaa fi qindoomina dhaabbilee deeggaruu.",
        image: "/images/hararnight.jpg",
        alt: "Balbala seena qabeessa Harar galgala ifaa fi hawaasa waliin",
        ctaLabel: "Bal'inaan Baradhaa",
        ctaPath: "/about",
        secondaryLabel: "Nageenya Uummataa",
        secondaryPath: "/public-security",
      },
    ],
    aboutSection: {
      eyebrow: "WAA'EE BIIROO",
      heading: "Waa'ee Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
      paragraphs: [
        "Biiroon Nageenyaa fi Tasgabbii Naannoo Hararii dhaabbata mootummaa naannoo nagaa buusuuf, nageenya uummataa cimsuuf, wal dhabdee ittisuu fi furuuf, akkasumas waliin jireenya nagaa Naannoo Hararii keessatti guddisuuf aangoo qabuudha.",
        "Biiroon kun dhaabbilee mootummaa dhimmi ilaalu, qaamolee nageenyaa, dhaabbilee amantaa, jaarsolii biyyaa fi qooda fudhattoota biroo waliin ta'uun ijaarsa nagaa, wal hubannoo, qindoomina nageenyaa fi hawaasa tasgabbaa'aa ijaaruu irratti ni hojjeta.",
        "Ittisa wal dhabdee, akeekkachiisa duraa, barnoota nagaa, hirmaannaa hawaasaa, marii fi qindoomina dhaabbileetiin naannoo nagaa, tasgabbaa'aa fi waliigaltee qabu uumuuf ni hojjeta.",
      ],
      image: "/images/bureau-emblem.jpeg",
      imageAlt: "Mallattoo fi asxaa seera qabeessa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
      imageCaption: "Harar — Magaalaa Nagaa · Mootummaa Naannoo Hararii",
      logoEyebrow: "MALLATTOO SEERA QABEESSA BIIROO",
      establishedLabel: "Hundeeffama",
      establishedValue: "2014 A.L.I. / 2021 G.C.",
      jurisdictionLabel: "Naannoo Tajaajilaa",
      jurisdictionValue: "Mootummaa Naannoo Hararii",
      seatLabel: "Waajjira Muummicha",
      seatValue: "Harar",
      readMoreCta: "Bal'inaan Dubbisaa",
      structureCta: "Caasaa Dhaabbataa",
      visionLabel: "MUL'ATA KEENYA",
      visionBody:
        "Naannoo Hararii mirgoonni namummaa, ol'aantummaan seeraa, bulchiinsi gaariin fi tasgabbiin waaraan itti kabajaman taatee arguu.",
      missionLabel: "ERGAMA KEENYA",
      missionBody:
        "Aanaalee fi gandoota hundatti ittisa wal dhabdee, qindoomina nageenyaa itti gaafatamummaa qabuu fi ijaarsa nagaa hawaasa bu'uureffate babal'isuu.",
    },
    pillarsSection: {
      eyebrow: "AANGOO BU'UURAA",
      heading: "Itti Gaafatamummaa Ijoo Keenya",
      lead:
        "Utubaalee dhaabbataa gurguddoo sadii ijaarsa nagaa, akeekkachiisa duraa fi nageenya uummataa seera qabeessa hogganan.",
      cards: [
        {
          id: "peacebuilding",
          icon: "handshake",
          title: "Ijaarsa Nagaa",
          description:
            "Waliin jireenya nagaa, barnoota nagaa, marii, araara fi hirmaannaa hawaasaa babal'isuu.",
          image: "/images/peace%20biulding.jpg",
          imageAlt: "Jaarsolii biyyaa fi abbootii amantaa waltajjii ijaarsa nagaa irratti",
          ctaLabel: "Ijaarsa Nagaa Sakatta'aa",
          path: "/peace-building",
        },
        {
          id: "conflict-prevention",
          icon: "messages",
          title: "Ittisa fi Hiikkaa Wal Dhabdee",
          description:
            "Akeekkachiisa duraa, wal dhabdee uumamuu danda'u adda baasuu, araara fi hiikkaa nagaa deeggaruu.",
          image: "/images/with%20religion%20laeder.jpg",
          imageAlt: "Hoggantoota Biiroo fi abbootii amantaa balbala seenaa Harar duratti",
          ctaLabel: "Ittisa Wal Dhabdee Sakatta'aa",
          path: "/peace-building",
        },
        {
          id: "public-security",
          icon: "shield",
          title: "Nageenya Uummataa",
          description:
            "Qindoomina nageenyaa, nageenya hawaasaa, tumsa dhaabbilee fi hirmaannaa uummataa cimsuu.",
          image: "/images/502857545_674657315413823_489846477964214385_n.jpg",
          imageAlt: "Miseensota poolisii fi qaamolee nageenyaa Naannoo Hararii",
          ctaLabel: "Nageenya Uummataa Sakatta'aa",
          path: "/public-security",
        },
      ],
    },
    leadershipSection: {
      eyebrow: "HOGGANSA OL'AANAA",
      heading: "Ergaa Hogganaa Biiroo Irraa",
      officeLabel: "Waajjira Hogganaa Biiroo",
      verifiedBadge: "CMS Biirootiin Maxxanfame",
      bureauHeadName: "Tofiq Mohammed",
      bureauHeadTitle: "Hogganaa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
      bureauHeadPhoto: "/images/tofiq%20mohammed%20biro%20head.jpg",
      bureauHeadAlt: "Tofiq Mohammed, Hogganaa Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
      emptyNotice:
        "Ergaan guutuun Hogganaa Biiroo Afaan Ingilizii, Afaan Oromoo fi Amaariffaan dubbifamuu danda'a.",
      hierarchyLabel: "Caasaa Sadarkaa Hoggansaa",
      hierarchyTiers: [
        { level: "Sadarkaa 1", title: "Pireezidaantii, I/A Pireezidaantii & Hogganaa Paartii Badhaadhinaa" },
        { level: "Sadarkaa 2", title: "Hogganaa Biiroo Nageenyaa fi Tasgabbii" },
        { level: "Sadarkaa 3", title: "Itti Aantota Hogganaa Biiroo Afur" },
      ],
      readMoreCta: "Ergaa Guutuu Dubbisaa",
      viewLeadershipCta: "Hoggansa Hunda Ilaalaa",
    },
    responsibilitiesSection: {
      eyebrow: "DAMEEWWAN HOJII",
      heading: "Itti Gaafatamummaa Dhaabbatichaa",
      lead:
        "Hojiiwwan qindaa'oo tasgabbii naannichaa, ittisa wal dhabdee fi nageenya uummataa hawaasa bu'uureffate deeggaran.",
      readMoreCta: "Bal'inaan Dubbisaa",
      disclaimer:
        "Ibsi kun hojiiwwan ijoo odeeffannoo uummataaf qophaa'edha; aangoon seeraa labsii naannootiin murtaa'a.",
      items: [
        {
          code: "01",
          icon: "peace",
          title: "Ijaarsa Nagaa fi Waliin Jireenya Nagaa",
          description: "Marii hawaasaa hirmaachisaa, araara fi wal hubannoo hawaasa Harar gidduutti haala mijeessuu.",
          image: "/images/peace%20biulding.jpg",
          imageAlt: "Jaarsolii biyyaa fi abbootii amantaa marii nagaa irratti",
          path: "/peace-building",
        },
        {
          code: "02",
          icon: "shield",
          title: "Nageenya fi Tasgabbii Uummataa",
          description: "Tarkaanfiiwwan nageenyaa naannoo qindeessuu fi mirgoota heeraa lammiilee eeguu.",
          image: "/images/502857545_674657315413823_489846477964214385_n.jpg",
          imageAlt: "Qaamolee nageenyaa uummataa Naannoo Hararii",
          path: "/public-security",
        },
        {
          code: "03",
          icon: "mediation",
          title: "Hiikkaa Wal Dhabdee fi Araara",
          description: "Jaarsolii biyyaa fi dhaabbilee naannoo waliin wal dhabdee utuu hin guddatin karaa nagaa furuu.",
          image: "/images/with%20religion%20laeder.jpg",
          imageAlt: "Abbootii amantaa fi bakka bu'oota Biiroo",
          path: "/peace-building",
        },
        {
          code: "04",
          icon: "community",
          title: "Poolisii Hawaasaa fi Hirmaannaa Uummataa",
          description: "Amantaa gandaa, koreewwan nagaa tola ooltotaa fi tumsa lammiilee cimsuu.",
          image: "/images/volurner.jpg",
          imageAlt: "Tola ooltota nagaa dargaggoota Harar",
          path: "/community-engagement",
        },
        {
          code: "05",
          icon: "emergency",
          title: "Deebii Hatattamaa fi Qindoomina Dhaabbilee",
          description: "Aanaalee fi gandoota gidduutti wal jijjiirraa odeeffannoo saffisaa fi qindoomina eeguu.",
          image: "/images/hararipace.jpg",
          imageAlt: "Qindoomina hoggantootaa fi poolisii naannoo",
          path: "/departments",
        },
        {
          code: "06",
          icon: "education",
          title: "Barnoota Nagaa fi Tokkummaa Hawaasaa",
          description: "Sagantaalee hubannoo nagaa dargaggootaa fi hawaasaa garaagarummaa fi seera kabajan babal'isuu.",
          image: "/images/citizen%20discsucion.jpg",
          imageAlt: "Waltajjii hubannoo fi marii hawaasaa Harar",
          path: "/community-engagement",
        },
      ],
    },
    stakeholdersSection: {
      eyebrow: "TUMSA FI QINDOOMINA",
      heading: "Nagaa Buusuuf Waliin Hojjechuu",
      lead:
        "Nageenyi waaraan qindoomina dhaabbilee mootummaa, jaarsolii biyyaa, waldaalee hawaasaa fi qaamolee naannoo irraa madda.",
      verifiedPartnersLabel: "Dhaabbilee Tumsa Keenyaa",
      visitSite: "Marsariitii Ilaalaa",
      groups: [
        { code: "01", title: "Dhaabbilee Mootummaa Naannoo", description: "Biiroolee naannoo, qaamolee haqaa fi waajjiraalee raawwachiiftota waliin qindoomina hojjechuu." },
        { code: "02", title: "Poolisii fi Dhaabbilee Nageenyaa", description: "Karoora nageenyaa waloo, odeeffannoo akeekkachiisa duraa fi qindoomina seera qabeessa." },
        { code: "03", title: "Bulchiinsa Aanaa fi Gandaa", description: "Caasaalee nagaa sadarkaa gandaa fi naannootti hawaasa waliin hojjetan." },
        { code: "04", title: "Dhaabbilee Amantaa fi Hoggantoota Hawaasaa", description: "Wal kabajuu, gara-laafinaa fi araara hawaasaa cimsuu irratti waliin hojjechuu." },
        { code: "05", title: "Jaarsolii Biyyaa fi Dhaabbilee Araara Aadaa", description: "Sirna araara aadaa waliin jireenya nagaa eegsisu deeggaruu." },
        { code: "06", title: "Waldaalee Dargaggootaa fi Dubartootaa", description: "Marii nagaa fi hubannoo uummataa keessatti hirmaannaa dargaggootaa fi dubartootaa cimsuu." },
        { code: "07", title: "Dhaabbilee Hawaasa Siiviilii", description: "Barnoota siiviikii fi sagantaalee nagaa hawaasaa irratti tumsuu." },
        { code: "08", title: "Bulchiinsa Naannolee Ollaa", description: "Marii nagaa daangaa fi tasgabbii waloo naannolee ollaa waliin cimsuu." },
      ],
    },
    newsSection: {
      eyebrow: "ODUU FI TAATEEWWAN",
      heading: "Oduuwwan Haaraa fi Odeeffannoo",
      lead: "Gabaasaalee mirkanaa'an, marii nagaa fi hojiiwwan Biiroo irraa maxxanfaman.",
      publishedFallback: "Maxxanfame",
      categoryFallback: "Oduu",
      readMoreCta: "Bal'inaan Dubbisaa",
      viewAllCta: "Oduu Hunda Ilaalaa",
    },
    announcementsSection: {
      eyebrow: "BEEKSISAALEE UUMMATAA",
      heading: "Beeksisoota fi Sagantaalee",
      lead: "Beeksisoota uummataa, qajeelfamoota fi sagantaalee naannoo Biiroo irraa maxxanfaman.",
      announcementsTitle: "Beeksisoota Seera Qabeessa",
      eventsTitle: "Sagantaalee Dhufan",
      viewDetailsCta: "Bal'ina Ilaalaa",
      emptyEvents: "Yeroo ammaa sagantaan haaraan hin maxxanfamne.",
      dateTba: "Guyyaan ni ibsama",
    },
    publicationsSection: {
      eyebrow: "GALMEEWWAN SEERA QABEESSA",
      heading: "Maxxansaalee fi Qabeenya",
      lead: "Gabaasaalee mirkanaa'an, karoorawwan tarsiimoo, imaammata fi qajeelfamoota buufadhaa.",
      categoriesList: [
        "Gabaasaalee",
        "Karoora Tarsiimoo",
        "Imaammata",
        "Qajeelfamoota",
        "Galmeewwan Dhaabbatichaa",
        "Barruulee Hubannoo Uummataa",
      ],
      downloadCta: "Galmee Buufadhu",
      viewAllCta: "Maxxansaalee Hunda Ilaalaa",
      formatLabel: "Galmee PDF",
    },
    awarenessSection: {
      eyebrow: "HUBANNOO UUMMATAA",
      heading: "Aadaa Nagaa Ijaaruu",
      lead:
        "Naannoo Hararii guutuutti barnoota nagaa, wal kabajuu, danda'anii jiraachuu fi marii hawaasaa cimsuun tasgabbii waaraa eegsisuu.",
      image: "/images/volurner.jpg",
      imageAlt: "Tola ooltota nagaa dargaggoota Naannoo Hararii dallaa Jagol biratti",
      themes: [
        { title: "Barnoota Nagaa", desc: "Manneen barnootaa fi naannootti dandeettii marii nagaa babal'isuu." },
        { title: "Wal Kabajuu fi Danda'anii Jiraachuu", desc: "Garaagarummaa aadaa, afaanii fi amantaa Harar kabajuu." },
        { title: "Marii Hawaasaa fi Waliin Jireenya", desc: "Amantaa waloo fi itti gaafatamummaa waloo jiraattota gidduutti cimsuu." },
      ],
      ctaLabel: "Qabeenya Hubannoo Uummataa Ilaalaa",
    },
    gallerySection: {
      eyebrow: "KUUSAA SUURAA",
      heading: "Hojiiwwan Nagaa fi Nageenyaa",
      lead: "Suuraalee Harar, mooraa Magaalaa Nagaa fi sochii hawaasaa.",
      openLightboxLabel: "Suuraa bal'inaan bani",
      viewGalleryCta: "Fuula Kuusaa Suuraa Bani",
      closeLabel: "Cufi",
      prevLabel: "Suuraa duraa",
      nextLabel: "Suuraa itti aanu",
      items: [
        { image: "/images/citizen%20discsucion.jpg", alt: "Waltajjii marii hawaasaa Harar", title: "Waltajjii Marii Hawaasaa", caption: "Jiraattonni, jaarsoliin fi abbootiin amantaa marii nagaa irratti." },
        { image: "/images/peace%20biulding.jpg", alt: "Jaarsolii fi abbootii amantaa waltajjii nagaa irratti", title: "Araara fi Marii Jaarsolii", caption: "Tumsa jaarsolii biyyaa fi dhaabbilee amantaa nagaa buusuuf." },
        { image: "/images/with%20religion%20laeder.jpg", alt: "Hoggantoota Biiroo fi abbootii amantaa balbala Harar duratti", title: "Tokkummaa Balbala Harar Irratti", caption: "Hoggantoota Biiroo fi abbootii amantaa Harar waliin." },
        { image: "/images/volurner.jpg", alt: "Tola ooltota nagaa dargaggoota Harar", title: "Tola Ooltota Nagaa Dargaggootaa", caption: "Dargaggoota tola ooltotaa dallaa seenaa Jagol biratti." },
        { image: "/images/502857545_674657315413823_489846477964214385_n.jpg", alt: "Miseensota poolisii Naannoo Hararii", title: "Qophii Qaamolee Nageenyaa", caption: "Qaamolee nageenyaa ol'aantummaa seeraa fi nagaa eegsisan." },
        { image: "/images/hararipace.jpg", alt: "Hoggantootaa fi poolisii qindoomina dirree irratti", title: "Qindoomina Dirree Nageenyaa", caption: "Hoggansa naannoo fi poolisii qindoomina hojii dirree irratti." },
        { image: "/images/recognaiton.jpg", alt: "Badhaasa beekamtii nagaa abbootii amantaa waliin", title: "Beekamtii Ijaarsa Nagaa", caption: "Gumaacha nagaa fi tokkummaaf godhameef beekamtii kennuu." },
        { image: "/images/recognation.jpg", alt: "Sirna badhaasa naannoo Hararii", title: "Sirna Badhaasa Naannoo", caption: "Hoggansa naannoo badhaasa tajaajila nagaa kennu." },
        { image: "/images/harar.jpg", alt: "Mallattoo magaalaa Harar", title: "Harar", caption: "Mallattoo Harar gaara magariisa irratti." },
        { image: "/images/city%20of%20peace.jpeg", alt: "Mooraa Magaalaa Nagaa Harar", title: "Magaalaa Nagaa Harar", caption: "Mooraa dhaabbilee mootummaa Harar." },
        { image: "/images/710253114_1031297152584931_6725352737510199055_n.jpg", alt: "Suuraa Harar galgala ol irraa", title: "Harar Galgala", caption: "Mul'ata nagaa magaalaa Harar galgala." },
        { image: "/images/859281256_1803216067630261_5942371720909492161_n.jpeg", alt: "Hambaa aadaa fi seenaa Harar", title: "Hambaa Seenaa Harar", caption: "Aadaa fi hambaa seenaa magaalaa Harar." },
      ],
    },
    contactSection: {
      eyebrow: "QUNNAMTII UUMMATAA",
      heading: "Quunnamsiisa fi Qunnamtii Uummataa",
      lead: "Gaaffii uummataa, qindoomina hawaasaa ykn qunnamtii seera qabeessaaf Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii quunnamaa.",
      addressLabel: "Teessoo Waajjiraa",
      hoursLabel: "Sa'aatii Hojii",
      phoneEmailLabel: "Bilbila fi Imeelii",
      socialLabel: "Miidiyaa Hawaasaa Seera Qabeessa",
      defaultAddress: "Harar, Naannoo Hararii, Itoophiyaa",
      defaultHours: "Sa'aatiin hojii CMS keessatti bulfama",
      verifiedContactPending: "Lakkoofsi bilbilaa fi imeeliin seera qabeessi erga CMS keessatti mirkanaa'anii asitti mul'atu.",
      facebookCta: "Fuula Facebook Seera Qabeessa",
      formTitle: "Ergaa Uummataa Ergaa",
      nameLabel: "Maqaa Guutuu *",
      emailLabel: "Imeelii ykn Lakkoofsa Bilbilaa *",
      subjectLabel: "Mata Duree *",
      subjectPlaceholder: "Mata duree filadhaa",
      subjects: [
        { value: "peace-building", label: "Ijaarsa Nagaa & Marii Hawaasaa" },
        { value: "public-security", label: "Gaaffii Nageenya Uummataa" },
        { value: "administration", label: "Dhimma Bulchiinsa & Seera Qabeessa" },
        { value: "other", label: "Gaaffii Waliigalaa" },
      ],
      messageLabel: "Ergaa *",
      submitLabel: "Ergaa Ergi",
      submittingLabel: "Ergamaa jira...",
      successMessage: "Galatoomaa. Ergaan keessan Biiroo gaheera.",
      errorMessage: "Ergaan hin ergamne. Odeeffannoo keessan mirkaneessaa irra deebi'aa yaalaa.",
      offlineFormMessage:
        "Teessoon API CMS (NEXT_PUBLIC_API_BASE_URL) bakka kanatti hin qindaa'in jira. Fuula Quunnamsiisaa ykn Facebook fayyadamaa.",
      networkErrorMessage: "Yeroo ammaa tajaajila ergaa argachuun hin danda'amne. Turtanii yaalaa.",
      validationMessage: "Maaloo iddoowwan dirqamaa hunda guutaa.",
    },
    backToTopLabel: "Gara oliitti deebi'i",
  },

  am: {
    heroSlides: [
      {
        eyebrow: "የሐረሪ ሕዝቦች ክልላዊ መንግሥት",
        title: "ሰላማዊና ደኅንነቱ የተጠበቀ የሐረሪ ክልል መገንባት",
        description:
          "በሐረሪ ክልላዊ መንግሥት ሰላምን ለማስፈን፣ ግጭትን ለመከላከል እና የሕዝብን ጸጥታ ለማጠናከር በጋራ እንሰራለን።",
        image: "/images/harar.jpg",
        alt: "አረንጓዴ ኮረብታዎችን የሚያሳይ የሐረር ምልክት",
        ctaLabel: "ቢሮውን ይወቁ",
        ctaPath: "/about",
        secondaryLabel: "ኃላፊነቶቻችን",
        secondaryPath: "#core-pillars",
      },
      {
        eyebrow: "የማኅበረሰብ ተሳትፎና ውይይት",
        title: "ሰላም በማኅበረሰብ ተሳትፎ ይጀምራል",
        description:
          "በማኅበረሰቦች መካከል ውይይትን፣ መግባባትንና ሰላማዊ አብሮነትን ማጠናከር።",
        image: "/images/citizen%20discsucion.jpg",
        alt: "ሽማግሌዎች፣ የሃይማኖት መሪዎችና ነዋሪዎች የተሳተፉበት የሐረሪ ክልል የማኅበረሰብ ውይይት መድረክ",
        ctaLabel: "ሰላም ግንባታን ይመልከቱ",
        ctaPath: "/peace-building",
        secondaryLabel: "የማኅበረሰብ ተሳትፎ",
        secondaryPath: "/community-engagement",
      },
      {
        eyebrow: "ግጭት መከላከልና መረጋጋት",
        title: "ግጭትን መከላከል፣ መረጋጋትን ማጠናከር",
        description:
          "ቀደምት ማስጠንቀቂያን፣ ሰላማዊ የግጭት አፈታትን እና ተቋማዊ ቅንጅትን መደገፍ።",
        image: "/images/hararnight.jpg",
        alt: "በምሽት የበራው ታሪካዊ የሐረር በርና የሕዝብ ስብስብ",
        ctaLabel: "ተጨማሪ ይወቁ",
        ctaPath: "/about",
        secondaryLabel: "የሕዝብ ጸጥታ",
        secondaryPath: "/public-security",
      },
    ],
    aboutSection: {
      eyebrow: "ስለ ቢሮው",
      heading: "ስለ ሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ",
      paragraphs: [
        "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ በሐረሪ ክልላዊ መንግሥት ውስጥ ሰላምን ለማስፈን፣ የሕዝብን ጸጥታ ለማጠናከር፣ ግጭቶችን ለመከላከልና ለመፍታት እና ሰላማዊ አብሮነትን ለማጎልበት ሥልጣን የተሰጠው ክልላዊ የመንግሥት ተቋም ነው።",
        "ቢሮው ከሚመለከታቸው የመንግሥት ተቋማት፣ የጸጥታ አካላት፣ የሃይማኖት ተቋማት፣ የአገር ሽማግሌዎች እና ሌሎች ባለድርሻ አካላት ጋር በመተባበር የሰላም ግንባታ ተነሳሽነቶችን ለማጠናከር፣ መግባባትን ለማጎልበት፣ የጸጥታ ቅንጅትን ለማሻሻል እና የተረጋጋና ሰላማዊ ማኅበረሰብን ለመደገፍ ይሰራል።",
        "በግጭት መከላከል፣ በቀደምት ማስጠንቀቂያ፣ በሰላም ትምህርት፣ በማኅበረሰብ ተሳትፎ፣ በውይይት እና በተቋማዊ ቅንጅት አማካኝነት ሁሉም ማኅበረሰቦች በጋራ የሚኖሩበትና ለክልሉ ልማት አስተዋጽኦ የሚያደርጉበት ሰላማዊ፣ ደኅንነቱ የተጠበቀና የተስማማ አካባቢ ለመፍጠር ይሰራል።",
      ],
      image: "/images/bureau-emblem.jpeg",
      imageAlt: "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ ይፋዊ ዓርማ እና ማኅተም",
      logoEyebrow: "የቢሮው ይፋዊ ተቋማዊ ዓርማ",
      establishedLabel: "የተመሠረተበት",
      establishedValue: "2014 ዓ.ም. / 2021 እ.ኤ.አ.",
      jurisdictionLabel: "የሥራ ክልል",
      jurisdictionValue: "ሐረሪ ክልላዊ መንግሥት",
      seatLabel: "ዋና መሥሪያ ቤት",
      seatValue: "ሐረር",
      imageCaption: "ሐረር — የሰላም ከተማ · የሐረሪ ሕዝቦች ክልላዊ መንግሥት",
      readMoreCta: "ተጨማሪ ያንብቡ",
      structureCta: "ተቋማዊ መዋቅር",
      visionLabel: "ራዕያችን",
      visionBody:
        "የሰብአዊ መብቶች፣ የሕግ የበላይነት፣ መልካም አስተዳደርና ዘላቂ መረጋጋት የተረጋገጠበት ሰላማዊና ደኅንነቱ የተጠበቀ የሐረሪ ክልል።",
      missionLabel: "ተልዕኳችን",
      missionBody:
        "በሁሉም ወረዳዎችና ቀበሌዎች ግጭት መከላከልን፣ ተጠያቂነት ያለው የጸጥታ ቅንጅትንና ዜጋ-ተኮር ሰላም ግንባታን ማጠናከር።",
    },
    pillarsSection: {
      eyebrow: "ዋና ዓላማዎች",
      heading: "ዋና ዋና ኃላፊነቶቻችን",
      lead: "ክልላዊ የሰላም ግንባታን፣ ቀደምት ማስጠንቀቂያንና ሕጋዊ የሕዝብ ጸጥታን የሚመሩ ሦስት የተሳሰሩ ተቋማዊ ምሰሶዎች።",
      cards: [
        {
          id: "peacebuilding",
          icon: "handshake",
          title: "ሰላም ግንባታ",
          description: "ሰላማዊ አብሮነትን፣ የሰላም ትምህርትን፣ ውይይትን፣ እርቅን እና የማኅበረሰብ ተሳትፎን ማጎልበት።",
          image: "/images/peace%20biulding.jpg",
          imageAlt: "የሀገር ሽማግሌዎችና የሃይማኖት መሪዎች በክልላዊ የሰላም ውይይት ላይ",
          ctaLabel: "ሰላም ግንባታን ይመልከቱ",
          path: "/peace-building",
        },
        {
          id: "conflict-prevention",
          icon: "messages",
          title: "ግጭት መከላከልና አፈታት",
          description: "ቀደምት ማስጠንቀቂያን፣ የግጭት ምንጮችን መለየትን፣ ሽምግልናንና ሰላማዊ አፈታትን መደገፍ።",
          image: "/images/with%20religion%20laeder.jpg",
          imageAlt: "የቢሮው አመራሮችና የሃይማኖት መሪዎች በታሪካዊው የሐረር በር ፊት",
          ctaLabel: "ግጭት መከላከልን ይመልከቱ",
          path: "/peace-building",
        },
        {
          id: "public-security",
          icon: "shield",
          title: "የሕዝብ ጸጥታ",
          description: "የጸጥታ ቅንጅትን፣ የሕዝብ ደኅንነትን፣ ተቋማዊ ትብብርንና የማኅበረሰብ ተሳትፎን ማጠናከር።",
          image: "/images/502857545_674657315413823_489846477964214385_n.jpg",
          imageAlt: "የሐረሪ ክልል የጸጥታና ፖሊስ አባላት በሰልፍ",
          ctaLabel: "የሕዝብ ጸጥታን ይመልከቱ",
          path: "/public-security",
        },
      ],
    },
    leadershipSection: {
      eyebrow: "የቢሮው አመራር",
      heading: "ከቢሮ ኃላፊው የተላለፈ መልዕክት",
      officeLabel: "የቢሮ ኃላፊ ጽሕፈት ቤት",
      verifiedBadge: "በCMS የታተመ",
      bureauHeadName: "ቶፊቅ መሐመድ",
      bureauHeadTitle: "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ ኃላፊ",
      bureauHeadPhoto: "/images/tofiq%20mohammed%20biro%20head.jpg",
      bureauHeadAlt: "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ ኃላፊ ቶፊቅ መሐመድ",
      emptyNotice:
        "የቢሮ ኃላፊው ሙሉ መልዕክት በእንግሊዝኛ፣ በአፋን ኦሮሞ እና በአማርኛ ለንባብ ቀርቧል።",
      hierarchyLabel: "ተቋማዊ የአመራር እርከኖች",
      hierarchyTiers: [
        { level: "ደረጃ 1", title: "ርዕሰ መስተዳድር፣ ምክትል ርዕሰ መስተዳድር እና የብልጽግና ፓርቲ ቅ/ጽ/ቤት ኃላፊ" },
        { level: "ደረጃ 2", title: "የሰላምና ፀጥታ ቢሮ ኃላፊ" },
        { level: "ደረጃ 3", title: "አራት የቢሮው ምክትል ኃላፊዎች" },
      ],
      readMoreCta: "ሙሉ መልዕክቱን ያንብቡ",
      viewLeadershipCta: "ሁሉንም አመራር ይመልከቱ",
    },
    responsibilitiesSection: {
      eyebrow: "የሥራ መስኮች",
      heading: "ተቋማዊ ኃላፊነቶቻችን",
      lead: "ክልላዊ ስምምነትን፣ ቀደምት ግጭት መከላከልንና ማኅበረሰብ አቀፍ ደኅንነትን የሚደግፉ የተቀናጁ የሥራ መስኮች።",
      readMoreCta: "ተጨማሪ ያንብቡ",
      disclaimer: "ይህ ማጠቃለያ ለሕዝብ መረጃ የተዘጋጀ ሲሆን ሕጋዊ ሥልጣኖች በክልል አዋጅ ይገዛሉ።",
      items: [
        {
          code: "01",
          icon: "peace",
          title: "ሰላም ግንባታና ሰላማዊ አብሮነት",
          description: "በሐረሪ ማኅበረሰቦች መካከል አካታች ውይይትን፣ እርቅንና መግባባትን ማመቻቸት።",
          image: "/images/peace%20biulding.jpg",
          imageAlt: "ሽማግሌዎችና የሃይማኖት መሪዎች በሰላም ውይይት ላይ",
          path: "/peace-building",
        },
        {
          code: "02",
          icon: "shield",
          title: "የሕዝብ ጸጥታና ደኅንነት",
          description: "ክልላዊ የደኅንነት ሥራዎችን ማቀናጀትና የዜጎችን ሕገ-መንግሥታዊ መብቶች መጠበቅ።",
          image: "/images/502857545_674657315413823_489846477964214385_n.jpg",
          imageAlt: "የክልሉ የጸጥታና ፖሊስ አባላት",
          path: "/public-security",
        },
        {
          code: "03",
          icon: "mediation",
          title: "ግጭት አፈታትና ሽምግልና",
          description: "ከአገር ሽማግሌዎችና ከአካባቢ ተቋማት ጋር በመተባበር አለመግባባቶችን በሰላማዊ መንገድ መፍታት።",
          image: "/images/with%20religion%20laeder.jpg",
          imageAlt: "የሃይማኖት መሪዎችና የቢሮው ተወካዮች",
          path: "/peace-building",
        },
        {
          code: "04",
          icon: "community",
          title: "ማኅበረሰብ አቀፍ ፖሊስና የሕዝብ ተሳትፎ",
          description: "የሰፈር መተማመንን፣ የበጎ ፈቃድ ሰላም ኮሚቴዎችንና የዜጎች አጋርነትን ማጠናከር።",
          image: "/images/volurner.jpg",
          imageAlt: "በሐረር የሰላም በጎ ፈቃደኛ ወጣቶች",
          path: "/community-engagement",
        },
        {
          code: "05",
          icon: "emergency",
          title: "ድንገተኛ ምላሽና ተቋማዊ ቅንጅት",
          description: "በወረዳዎችና ቀበሌዎች መካከል ፈጣን መረጃ ልውውጥና የተቀናጀ ምላሽ ማስጠበቅ።",
          image: "/images/hararipace.jpg",
          imageAlt: "የክልል አመራሮችና የጸጥታ አባላት በመስክ ቅንጅት",
          path: "/departments",
        },
        {
          code: "06",
          icon: "education",
          title: "የሰላም ትምህርትና ማኅበራዊ ስምምነት",
          description: "ብዝኃነትን፣ መቻቻልንና የሕግ የበላይነትን የሚያጎለብቱ የወጣቶችና የዜጎች ግንዛቤ መድረኮችን ማስፋት።",
          image: "/images/citizen%20discsucion.jpg",
          imageAlt: "የሐረሪ ነዋሪዎች የሕዝብ ግንዛቤና ውይይት መድረክ",
          path: "/community-engagement",
        },
      ],
    },
    stakeholdersSection: {
      eyebrow: "ትብብርና ቅንጅት",
      heading: "ለሰላም በጋራ መሥራት",
      lead: "ዘላቂ ሰላም በመንግሥት ተቋማት፣ በአገር ሽማግሌዎች፣ በሲቪክ ማኅበራትና በክልል አጋሮች የተቀናጀ ትብብር ላይ ይመሠረታል።",
      verifiedPartnersLabel: "አጋሮቻችን",
      visitSite: "ይፋዊ ድረ-ገጽ",
      groups: [
        { code: "01", title: "ክልላዊ የመንግሥት ተቋማት", description: "ከክልሉ ቢሮዎች፣ የፍትሕ አካላትና አስፈጻሚ መሥሪያ ቤቶች ጋር የተቀናጀ ሥራ።" },
        { code: "02", title: "ፖሊስና የሚመለከታቸው የጸጥታ ተቋማት", description: "የጋራ የሕዝብ ደኅንነት ዕቅድ፣ ቀደምት ማስጠንቀቂያና መብትን ያከበረ ቅንጅት።" },
        { code: "03", title: "የወረዳና የቀበሌ አስተዳደሮች", description: "በሰፈርና በአካባቢ አስተዳደር ደረጃ የሚሰሩ የመሠረታዊ ሰላም መዋቅሮች።" },
        { code: "04", title: "የሃይማኖት ተቋማትና የማኅበረሰብ መሪዎች", description: "መከባበርን፣ ርኅራኄንና ማኅበረሰባዊ እርቅን ለማጎልበት የጋራ ትብብር።" },
        { code: "05", title: "ሽማግሌዎችና ባህላዊ የግጭት አፈታት ተቋማት", description: "ማኅበራዊ ስምምነትን የሚጠብቁ ባህላዊ የሽምግልና ሥርዓቶችን መደገፍ።" },
        { code: "06", title: "የወጣቶችና የሴቶች ማኅበራት", description: "በማኅበረሰብ ሰላም ውይይቶችና ግንዛቤ ሥራዎች ላይ የወጣቶችና ሴቶች አመራር።" },
        { code: "07", title: "የሲቪል ማኅበረሰብ ድርጅቶች", description: "የጋራ የዜግነት ትምህርት፣ የሰላም ጥናትና የማኅበረሰብ ጥንካሬ ተነሳሽነቶች።" },
        { code: "08", title: "ጎረቤት ክልላዊ አስተዳደሮች", description: "ድንበር ተሻጋሪ የሰላም ውይይት፣ የጸጥታ ቅንጅትና የጋራ መረጋጋት ማዕቀፎች።" },
      ],
    },
    newsSection: {
      eyebrow: "ዜናዎችና መረጃዎች",
      heading: "ወቅታዊ ዜናዎችና መረጃዎች",
      lead: "ከቢሮው የታተሙ የዜና ዘገባዎች፣ የሰላም ውይይቶችና ይፋዊ ተግባራት።",
      publishedFallback: "የታተመ",
      categoryFallback: "ዜና",
      readMoreCta: "ተጨማሪ ያንብቡ",
      viewAllCta: "ሁሉንም ዜናዎች ይመልከቱ",
    },
    announcementsSection: {
      eyebrow: "የሕዝብ ማስታወቂያዎች",
      heading: "ማስታወቂያዎችና መርሐ-ግብሮች",
      lead: "በቢሮው የታተሙ ንቁ የሕዝብ ማስታወቂያዎች፣ መመሪያዎችና የታቀዱ መርሐ-ግብሮች።",
      announcementsTitle: "ይፋዊ ማስታወቂያዎች",
      eventsTitle: "መጪ መርሐ-ግብሮች",
      viewDetailsCta: "ዝርዝር ይመልከቱ",
      emptyEvents: "በአሁኑ ጊዜ የታተመ መጪ መርሐ-ግብር የለም።",
      dateTba: "ቀኑ ይገለጻል",
    },
    publicationsSection: {
      eyebrow: "ይፋዊ ሰነዶች",
      heading: "ህትመቶችና ግብዓቶች",
      lead: "የተረጋገጡ ሪፖርቶችን፣ ስትራቴጂካዊ ዕቅዶችን፣ ፖሊሲዎችንና የግንዛቤ ሰነዶችን ያውርዱ።",
      categoriesList: [
        "ሪፖርቶች",
        "ስትራቴጂካዊ ዕቅዶች",
        "ፖሊሲዎች",
        "መመሪያዎች",
        "ተቋማዊ ሰነዶች",
        "የሕዝብ ግንዛቤ ቁሳቁሶች",
      ],
      downloadCta: "ሰነድ ያውርዱ",
      viewAllCta: "ሁሉንም ህትመቶች ይመልከቱ",
      formatLabel: "PDF ሰነድ",
    },
    awarenessSection: {
      eyebrow: "የሕዝብ ግንዛቤ",
      heading: "የሰላም ባህል መገንባት",
      lead: "በሐረሪ ክልል ውስጥ በዜግነት ትምህርት፣ በመከባበር፣ በመቻቻልና በንቁ የሰፈር ውይይት ዘላቂ መረጋጋትን ማስቀጠል።",
      image: "/images/volurner.jpg",
      imageAlt: "በሐረር የጀጎል ግንብ አጠገብ የሰላም በጎ ፈቃደኛ ወጣቶች",
      themes: [
        { title: "የሰላም ትምህርት", desc: "ትምህርት ቤቶችን፣ ወጣቶችንና ሰፈሮችን በሰላማዊ የውይይት ክህሎቶች ማብቃት።" },
        { title: "መከባበርና መቻቻል", desc: "የሐረሪ ክልልን የባህል፣ የቋንቋና የእምነት ብዝኃነት ለጋራ ብልጽግና መሠረት ማድረግ።" },
        { title: "የማኅበረሰብ ውይይትና አብሮነት", desc: "መተማመንን፣ የሕዝብ ተሳትፎንና የጋራ ኃላፊነትን የሚያጠናክሩ የሰፈር ምክክሮች።" },
      ],
      ctaLabel: "የሕዝብ ግንዛቤ ቁሳቁሶችን ይመልከቱ",
    },
    gallerySection: {
      eyebrow: "የፎቶ ማዕከል",
      heading: "የሰላምና ጸጥታ እንቅስቃሴዎች",
      lead: "የሐረር ምልክቶች፣ የክልሉ አስተዳደር ግቢና የማኅበረሰብ ሰላም መድረኮች ፎቶዎች።",
      openLightboxLabel: "ምስሉን በትልቁ ይክፈቱ",
      viewGalleryCta: "ሙሉ የፎቶ ማዕከሉን ይክፈቱ",
      closeLabel: "ዝጋ",
      prevLabel: "ቀዳሚ ፎቶ",
      nextLabel: "ቀጣይ ፎቶ",
      items: [
        { image: "/images/citizen%20discsucion.jpg", alt: "የሐረር የማኅበረሰብ ሰላም ውይይት መድረክ", title: "የማኅበረሰብ ሰላም ውይይት", caption: "ነዋሪዎች፣ ሽማግሌዎችና የሃይማኖት መሪዎች በሰላም ውይይት ላይ።" },
        { image: "/images/peace%20biulding.jpg", alt: "ሽማግሌዎችና የሃይማኖት መሪዎች በእርቅ መድረክ", title: "የሽማግሌዎችና የሃይማኖት መሪዎች መድረክ", caption: "ለማኅበራዊ ስምምነት የጋራ ውይይትና ትብብር።" },
        { image: "/images/with%20religion%20laeder.jpg", alt: "የቢሮው አመራሮችና የሃይማኖት መሪዎች በሐረር በር ፊት", title: "በሐረር በር የጋራ አብሮነት", caption: "የቢሮው ልዑክና የሃይማኖት መሪዎች በጋራ።" },
        { image: "/images/volurner.jpg", alt: "በጀጎል ግንብ አጠገብ የሰላም በጎ ፈቃደኛ ወጣቶች", title: "የሰላም በጎ ፈቃደኛ ወጣቶች", caption: "ለሰፈር ደኅንነትና ግንዛቤ የሚሰሩ በጎ ፈቃደኛ ወጣቶች።" },
        { image: "/images/502857545_674657315413823_489846477964214385_n.jpg", alt: "የሐረሪ ክልል የጸጥታና ፖሊስ አባላት", title: "የሕዝብ ጸጥታ ዝግጁነት", caption: "የሕግ የበላይነትንና የዜጎችን ደኅንነት የሚያስከብሩ የጸጥታ አካላት።" },
        { image: "/images/hararipace.jpg", alt: "የክልል አመራሮችና የጸጥታ አባላት በመስክ ቅንጅት", title: "የጋራ የጸጥታ ቅንጅት", caption: "የክልል አመራሮችና የፖሊስ አባላት በመስክ የሥራ ቅንጅት።" },
        { image: "/images/recognaiton.jpg", alt: "የሰላም እውቅና ሽልማት ሥነ-ሥርዓት", title: "የሰላም እውቅና ሥነ-ሥርዓት", caption: "ለሰላምና አንድነት ላበረከቱት አስተዋጽኦ የተሰጠ እውቅና።" },
        { image: "/images/recognation.jpg", alt: "ከሐረሪ ሰንደቅ ዓላማ አጠገብ የተሰጠ ክልላዊ የእውቅና ሽልማት", title: "ክልላዊ የሰላም ሽልማት", caption: "በሰላምና በሕዝብ አገልግሎት የላቀ አፈጻጸም እውቅና።" },
        { image: "/images/harar.jpg", alt: "የሐረር ምልክት", title: "የሐረር ክልል ምልክት", caption: "በአረንጓዴ ኮረብታዎች ላይ የሚታየው የሐረር ምልክት።" },
        { image: "/images/city%20of%20peace.jpeg", alt: "የሐረር የሰላም ከተማ ግቢ", title: "የሰላም ከተማ አስተዳደር ግቢ", caption: "የሐረሪ ክልል የመንግሥት አስተዳደር ሕንፃዎችና አረንጓዴ ስፍራ።" },
        { image: "/images/710253114_1031297152584931_6725352737510199055_n.jpg", alt: "የሐረር ከተማ የምሽት አጠቃላይ እይታ", title: "ሐረር በምሽት እይታ", caption: "የሐረር ከተማ የምሽት ብርሃንና ሰላማዊ እንቅስቃሴ።" },
        { image: "/images/859281256_1803216067630261_5942371720909492161_n.jpeg", alt: "ታሪካዊ የሐረር የባህል ቅርስ ቤት", title: "የሐረር የባህል ቅርስ", caption: "የሐረርን ታሪካዊ ቅርስና ሰላማዊ ማንነት መጠበቅ።" },
      ],
    },
    contactSection: {
      eyebrow: "የሕዝብ ግንኙነት",
      heading: "መገናኛና የሕዝብ ግንኙነት",
      lead: "ለሕዝብ ጥያቄዎች፣ ለማኅበረሰብ ቅንጅት ወይም ለይፋዊ ደብዳቤዎች የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮን ያግኙ።",
      addressLabel: "የቢሮው አድራሻ",
      hoursLabel: "የሥራ ሰዓት",
      phoneEmailLabel: "ስልክና ኢሜይል",
      socialLabel: "ይፋዊ ማኅበራዊ ሚዲያ",
      defaultAddress: "ሐረር፣ የሐረሪ ሕዝቦች ክልላዊ መንግሥት፣ ኢትዮጵያ",
      defaultHours: "የሥራ ሰዓት በCMS ይተዳደራል",
      verifiedContactPending: "የተረጋገጡ ስልክ ቁጥሮችና ኢሜይሎች በCMS ሲታተሙ እዚህ ይታያሉ።",
      facebookCta: "ይፋዊ የFacebook ገጽ",
      formTitle: "የሕዝብ ጥያቄ ይላኩ",
      nameLabel: "ሙሉ ስም *",
      emailLabel: "ኢሜይል ወይም ስልክ ቁጥር *",
      subjectLabel: "ርዕሰ ጉዳይ *",
      subjectPlaceholder: "ርዕሰ ጉዳይ ይምረጡ",
      subjects: [
        { value: "peace-building", label: "ሰላም ግንባታና የማኅበረሰብ ውይይት" },
        { value: "public-security", label: "የሕዝብ ደኅንነትና ጸጥታ ጥያቄ" },
        { value: "administration", label: "አስተዳደራዊና ይፋዊ ደብዳቤ" },
        { value: "other", label: "አጠቃላይ የሕዝብ ጥያቄ" },
      ],
      messageLabel: "መልዕክት *",
      submitLabel: "ጥያቄውን ይላኩ",
      submittingLabel: "በመላክ ላይ...",
      successMessage: "እናመሰግናለን። መልዕክትዎ ለቢሮው ደርሷል።",
      errorMessage: "መልዕክቱን መላክ አልተቻለም። እባክዎ መረጃዎን አረጋግጠው እንደገና ይሞክሩ።",
      offlineFormMessage:
        "የCMS መገናኛ API (NEXT_PUBLIC_API_BASE_URL) በዚህ ቅድመ-እይታ አልተዋቀረም። እባክዎ የመገናኛ ገጹን ወይም ይፋዊ Facebook ገጻችንን ይጠቀሙ።",
      networkErrorMessage: "የቢሮውን የመገናኛ አገልግሎት ለጊዜው ማግኘት አልተቻለም። እባክዎ ቆይተው ይሞክሩ።",
      validationMessage: "እባክዎ ከመላክዎ በፊት አስፈላጊ መስኮችን ሁሉ ይሙሉ።",
    },
    backToTopLabel: "ወደ ላይ ተመለስ",
  },
};
