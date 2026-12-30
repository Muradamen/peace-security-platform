import type { LanguageCode, NewsArticle, NewsCategory } from "../types/cms";

interface LocalizedArticleContent {
  title: string;
  excerpt: string;
  body: string;
  categoryName: string;
  imageAlt: string;
  tags: string[];
}

interface StaticArticleSeed {
  id: number;
  slug: string;
  categorySlug: string;
  featured_image: string | null;
  gallery_images?: Array<{
    id: number;
    image: string;
    caption: Record<LanguageCode, string>;
    alt_text: Record<LanguageCode, string>;
    display_order: number;
  }>;
  is_featured: boolean;
  published_at: string;
  translations: Record<LanguageCode, LocalizedArticleContent>;
}

const STATIC_ARTICLE_SEEDS: StaticArticleSeed[] = [
  {
    id: 1001,
    slug: "joint-peace-security-dialogue-tahsas-2019",
    categorySlug: "peace-security-dialogue",
    featured_image: "/images/post.jpg",
    is_featured: true,
    published_at: "2026-12-10T09:00:00Z",
    translations: {
      am: {
        title: "በአንድነት ለዘላቂ ልማት በሚል መሪ ቃል የጋራ የፀጥታ ውይይት መድረክ ተካሄደ",
        excerpt:
          "ታህሳስ 1 ቀን 2019 ዓ.ም ከምስራቅ ኦሮሚያ ወረዳዎች፣ ከማያ ሲቲ ከተማና አካባቢዋ የተውጣጡ የተለያዩ አመራሮችና የፀጥታ አካላት የተሳተፉበት የጋራ የሰላምና ፀጥታ ውይይት መድረክ ተካሄደ።",
        categoryName: "የሰላምና ፀጥታ ውይይት",
        imageAlt:
          "የሐረሪ ክልል ሰላምና ፀጥታ አስተዳደር ቢሮ ኃላፊ ቶፊቅ መሀመድ፣ የሐረሪ ክልል ፖሊስ ኮሚሽን ኮሚሽነር አቶ አህመድ አብዲ እና አመራሮች በአንድነት ለዘላቂ ልማት በሚል የጋራ የፀጥታ ውይይት መድረክ ላይ",
        tags: ["ሰላምና ፀጥታ", "የጋራ ውይይት", "ሐረሪ", "ምስራቅ ኦሮሚያ", "ማያ ሲቲ"],
        body: [
          "ታህሳስ 1 ቀን 2019 ዓ.ም ከምስራቅ ኦሮሚያ ወረዳዎች፣ ከማያ ሲቲ ከተማና አካባቢዋ የተውጣጡ የተለያዩ አመራሮችና የፀጥታ አካላት የተሳተፉበት የጋራ የሰላምና ፀጥታ ውይይት መድረክ “በአንድነት ለዘላቂ ልማት” በሚል መሪ ቃል ተካሄደ።",
          "የውይይት መድረኩ ዋና ዓላማ በአጎራባች አካባቢዎች መካከል ያለውን የሰላምና ፀጥታ ትብብር ማጠናከር፣ የህዝብ ለህዝብ ግንኙነትን ማጎልበት፣ ለዘላቂ ሰላምና ልማት ምቹ ሁኔታ መፍጠር እንዲሁም ህገወጥ ተግባራትን በቅንጅት ለመከላከል ነው።",
          "በመድረኩ ላይ የሐረሪ ክልል ሰላምና ፀጥታ አስተዳደር ቢሮ ኃላፊ ቶፊቅ መሀመድ እና የሐረሪ ክልል ፖሊስ ኮሚሽን ኮሚሽነር አቶ አህመድ አብዲ ተገኝተው መልዕክት አስተላልፈዋል።",
          "ኃላፊዎቹ በመልዕክታቸው፣ በአጎራባች አካባቢዎች መካከል ያለውን የሰላምና ፀጥታ ትብብር ማጠናከር ለዘላቂ ልማት መሳካት ወሳኝ መሆኑን ገልጸዋል። በተጨማሪም የህዝብ ለህዝብ ግንኙነትን በማጎልበትና በፀጥታ ጉዳዮች ዙሪያ በጋራ በመስራት ለአካባቢው ልማት ምቹ ሁኔታ መፍጠር እንደሚገባ አሳስበዋል።",
          "በውይይቱ የተሳተፉት የፀጥታ አመራሮች በበኩላቸው፣ ሰላም ለሁሉም የልማት መሠረት መሆኑን በማንሳት፣ የአጎራባች አካባቢዎች የፀጥታ መዋቅሮችና ህብረተሰቡ በቅንጅት በመስራት የአካባቢውን ሰላምና መረጋጋት ማስጠበቅ እንደሚገባ ገልጸዋል።",
          "በተለይም በመረጃ ልውውጥ፣ በህግ ማስከበርና በልማት ሥራዎች ዙሪያ በተቀናጀ መልኩ ለመስራት የሚያስችሉ የጋራ አቅጣጫዎችን በማስቀመጥ፣ የተጀመረውን የአንድነትና የመተባበር መንፈስ በማስቀጠል ለአካባቢያቸው ሰላምና ዕድገት የበኩላቸውን ድርሻ ለመወጣት ቃል በመግባት መድረኩ ተጠናቋል።",
          "ሰላም ለሁሉም!\nሁሉም ለሰላም!",
        ].join("\n\n"),
      },
      om: {
        title:
          "Waltajjiin Marii Nageenyaa fi Tasgabbii Waloo Mata Duree \"Tokkummaadhaan Misooma Itti Fufiinsa Qabuuf\" Jedhuun Gaggeeffame",
        excerpt:
          "Muddee 1 bara 2019 A.L.I., hoggantoonnii fi qaamoleen nageenyaa aanaalee Oromiyaa Bahaa, Magaalaa Maayaa fi naannoo ishee irraa walitti dhufan waltajjii marii nageenyaa fi tasgabbii waloo gaggeessan.",
        categoryName: "Marii Nageenyaa fi Tasgabbii",
        imageAlt:
          "Hoogganaan Biiroo Bulchiinsa Nageenyaa fi Tasgabbii Naannoo Hararii Tofiq Mahaammad, Koomishinarri Poolisii Naannoo Hararii Obbo Ahimad Abdii fi hoggantoonni waltajjii marii nageenyaa waloo irratti",
        tags: ["Nageenyaa fi Tasgabbii", "Marii Waloo", "Hararii", "Oromiyaa Bahaa", "Magaalaa Maayaa"],
        body: [
          "Muddee 1 bara 2019 A.L.I., hoggantoonni garaagaraa fi qaamoleen nageenyaa aanaalee Oromiyaa Bahaa, Magaalaa Maayaa fi naannoo ishee irraa walitti dhufan kan irratti hirmaatan waltajjiin marii nageenyaa fi tasgabbii waloo mata duree “Tokkummaadhaan Misooma Itti Fufiinsa Qabuuf” jedhuun gaggeeffameera.",
          "Kaayyoon ijoon waltajjii marii kanaa tumsa nageenyaa fi tasgabbii naannolee ollaa gidduu jiru cimsuu, walitti dhufeenya uummataa fi uummataa guddisuu, nageenya waaraa fi misoomaaf haala mijataa uumuu akkasumas gochoota seeraan alaa qindoominaan ittisuudha.",
          "Waltajjicha irratti Hoogganaan Biiroo Bulchiinsa Nageenyaa fi Tasgabbii Naannoo Hararii Obbo Tofiq Mahaammad fi Koomishinarri Koomishinii Poolisii Naannoo Hararii Obbo Ahimad Abdii argamuun ergaa dabarsaniiru.",
          "Hoggantoonni kunneen ergaa isaaniitiin, tumsa nageenyaa fi tasgabbii naannolee ollaa gidduu jiru cimsuun milkaa'ina misooma itti fufiinsa qabuuf murteessaa ta'uu ibsaniiru. Dabalataanis, walitti dhufeenya uummataa guddisuu fi dhimmoota nageenyaa irratti waliin hojjechuun misooma naannichaaf haala mijataa uumuun akka barbaachisu hubachiisaniiru.",
          "Hoggantoonni nageenyaa marii kana irratti hirmaatan gama isaaniitiin, nageenyi bu'uura misooma hundaa ta'uu kaasuudhaan, caasaan nageenyaa naannolee ollaa fi hawaasni qindoominaan hojjechuun nageenyaa fi tasgabbii naannichaa eeguu akka qaban ibsaniiru.",
          "Keessattuu waljijjiirraa odeeffannoo, kabachiisa seeraa fi hojiiwwan misoomaa irratti bifa qindaa'een hojjechuuf kallattii waloo kaa'uudhaan, miira tokkummaa fi waliin hojjechuu jalqabame itti fufsiisuun nageenyaa fi guddina naannoo isaaniitiif gahee isaanii bahachuuf waadaa galuun waltajjichi xumurameera.",
          "Nagaa hundaaf!\nHundi nagaaf!",
        ].join("\n\n"),
      },
      en: {
        title:
          "Joint Peace and Security Dialogue Forum Held Under the Theme \"In Unity for Sustainable Development\"",
        excerpt:
          "On Tahsas 1, 2019 E.C., leaders and security officials from East Oromia woredas, Maya City, and surrounding areas convened a joint peace and security dialogue forum with Harari Region counterparts.",
        categoryName: "Peace & Security Dialogue",
        imageAlt:
          "Head of Harari Region Peace and Security Bureau Tofiq Mohammed, Harari Police Commissioner Ato Ahmed Abdi, and neighboring officials at the joint security dialogue forum",
        tags: ["Peace & Security", "Joint Dialogue", "Harari Region", "East Oromia", "Maya City"],
        body: [
          "On Tahsas 1, 2019 E.C., a joint peace and security dialogue forum bringing together leaders and security bodies from East Oromia woredas, Maya City, and surrounding areas was held under the theme \"In Unity for Sustainable Development.\"",
          "The primary objective of the dialogue forum was to strengthen peace and security cooperation among neighboring areas, enhance people-to-people relations, create favorable conditions for sustainable peace and development, and jointly prevent unlawful activities.",
          "Head of the Harari Region Peace and Security Administration Bureau Tofiq Mohammed and Commissioner of the Harari Region Police Commission Ato Ahmed Abdi attended the forum and delivered key messages.",
          "In their remarks, the officials stated that strengthening peace and security cooperation among neighboring areas is vital for achieving sustainable development. They also urged participants to bolster people-to-people relations and work together on security matters to create favorable conditions for local development.",
          "Participating security leaders, for their part, emphasized that peace is the foundation of all development, noting that neighboring security structures and the public must work in close coordination to preserve local peace and stability.",
          "The forum concluded with participants setting shared directions to work in an integrated manner on information exchange, law enforcement, and development initiatives, pledging to sustain the spirit of unity and cooperation and fulfill their share for peace and growth in their communities.",
          "Peace for all!\nAll for peace!",
        ].join("\n\n"),
      },
    },
  },
  {
    id: 1002,
    slug: "peace-values-interreligious-mothers-training-hidar-2019",
    categorySlug: "peace-values-awareness",
    featured_image: "/images/932529005_1132634862949397_681990908973090333_n.jpg",
    gallery_images: [
      {
        id: 2001,
        image: "/images/935907519_3020416185002536_6139893365142063969_n.jpeg",
        caption: {
          am: "በሰላምና ፀጥታ አስተዳደር ቢሮ የሰላም እሴት ዳይሬክቶሬት የግንዛቤ ማስጨበጫ መርሃ ግብር አቅራቢ መልዕክት ሲያስተላልፉ",
          om: "Qopheessaan sagantaa hubannoo uumuu Daayirektoreetii Duudhaa Nagaa ergaa yeroo dabarsan",
          en: "Peace Values Directorate representative addressing the inter-religious awareness training forum",
        },
        alt_text: {
          am: "የሰላም እሴት ዳይሬክቶሬት ተወካይ ከሐረሪ ክልል ኃይማኖት ተቋማት ጉባኤ ባነር ፊት ንግግር ሲያደርጉ",
          om: "Bakka bu'aan Daayirektoreetii Duudhaa Nagaa baannerii Mana Marii Dhaabbilee Amantaa Naannoo Hararii duratti haasaa yeroo taasisan",
          en: "Speaker from the Peace Values Directorate speaking in front of the Harari Region Inter-Religious Council forum banner",
        },
        display_order: 1,
      },
    ],
    is_featured: true,
    published_at: "2026-12-09T10:00:00Z",
    translations: {
      am: {
        title:
          "በሰላምና ፀጥታ አስተዳደር ቢሮ የሰላም እሴት ዳይሬክቶሬት ከሀረሪ ክልል ኃይማኖት ተቋማት ጉባኤ ጋር በጋራ በመሆን ከአባል ቤተ እምነት ለተውጣጡ እናቶች የግንዛቤ ማስጨበጫ ስልጠና ሰጠ",
        excerpt:
          "ህዳር 30 ቀን 2019 ዓ.ም የሰላም እሴት ዳይሬክቶሬት ከሀረሪ ክልል ኃይማኖት ተቋማት ጉባኤ ጋር በመሆን ከአባል ቤተ እምነት ለተውጣጡ እናቶች «ይቅርታ እና ሰላም በኃይማኖቶች አስተምህሮ» በሚል ርእሰ ጉዳይ የግንዛቤ ማስጨበጫ መርሃ ግብር አካሄደ።",
        categoryName: "የሰላም እሴትና ግንዛቤ",
        imageAlt:
          "የሐረሪ ክልል ኃይማኖት ተቋማት ጉባኤ ሰብሳቢ ሼክ አብዱሰላም ጂብሪል «ይቅርታና ሠላም በሃይማኖቶች አስተምህሮ» በሚል የግንዛቤ ማስጨበጫ መድረክ ላይ መልዕክት ሲያስተላልፉ",
        tags: ["የሰላም እሴት", "የኃይማኖት ተቋማት ጉባኤ", "እናቶች", "ይቅርታ እና ሰላም"],
        body: [
          "ህዳር 30 ቀን 2019 ዓ.ም በሰላምና ፀጥታ አስተዳደር ቢሮ የሰላም እሴት ዳይሬክቶሬት ከሀረሪ ክልል ኃይማኖት ተቋማት ጉባኤ ጋር በጋራ በመሆን ከአባል ቤተ እምነት ለተውጣጡ እናቶች ‹‹ይቅርታ እና ሰላም በኃይማኖቶች አስተምህሮ ›› በሚል ርእሰ ጉዳይ የግንዛቤ ማስጨበጫ መርሃ ግብር የተካሄደ ሲሆን",
          "በመድረኩ ላይ የተገኙት የሐረሪ ክልል ኃይማኖት ተቋማት ጉባኤ ሰብሳቢ ሼክ አብዱሰላም ጂብሪል ባደረጉት ንግግር እናቶች በቤተሰብና በማህበረሰብ ውስጥ ያላቸውን ከፍተኛ ተሰሚነት ተጠቅመው የሰላም እሴቶችን በማጎልበትና አብሮነትን በማጠናከር ረገድ የማይተካ ሚና እንዳላቸው ገልፀው ከሁሉም ቤተ እምነት ተወክለው ለመጡ እናቶች የእንኳን ደህና መጣችሁ መልካም ምኞት በማቅረብ በክልላችን ለተገኘው ዘላቂ ሰላምና የማህበረሰቡ የዳበረ ማህበራዊ መስተጋብር እና አብሮነት የክልላችንን ዘላቂ ሰላም እንዲሰፍን የእናቶች ሚና ከፍተኛ ነው ካሉ በኋላ አሁን ክልላችን የሚታወቅበትን የመቻቻል፣የአብሮነትና የመረዳዳት እሴት እንድናጠናክር አደራ በማለት መልእክታቸውን አስተላልፈዋል ፡፡",
          "የስልጠናው ዋና አላማም እናቶች በቤተሰብና በማህበረሰብ ውስጥ ያላቸውን ተሰሚነት ተጠቅመው የሰላም እሴቶችን በየ ቤተ እምነታቸው እንዲያጎለብቱ እና አብሮነትን እንዲያጠናክሩ ማስቻል ነው። በመድረኩ ላይ በሰላም ግንባታ፣ በግጭት አፈታት እና በሃይማኖቶች መካከል ያለውን መከባበርና መቻቻል ይበልጥ ማሳደግ በሚቻልባቸው ጉዳዮች ዙሪያ ሰፊ ውይይት ተደርጓል።",
          "በመጨረሻም ተሳታፊ እናቶች በበኩላቸው ያገኙትን ግንዛቤ ወደ ማህበረሰቡ በማውረድ በቤተሰብ ደረጃ ልጆችን በመልካም ስነ-ምግባር በማነፅ ለአካባቢያቸው ዘላቂ ሰላም የድርሻቸውን እንደሚወጡ የጋራ የአቋም መግለጫና ቃል ኪዳን በመግባት መርሃ ግበሩ ተጠናቋል ፡፡",
          "ሰላም ለሁሉም!!\nሁሉም ለሰላም!!",
        ].join("\n\n"),
      },
      om: {
        title:
          "Daayirektoreetii Duudhaa Nagaa fi Mana Marii Dhaabbilee Amantaa Naannoo Hararii Waliin Ta'uun Haadholiif Leenjiin Hubannoo Kenname",
        excerpt:
          "Sadaasa 30 bara 2019 A.L.I., Daayirektoreetii Duudhaa Nagaa Biiroo Bulchiinsa Nageenyaa fi Tasgabbii fi Manni Marii Dhaabbilee Amantaa Naannoo Hararii waliin ta'uun haadholii dhaabbilee amantaa miseensota irraa walitti dhufaniif sagantaa hubannoo uumuu gaggeessan.",
        categoryName: "Duudhaa Nagaa fi Hubannoo",
        imageAlt:
          "Dura Taa'aa Mana Marii Dhaabbilee Amantaa Naannoo Hararii Sheek Abdussalaam Jibriil sagantaa hubannoo uumuu haadholii irratti ergaa yeroo dabarsan",
        tags: ["Duudhaa Nagaa", "Mana Marii Amantaawwan", "Haadholii", "Dhiifamaafi Nagaa"],
        body: [
          "Sadaasa 30 bara 2019 A.L.I., Daayirektoreetii Duudhaa Nagaa Biiroo Bulchiinsa Nageenyaa fi Tasgabbii fi Manni Marii Dhaabbilee Amantaa Naannoo Hararii waliin ta'uun haadholii dhaabbilee amantaa miseensota irraa walitti dhufaniif mata duree “Dhiifamaafi Nagaa Barsiisa Amantaalee Keessatti” jedhuun sagantaan hubannoo uumuu gaggeeffameera.",
          "Waltajjicha irratti kan argaman Dura Taa'aan Mana Marii Dhaabbilee Amantaa Naannoo Hararii Sheek Abdussalaam Jibriil haasaa taasisaniin, haadholiin dhageettii guddaa maatii fi hawaasa keessatti qaban fayyadamuun duudhaa nagaa guddissuu fi tokkummaa cimsuu keessatti gahee bakka hin bu'amne qabaachuu ibsaniiru. Haadholii dhaabbilee amantaa hundaa irraa bakka bu'anii dhufaniif baga nagaan dhuftan jechuun, nagaa waaraa fi walitti dhufeenya hawaasaa cimaa naannoo keenyatti argame keessatti gaheen haadholii olaanaa ta'uu eeranii, duudhaa wal-danda'uu, tokkummaa fi wal-gargaarsa naannoon keenya ittiin beekamu akka cimsanu dhaamsa dabarsaniiru.",
          "Kaayyoon ijoon leenjichaa haadholiin dhageettii maatii fi hawaasa keessatti qaban fayyadamuun dhaabbilee amantaa isaanii keessatti duudhaa nagaa akka guddisanii fi tokkummaa akka cimsan dandeessisuudha. Waltajjicha irratti ijaarsa nagaa, hiikkaa waldhabdee fi dhimmoota wal-kabajuu fi wal-danda'uu amantaalee gidduu jiru caalaatti guddisuu danda'an irratti mariin bal'aan taasifameera.",
          "Dhuma irrattis, haadholiin hirmaatan gama isaaniitiin hubannoo argatan gara hawaasaatti gad-buusuun sadarkaa maatiitti ijoollee amala gaariin guddisuun nagaa waaraa naannoo isaaniitiif gahee isaanii akka bahan ibsa ejjennoo waloo fi waadaa galuun sagantichi xumurameera.",
          "Nagaa hundaaf!!\nHundi nagaaf!!",
        ].join("\n\n"),
      },
      en: {
        title:
          "Peace Values Directorate and Harari Inter-Religious Council Conduct Awareness Training for Mothers from Member Faith Institutions",
        excerpt:
          "On Hidar 30, 2019 E.C., the Peace Values Directorate of the Peace and Security Bureau and the Harari Region Inter-Religious Council jointly held an awareness program for mothers on \"Forgiveness and Peace in Religious Teachings.\"",
        categoryName: "Peace Values & Awareness",
        imageAlt:
          "Sheikh Abdusalam Jibril, Chairperson of the Harari Region Inter-Religious Council, addressing mothers at the awareness forum on forgiveness and peace",
        tags: ["Peace Values", "Inter-Religious Council", "Mothers", "Forgiveness & Peace"],
        body: [
          "On Hidar 30, 2019 E.C., the Peace Values Directorate of the Harari Region Peace and Security Administration Bureau, in collaboration with the Harari Region Inter-Religious Council, conducted an awareness-raising program for mothers drawn from member religious institutions under the theme \"Forgiveness and Peace in Religious Teachings.\"",
          "Speaking at the forum, Sheikh Abdusalam Jibril, Chairperson of the Harari Region Inter-Religious Council, stated that mothers play an irreplaceable role in strengthening values of peace and solidarity by utilizing their respected influence within families and communities. Extending a warm welcome to mothers representing all faith institutions, he emphasized that mothers' contribution has been vital to the region's lasting peace, strong social interaction, and cohesion, and urged everyone to further strengthen the region's hallmark values of tolerance, unity, and mutual support.",
          "The main objective of the training was to empower mothers to promote values of peace and strengthen solidarity across their respective religious institutions through their influence at the family and community levels. Extensive discussions were held on peacebuilding, conflict resolution, and ways to further advance mutual respect and tolerance among faiths.",
          "In conclusion, the participating mothers adopted a joint position statement and pledged to carry the awareness they gained down to the community, nurture children with sound moral character within the family, and fulfill their share for lasting peace in their neighborhoods.",
          "Peace for all!!\nAll for peace!!",
        ].join("\n\n"),
      },
    },
  },
  {
    id: 1003,
    slug: "peace-values-q2-checklist-discussion-hidar-2019",
    categorySlug: "peace-values-building",
    featured_image: "/images/929286893_1470013794498235_4362809507513938183_n.jpeg",
    is_featured: false,
    published_at: "2026-11-30T10:00:00Z",
    translations: {
      am: {
        title:
          "የሐረሪ ክልል የሰላም እሴት ግንባታ ዳይሬክቶሬት የ2019 ዓ.ም የሁለተኛ ሩብ ዓመት የሥራ ቼክሊስት ላይ ውይይት አካሄደ",
        excerpt:
          "ህዳር 21/2019 ዓ.ም የሰላም እሴት ግንባታ ዳይሬክቶሬት ከሰላም ቤተሰብ አባላት፣ ከሰላም እናቶች ኮሚቴ ሰብሳቢዎች፣ ከሰላም አምባሳደር ወጣቶችና ከወረዳ የሰላም እሴት ባለሙያዎች ጋር የሁለተኛ ሩብ ዓመት የሥራ ቼክሊስት ላይ ውይይት አካሄደ።",
        categoryName: "የሰላም እሴት ግንባታ",
        imageAlt:
          "የሐረሪ ክልል ሰላምና ፀጥታ አስተዳደር ቢሮ የሰላም እሴት ግንባታ ዳይሬክቶሬት አመራሮች የ2019 ዓ.ም የሁለተኛ ሩብ ዓመት የሥራ ቼክሊስት ውይይት ሲመሩ",
        tags: ["የሰላም እሴት ግንባታ", "ሁለተኛ ሩብ ዓመት", "አቶ ሁሴን ሱለይማን", "ሐረሪ"],
        body: [
          "ህዳር 21/2019 ዓ.ም የሐረሪ ክልል ሰላምና ፀጥታ አስተዳደር ቢሮ የሰላም እሴት ግንባታ ዳይሬክቶሬት የ2019 ዓ.ም የሁለተኛ ሩብ ዓመት የሥራ ቼክሊስት ላይ ከተለያዩ የሰላም አደረጃጀቶችና ባለድርሻ አካላት የሰላም ቤተሰብ አባላት፣ የሰላም እናቶች ኮሚቴ ሰብሳቢዎች፣ የሰላም አምባሳደር ወጣቶችና የወረዳ የሰላም እሴት ባለሙያዎች ጋር ውይይት አካሄደ።",
          "በውይይቱ ላይ የሰላም እሴት ግንባታ ዳይሬክቶሬት አቶ ሁሴን ሱለይማን እንደገለፁት፣ የመንግሥት የቀጣይ የትኩረት አቅጣጫ የሰላም ግንባታ ሲሆን፣ የሐረሪ ክልል ሰላምና ፀጥታ አስተዳደር ቢሮም በክልሉ የሚገኙ የማህበረሰብ አብሮነት፣ መቻቻል፣ መተባበር፣ ሰላምና መተሳሰብ እሴቶችን ለማጎልበትና ይበልጥ ለማጠናከር የተለያዩ ተግባራትን ለማከናወን እቅድ ተይዟል።",
          "የውይይቱ ዋና ዓላማ ሐረሪ ክልል የምትታወቅባቸውን የሰላም፣ የመቻቻልና የአብሮነት እሴቶች ይበልጥ ማጎልበት፣ ማህበረሰቡን የሰላም ባለቤት ማድረግ እንዲሁም በተግባራት አፈጻጸም ላይ የጋራ ግንዛቤ በመፍጠር በቅንጅት ወደ ሥራ ለመግባት መሆኑን ገልፀዋል።",
          "በመድረኩ ላይ በተለይ የሚከናወኑ ዋና ዋና ተግባራት ላይ ውይይት የተደረገ ሲሆን፣ እነዚህም፦\n• የማህበረሰብ ተኮር የምክክር መድረኮችን ማጠናከር፤\n• የሰላም አደረጃጀቶችን ማጥራትና ማጠናከር፤\n• ከሃይማኖት ተቋማትና ከሃይማኖት አባቶች ጋር በጋራ በሰላም ግንባታ ዙሪያ መሥራት፤\n• የብሔራዊ በጎ ፈቃድ ማህበረሰብ ልማት አገልግሎት ሥራዎችን መከታተልና ድጋፍ ማድረግ ናቸው።",
          "በአጠቃላይ የሰላም ግንባታ የመንግሥት ብቻ ሳይሆን የመላው ማህበረሰብ የጋራ ኃላፊነት በመሆኑ፣ ሁሉም አካላት በቅንጅት በመሥራት የክልሉን የሰላም፣ የመቻቻልና የአብሮነት እሴቶች ለማስቀጠል ንቁ ተሳትፎ ማድረግ እንደሚገባ በውይይቱ ላይ ትኩረት ተሰጥቶታል።",
        ].join("\n\n"),
      },
      om: {
        title:
          "Daayirektoreetiin Ijaarsa Duudhaa Nagaa Naannoo Hararii Cheekliistii Hojii Kurmaana Lammaffaa Bara 2019 Irratti Marii Gaggeesse",
        excerpt:
          "Sadaasa 21 bara 2019 A.L.I., Daayirektoreetiin Ijaarsa Duudhaa Nagaa miseensota Maatii Nagaa, dura taa'ota Koree Haadholii Nagaa, Ambaasaaddaroota Nagaa Dargaggootaa fi ogeeyyii aanaalee waliin cheekliistii hojii kurmaana 2ffaa irratti mari'ate.",
        categoryName: "Ijaarsa Duudhaa Nagaa",
        imageAlt:
          "Hoggantoonni Daayirektoreetii Ijaarsa Duudhaa Nagaa Biiroo Bulchiinsa Nageenyaa fi Tasgabbii Naannoo Hararii marii cheekliistii hojii kurmaana lammaffaa bara 2019 yeroo gaggeessan",
        tags: ["Ijaarsa Duudhaa Nagaa", "Kurmaana Lammaffaa", "Obbo Huseen Suleeymaan", "Hararii"],
        body: [
          "Sadaasa 21 bara 2019 A.L.I., Daayirektoreetiin Ijaarsa Duudhaa Nagaa Biiroo Bulchiinsa Nageenyaa fi Tasgabbii Naannoo Hararii cheekliistii hojii kurmaana lammaffaa bara 2019 irratti caasaalee nagaa fi qooda fudhattoota adda addaa, miseensota Maatii Nagaa, dura taa'ota Koree Haadholii Nagaa, Ambaasaaddaroota Nagaa Dargaggootaa fi ogeeyyii duudhaa nagaa aanaalee waliin marii gaggeesseera.",
          "Marii kana irratti Daayirektoreetii Ijaarsa Duudhaa Nagaa irraa Obbo Huseen Suleeymaan akka ibsanitti, xiyyeeffannoon mootummaa itti aanu ijaarsa nagaa yoo ta'u, Biiroon Bulchiinsa Nageenyaa fi Tasgabbii Naannoo Harariis tokkummaa hawaasaa, wal-danda'uu, wal-ta'iinsa, nagaa fi wal-yaaduu naannichaa guddissuu fi caalaatti cimsuuf hojiiwwan garaagaraa raawwachuuf karoora qabateera.",
          "Kaayyoon ijoon marii kanaa duudhaalee nagaa, wal-danda'uu fi tokkummaa Naannoon Hararii ittiin beekamtu caalaatti guddissuu, hawaasa abbaa nagaa taasisuu akkasumas raawwii hojii irratti hubannoo waloo uumuun qindoominaan gara hojiitti galuudha jedhan.",
          "Waltajjicha irratti keessattuu hojiiwwan ijoo raawwataman irratti mariin kan taasifame yoo ta'u, isaanis:\n• Waltajjiiwwan marii hawaasa irratti xiyyeeffatan cimsuu;\n• Caasaalee nagaa qulqulleessuu fi cimsuu;\n• Dhaabbilee amantaa fi abbootii amantaa waliin ijaarsa nagaa irratti waloon hojjechuu;\n• Hojiiwwan Tajaajila Misooma Hawaasaa Tola Ooltummaa Biyyaalessaa hordofuu fi deeggarsa taasisuudha.",
          "Waliigalatti ijaarsi nagaa gahee mootummaa qofa osoo hin taane itti gaafatamummaa waloo hawaasa guutuu waan ta'eef, qaamoleen hundi qindoominaan hojjechuun duudhaalee nagaa, wal-danda'uu fi tokkummaa naannichaa itti fufsiisuuf hirmaannaa cimaa taasisuu akka qaban mariicha irratti xiyyeeffannoon kennameera.",
        ].join("\n\n"),
      },
      en: {
        title:
          "Harari Region Peace Values Building Directorate Holds Discussion on 2019 E.C. Second-Quarter Work Checklist",
        excerpt:
          "On Hidar 21, 2019 E.C., the Peace Values Building Directorate held a second-quarter work checklist discussion with Peace Family members, Peace Mothers Committee chairs, Youth Peace Ambassadors, and woreda specialists.",
        categoryName: "Peace Values Building",
        imageAlt:
          "Officials of the Harari Region Peace and Security Bureau Peace Values Building Directorate leading the 2019 E.C. second-quarter work checklist discussion",
        tags: ["Peace Values Building", "Second Quarter", "Hussein Suleyman", "Harari Region"],
        body: [
          "On Hidar 21, 2019 E.C., the Peace Values Building Directorate of the Harari Region Peace and Security Administration Bureau held a discussion on its 2019 E.C. second-quarter operational checklist with diverse peace structures and stakeholders, including Peace Family members, Peace Mothers Committee chairpersons, Youth Peace Ambassadors, and woreda peace-value specialists.",
          "Speaking during the consultation, Ato Hussein Suleyman of the Peace Values Building Directorate noted that peacebuilding is the government's key priority moving forward and that the Harari Region Peace and Security Administration Bureau has planned various initiatives to promote and further strengthen community solidarity, tolerance, cooperation, peace, and mutual care across the region.",
          "He explained that the main objective of the discussion was to further strengthen the values of peace, tolerance, and unity for which Harari Region is known, make the community owners of peace, and build a shared understanding on activity execution so partners can enter implementation in coordination.",
          "The forum focused in particular on key operational priorities:\n• Strengthening community-centered consultation forums;\n• Refining and strengthening grassroots peace structures;\n• Working jointly with religious institutions and faith leaders on peacebuilding;\n• Monitoring and supporting National Volunteer Community Development Service activities.",
          "Overall, participants underscored that because peacebuilding is not solely the government's responsibility but a shared duty of the entire community, all stakeholders must work in coordination and actively participate to preserve the region's values of peace, tolerance, and unity.",
        ].join("\n\n"),
      },
    },
  },
  {
    id: 1004,
    slug: "nations-nationalities-peace-dialogue",
    categorySlug: "peace-building",
    featured_image: "/images/citizen%20discsucion.jpg",
    is_featured: false,
    published_at: "2026-12-02T10:00:00Z",
    translations: {
      am: {
        title: "በሰላማዊ አብሮ መኖርና በክልላዊ አንድነት ዙሪያ የውይይት መድረክ ተካሄደ",
        excerpt:
          "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ የሀገር ሽማግሌዎችን፣ የወጣት ተወካዮችን፣ የሲቪክ ተቋማትንና የክልል አመራሮችን ያሳተፈ ክልላዊ የውይይት መድረክ አካሄደ።",
        categoryName: "ሰላም ግንባታ",
        imageAlt: "በሐረሪ ክልል የማኅበረሰብ ሰላም ውይይት መድረክ ላይ የተገኙ ሽማግሌዎች፣ የሃይማኖት መሪዎችና ነዋሪዎች",
        tags: ["ሰላም ግንባታ", "የማኅበረሰብ ውይይት"],
        body: [
          "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ የሀገር ሽማግሌዎችን፣ የወጣት ተወካዮችን፣ የሲቪክ ተቋማትንና የክልል አመራሮችን ያሳተፈ ክልላዊ የውይይት መድረክ አካሂዷል።",
          "ተሳታፊዎቹ የሐረሪ ክልልን የረጅም ዘመን የሰላማዊ አብሮ መኖር ቅርስ ለመጠበቅ ገንቢ ውይይት፣ ብዝሃነትን ማክበርና የጋራ መግባባት ወሳኝ ሚና እንደሚጫወቱ አጽንኦት ሰጥተዋል።",
        ].join("\n\n"),
      },
      om: {
        title: "Waltajjiin Marii Waliin Jireenya Nagaa fi Tokkummaa Naannoo Gaggeeffame",
        excerpt:
          "Biiroon Nageenyaa fi Tasgabbii Naannoo Hararii waltajjii marii naannoo kan jaarsolii biyyaa, bakka bu'oota dargaggootaa fi dhaabbilee hawaasaa hirmaachise gaggeesseera.",
        categoryName: "Ijaarsa Nagaa",
        imageAlt: "Jaarsolii biyyaa, abbootii amantaa fi jiraattonni waltajjii marii hawaasaa Harar irratti",
        tags: ["Ijaarsa Nagaa", "Marii Hawaasaa"],
        body: [
          "Biiroon Nageenyaa fi Tasgabbii Naannoo Hararii waltajjii marii naannoo kan jaarsolii biyyaa, bakka bu'oota dargaggootaa, dhaabbilee siivikii fi hoggantoota naannoo walitti fide gaggeesseera.",
          "Hirmaattonni duudhaa waliin jireenya nagaa Naannoo Hararii eeguuf mariin ijaaraa, kabajaan wal-simachuu fi waliigalteen murteessaa ta'uu cimsanii ibsaniiru.",
        ].join("\n\n"),
      },
      en: {
        title: "Panel Discussion on Peaceful Coexistence and Regional Unity",
        excerpt:
          "The Harari Region Peace and Security Bureau convened a regional panel discussion bringing together community elders, youth representatives, civic institutions, and regional officials.",
        categoryName: "Peace Building",
        imageAlt: "Community dialogue forum in Harar bringing elders, religious leaders, women, and residents together",
        tags: ["Peace Building", "Community Dialogue"],
        body: [
          "The Harari Region Peace and Security Bureau convened a regional panel discussion bringing together community elders, youth representatives, civic institutions, and regional officials.",
          "Participants emphasized the vital role of constructive dialogue, respect for diversity, and mutual understanding in preserving Harari Region's longstanding heritage of peaceful coexistence.",
        ].join("\n\n"),
      },
    },
  },
];

function buildCategory(seed: StaticArticleSeed, lang: LanguageCode): NewsCategory {
  return {
    id: seed.id,
    slug: seed.categorySlug,
    name: seed.translations[lang].categoryName,
    name_en: seed.translations.en.categoryName,
    name_om: seed.translations.om.categoryName,
    name_am: seed.translations.am.categoryName,
  };
}

function toNewsArticle(seed: StaticArticleSeed, lang: LanguageCode): NewsArticle {
  const tr = seed.translations[lang] || seed.translations.en;
  return {
    id: seed.id,
    slug: seed.slug,
    category: buildCategory(seed, lang),
    tags: tr.tags,
    featured_image: seed.featured_image,
    featured_image_alt: tr.imageAlt,
    is_featured: seed.is_featured,
    status: "published",
    published_at: seed.published_at,
    translation: {
      language: lang,
      title: tr.title,
      excerpt: tr.excerpt,
      body: tr.body,
      seo_title: tr.title,
      seo_description: tr.excerpt,
    },
    gallery_images: (seed.gallery_images ?? []).map((img) => ({
      id: img.id,
      image: img.image,
      caption: img.caption[lang] || img.caption.en,
      alt_text: img.alt_text[lang] || img.alt_text.en,
      display_order: img.display_order,
    })),
    attachments: [],
    related_slugs: [],
    created_at: seed.published_at,
    updated_at: seed.published_at,
  };
}

export function getFallbackNewsArticles(lang: LanguageCode): NewsArticle[] {
  return STATIC_ARTICLE_SEEDS.map((seed) => toNewsArticle(seed, lang));
}

export function getFallbackNewsArticle(slug: string, lang: LanguageCode): NewsArticle | null {
  const found = STATIC_ARTICLE_SEEDS.find((seed) => seed.slug === slug);
  return found ? toNewsArticle(found, lang) : null;
}

export function mergeNewsArticles(
  cmsArticles: NewsArticle[] | null | undefined,
  lang: LanguageCode
): NewsArticle[] {
  const cmsList = cmsArticles ?? [];
  const fallbackList = getFallbackNewsArticles(lang);
  if (cmsList.length === 0) return fallbackList;

  const seenSlugs = new Set(cmsList.map((a) => a.slug));
  return [...cmsList, ...fallbackList.filter((item) => !seenSlugs.has(item.slug))];
}

export function formatArticleDate(
  iso: string | null | undefined,
  lang: LanguageCode,
  fallback = "",
  slug?: string
): string {
  if (slug === "joint-peace-security-dialogue-tahsas-2019") {
    if (lang === "am") return "ታህሳስ 1 ቀን 2019 ዓ.ም";
    if (lang === "om") return "Muddee 1 bara 2019";
    return "Tahsas 1, 2019 E.C.";
  }
  if (slug === "peace-values-interreligious-mothers-training-hidar-2019") {
    if (lang === "am") return "ህዳር 30 ቀን 2019 ዓ.ም";
    if (lang === "om") return "Sadaasa 30 bara 2019";
    return "Hidar 30, 2019 E.C.";
  }
  if (slug === "peace-values-q2-checklist-discussion-hidar-2019") {
    if (lang === "am") return "ህዳር 21 ቀን 2019 ዓ.ም";
    if (lang === "om") return "Sadaasa 21 bara 2019";
    return "Hidar 21, 2019 E.C.";
  }
  if (!iso) return fallback;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return fallback;
  return parsed.toLocaleDateString(lang === "am" ? "am-ET" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
