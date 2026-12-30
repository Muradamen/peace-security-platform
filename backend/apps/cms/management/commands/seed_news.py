from datetime import datetime, timezone as dt_timezone
from pathlib import Path
import shutil

from django.conf import settings
from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand

from apps.cms.modules.core.models import WorkflowStatusChoices
from apps.cms.modules.news.models import (
    NewsArticle,
    NewsArticleTranslation,
    NewsCategory,
    NewsImage,
    NewsTag,
)

CATEGORIES = [
    {
        "slug": "peace-security-dialogue",
        "name_en": "Peace & Security Dialogue",
        "name_om": "Marii Nageenyaa fi Tasgabbii",
        "name_am": "የሰላምና ፀጥታ ውይይት",
    },
    {
        "slug": "peace-values-awareness",
        "name_en": "Peace Values & Awareness",
        "name_om": "Duudhaa Nagaa fi Hubannoo",
        "name_am": "የሰላም እሴትና ግንዛቤ",
    },
    {
        "slug": "peace-values-building",
        "name_en": "Peace Values Building",
        "name_om": "Ijaarsa Duudhaa Nagaa",
        "name_am": "የሰላም እሴት ግንባታ",
    },
    {
        "slug": "peace-building",
        "name_en": "Peace Building",
        "name_om": "Ijaarsa Nagaa",
        "name_am": "ሰላም ግንባታ",
    },
]

TAGS = [
    ("peace-security", "Peace & Security"),
    ("joint-dialogue", "Joint Dialogue"),
    ("harari-region", "Harari Region"),
    ("east-oromia", "East Oromia"),
    ("maya-city", "Maya City"),
    ("peace-values", "Peace Values"),
    ("inter-religious-council", "Inter-Religious Council"),
    ("mothers", "Mothers"),
    ("forgiveness-peace", "Forgiveness & Peace"),
    ("peace-values-building", "Peace Values Building"),
    ("second-quarter", "Second Quarter"),
    ("hussein-suleyman", "Hussein Suleyman"),
    ("peace-building", "Peace Building"),
    ("community-dialogue", "Community Dialogue"),
]

ARTICLES = [
    {
        "slug": "joint-peace-security-dialogue-tahsas-2019",
        "category_slug": "peace-security-dialogue",
        "source_image": "post.jpg",
        "featured_image": "news/featured/2026/12/post.jpg",
        "featured_image_alt": "Head of Harari Region Peace and Security Bureau Tofiq Mohammed, Harari Police Commissioner Ato Ahmed Abdi, and neighboring officials at the joint security dialogue forum",
        "is_featured": True,
        "published_at": datetime(2026, 12, 10, 9, 0, tzinfo=dt_timezone.utc),
        "tag_slugs": ["peace-security", "joint-dialogue", "harari-region", "east-oromia", "maya-city"],
        "gallery_images": [],
        "translations": {
            "am": {
                "title": "በአንድነት ለዘላቂ ልማት በሚል መሪ ቃል የጋራ የፀጥታ ውይይት መድረክ ተካሄደ",
                "excerpt": "ታህሳስ 1 ቀን 2019 ዓ.ም ከምስራቅ ኦሮሚያ ወረዳዎች፣ ከማያ ሲቲ ከተማና አካባቢዋ የተውጣጡ የተለያዩ አመራሮችና የፀጥታ አካላት የተሳተፉበት የጋራ የሰላምና ፀጥታ ውይይት መድረክ ተካሄደ።",
                "body": "\n\n".join([
                    "ታህሳስ 1 ቀን 2019 ዓ.ም ከምስራቅ ኦሮሚያ ወረዳዎች፣ ከማያ ሲቲ ከተማና አካባቢዋ የተውጣጡ የተለያዩ አመራሮችና የፀጥታ አካላት የተሳተፉበት የጋራ የሰላምና ፀጥታ ውይይት መድረክ “በአንድነት ለዘላቂ ልማት” በሚል መሪ ቃል ተካሄደ።",
                    "የውይይት መድረኩ ዋና ዓላማ በአጎራባች አካባቢዎች መካከል ያለውን የሰላምና ፀጥታ ትብብር ማጠናከር፣ የህዝብ ለህዝብ ግንኙነትን ማጎልበት፣ ለዘላቂ ሰላምና ልማት ምቹ ሁኔታ መፍጠር እንዲሁም ህገወጥ ተግባራትን በቅንጅት ለመከላከል ነው።",
                    "በመድረኩ ላይ የሐረሪ ክልል ሰላምና ፀጥታ አስተዳደር ቢሮ ኃላፊ ቶፊቅ መሀመድ እና የሐረሪ ክልል ፖሊስ ኮሚሽን ኮሚሽነር አቶ አህመድ አብዲ ተገኝተው መልዕክት አስተላልፈዋል።",
                    "ኃላፊዎቹ በመልዕክታቸው፣ በአጎራባች አካባቢዎች መካከል ያለውን የሰላምና ፀጥታ ትብብር ማጠናከር ለዘላቂ ልማት መሳካት ወሳኝ መሆኑን ገልጸዋል። በተጨማሪም የህዝብ ለህዝብ ግንኙነትን በማጎልበትና በፀጥታ ጉዳዮች ዙሪያ በጋራ በመስራት ለአካባቢው ልማት ምቹ ሁኔታ መፍጠር እንደሚገባ አሳስበዋል።",
                    "በውይይቱ የተሳተፉት የፀጥታ አመራሮች በበኩላቸው፣ ሰላም ለሁሉም የልማት መሠረት መሆኑን በማንሳት፣ የአጎራባች አካባቢዎች የፀጥታ መዋቅሮችና ህብረተሰቡ በቅንጅት በመስራት የአካባቢውን ሰላምና መረጋጋት ማስጠበቅ እንደሚገባ ገልጸዋል።",
                    "በተለይም በመረጃ ልውውጥ፣ በህግ ማስከበርና በልማት ሥራዎች ዙሪያ በተቀናጀ መልኩ ለመስራት የሚያስችሉ የጋራ አቅጣጫዎችን በማስቀመጥ፣ የተጀመረውን የአንድነትና የመተባበር መንፈስ በማስቀጠል ለአካባቢያቸው ሰላምና ዕድገት የበኩላቸውን ድርሻ ለመወጣት ቃል በመግባት መድረኩ ተጠናቋል።",
                    "ሰላም ለሁሉም!\nሁሉም ለሰላም!",
                ]),
            },
            "om": {
                "title": 'Waltajjiin Marii Nageenyaa fi Tasgabbii Waloo Mata Duree "Tokkummaadhaan Misooma Itti Fufiinsa Qabuuf" Jedhuun Gaggeeffame',
                "excerpt": "Muddee 1 bara 2019 A.L.I., hoggantoonnii fi qaamoleen nageenyaa aanaalee Oromiyaa Bahaa, Magaalaa Maayaa fi naannoo ishee irraa walitti dhufan waltajjii marii nageenyaa fi tasgabbii waloo gaggeessan.",
                "body": "\n\n".join([
                    "Muddee 1 bara 2019 A.L.I., hoggantoonni garaagaraa fi qaamoleen nageenyaa aanaalee Oromiyaa Bahaa, Magaalaa Maayaa fi naannoo ishee irraa walitti dhufan kan irratti hirmaatan waltajjiin marii nageenyaa fi tasgabbii waloo mata duree “Tokkummaadhaan Misooma Itti Fufiinsa Qabuuf” jedhuun gaggeeffameera.",
                    "Kaayyoon ijoon waltajjii marii kanaa tumsa nageenyaa fi tasgabbii naannolee ollaa gidduu jiru cimsuu, walitti dhufeenya uummataa fi uummataa guddisuu, nageenya waaraa fi misoomaaf haala mijataa uumuu akkasumas gochoota seeraan alaa qindoominaan ittisuudha.",
                    "Waltajjicha irratti Hoogganaan Biiroo Bulchiinsa Nageenyaa fi Tasgabbii Naannoo Hararii Obbo Tofiq Mahaammad fi Koomishinarri Koomishinii Poolisii Naannoo Hararii Obbo Ahimad Abdii argamuun ergaa dabarsaniiru.",
                    "Hoggantoonni kunneen ergaa isaaniitiin, tumsa nageenyaa fi tasgabbii naannolee ollaa gidduu jiru cimsuun milkaa'ina misooma itti fufiinsa qabuuf murteessaa ta'uu ibsaniiru. Dabalataanis, walitti dhufeenya uummataa guddisuu fi dhimmoota nageenyaa irratti waliin hojjechuun misooma naannichaaf haala mijataa uumuun akka barbaachisu hubachiisaniiru.",
                    "Hoggantoonni nageenyaa marii kana irratti hirmaatan gama isaaniitiin, nageenyi bu'uura misooma hundaa ta'uu kaasuudhaan, caasaan nageenyaa naannolee ollaa fi hawaasni qindoominaan hojjechuun nageenyaa fi tasgabbii naannichaa eeguu akka qaban ibsaniiru.",
                    "Keessattuu waljijjiirraa odeeffannoo, kabachiisa seeraa fi hojiiwwan misoomaa irratti bifa qindaa'een hojjechuuf kallattii waloo kaa'uudhaan, miira tokkummaa fi waliin hojjechuu jalqabame itti fufsiisuun nageenyaa fi guddina naannoo isaaniitiif gahee isaanii bahachuuf waadaa galuun waltajjichi xumurameera.",
                    "Nagaa hundaaf!\nHundi nagaaf!",
                ]),
            },
            "en": {
                "title": 'Joint Peace and Security Dialogue Forum Held Under the Theme "In Unity for Sustainable Development"',
                "excerpt": "On Tahsas 1, 2019 E.C., leaders and security officials from East Oromia woredas, Maya City, and surrounding areas convened a joint peace and security dialogue forum with Harari Region counterparts.",
                "body": "\n\n".join([
                    'On Tahsas 1, 2019 E.C., a joint peace and security dialogue forum bringing together leaders and security bodies from East Oromia woredas, Maya City, and surrounding areas was held under the theme "In Unity for Sustainable Development."',
                    "The primary objective of the dialogue forum was to strengthen peace and security cooperation among neighboring areas, enhance people-to-people relations, create favorable conditions for sustainable peace and development, and jointly prevent unlawful activities.",
                    "Head of the Harari Region Peace and Security Administration Bureau Tofiq Mohammed and Commissioner of the Harari Region Police Commission Ato Ahmed Abdi attended the forum and delivered key messages.",
                    "In their remarks, the officials stated that strengthening peace and security cooperation among neighboring areas is vital for achieving sustainable development. They also urged participants to bolster people-to-people relations and work together on security matters to create favorable conditions for local development.",
                    "Participating security leaders, for their part, emphasized that peace is the foundation of all development, noting that neighboring security structures and the public must work in close coordination to preserve local peace and stability.",
                    "The forum concluded with participants setting shared directions to work in an integrated manner on information exchange, law enforcement, and development initiatives, pledging to sustain the spirit of unity and cooperation and fulfill their share for peace and growth in their communities.",
                    "Peace for all!\nAll for peace!",
                ]),
            },
        },
    },
    {
        "slug": "peace-values-interreligious-mothers-training-hidar-2019",
        "category_slug": "peace-values-awareness",
        "source_image": "932529005_1132634862949397_681990908973090333_n.jpg",
        "featured_image": "news/featured/2026/12/932529005_1132634862949397_681990908973090333_n.jpg",
        "featured_image_alt": "Sheikh Abdusalam Jibril, Chairperson of the Harari Region Inter-Religious Council, addressing mothers at the awareness forum on forgiveness and peace",
        "is_featured": True,
        "published_at": datetime(2026, 12, 9, 10, 0, tzinfo=dt_timezone.utc),
        "tag_slugs": ["peace-values", "inter-religious-council", "mothers", "forgiveness-peace"],
        "gallery_images": [
            {
                "source_image": "935907519_3020416185002536_6139893365142063969_n.jpeg",
                "image": "news/gallery/2026/12/935907519_3020416185002536_6139893365142063969_n.jpeg",
                "caption": "Peace Values Directorate representative addressing the inter-religious awareness training forum",
                "alt_text": "Speaker from the Peace Values Directorate speaking in front of the Harari Region Inter-Religious Council forum banner",
                "display_order": 1,
            }
        ],
        "translations": {
            "am": {
                "title": "በሰላምና ፀጥታ አስተዳደር ቢሮ የሰላም እሴት ዳይሬክቶሬት ከሀረሪ ክልል ኃይማኖት ተቋማት ጉባኤ ጋር በጋራ በመሆን ከአባል ቤተ እምነት ለተውጣጡ እናቶች የግንዛቤ ማስጨበጫ ስልጠና ሰጠ",
                "excerpt": "ህዳር 30 ቀን 2019 ዓ.ም የሰላም እሴት ዳይሬክቶሬት ከሀረሪ ክልል ኃይማኖት ተቋማት ጉባኤ ጋር በጋራ በመሆን ከአባል ቤተ እምነት ለተውጣጡ እናቶች «ይቅርታ እና ሰላም በኃይማኖቶች አስተምህሮ» በሚል ርእሰ ጉዳይ የግንዛቤ ማስጨበጫ መርሃ ግብር አካሄደ።",
                "body": "\n\n".join([
                    "ህዳር 30 ቀን 2019 ዓ.ም በሰላምና ፀጥታ አስተዳደር ቢሮ የሰላም እሴት ዳይሬክቶሬት ከሀረሪ ክልል ኃይማኖት ተቋማት ጉባኤ ጋር በጋራ በመሆን ከአባል ቤተ እምነት ለተውጣጡ እናቶች ‹‹ይቅርታ እና ሰላም በኃይማኖቶች አስተምህሮ ›› በሚል ርእሰ ጉዳይ የግንዛቤ ማስጨበጫ መርሃ ግብር የተካሄደ ሲሆን",
                    "በመድረኩ ላይ የተገኙት የሐረሪ ክልል ኃይማኖት ተቋማት ጉባኤ ሰብሳቢ ሼክ አብዱሰላም ጂብሪል ባደረጉት ንግግር እናቶች በቤተሰብና በማህበረሰብ ውስጥ ያላቸውን ከፍተኛ ተሰሚነት ተጠቅመው የሰላም እሴቶችን በማጎልበትና አብሮነትን በማጠናከር ረገድ የማይተካ ሚና እንዳላቸው ገልፀው ከሁሉም ቤተ እምነት ተወክለው ለመጡ እናቶች የእንኳን ደህና መጣችሁ መልካም ምኞት በማቅረብ በክልላችን ለተገኘው ዘላቂ ሰላምና የማህበረሰቡ የዳበረ ማህበራዊ መስተጋብር እና አብሮነት የክልላችንን ዘላቂ ሰላም እንዲሰፍን የእናቶች ሚና ከፍተኛ ነው ካሉ በኋላ አሁን ክልላችን የሚታወቅበትን የመቻቻል፣የአብሮነትና የመረዳዳት እሴት እንድናጠናክር አደራ በማለት መልእክታቸውን አስተላልፈዋል ፡፡",
                    "የስልጠናው ዋና አላማም እናቶች በቤተሰብና በማህበረሰብ ውስጥ ያላቸውን ተሰሚነት ተጠቅመው የሰላም እሴቶችን በየ ቤተ እምነታቸው እንዲያጎለብቱ እና አብሮነትን እንዲያጠናክሩ ማስቻል ነው። በመድረኩ ላይ በሰላም ግንባታ፣ በግጭት አፈታት እና በሃይማኖቶች መካከል ያለውን መከባበርና መቻቻል ይበልጥ ማሳደግ በሚቻልባቸው ጉዳዮች ዙሪያ ሰፊ ውይይት ተደርጓል።",
                    "በመጨረሻም ተሳታፊ እናቶች በበኩላቸው ያገኙትን ግንዛቤ ወደ ማህበረሰቡ በማውረድ በቤተሰብ ደረጃ ልጆችን በመልካም ስነ-ምግባር በማነፅ ለአካባቢያቸው ዘላቂ ሰላም የድርሻቸውን እንደሚወጡ የጋራ የአቋም መግለጫና ቃል ኪዳን በመግባት መርሃ ግበሩ ተጠናቋል ፡፡",
                    "ሰላም ለሁሉም!!\nሁሉም ለሰላም!!",
                ]),
            },
            "om": {
                "title": "Daayirektoreetii Duudhaa Nagaa fi Mana Marii Dhaabbilee Amantaa Naannoo Hararii Waliin Ta'uun Haadholiif Leenjiin Hubannoo Kenname",
                "excerpt": "Sadaasa 30 bara 2019 A.L.I., Daayirektoreetii Duudhaa Nagaa Biiroo Bulchiinsa Nageenyaa fi Tasgabbii fi Manni Marii Dhaabbilee Amantaa Naannoo Hararii waliin ta'uun haadholii dhaabbilee amantaa miseensota irraa walitti dhufaniif sagantaa hubannoo uumuu gaggeessan.",
                "body": "\n\n".join([
                    "Sadaasa 30 bara 2019 A.L.I., Daayirektoreetii Duudhaa Nagaa Biiroo Bulchiinsa Nageenyaa fi Tasgabbii fi Manni Marii Dhaabbilee Amantaa Naannoo Hararii waliin ta'uun haadholii dhaabbilee amantaa miseensota irraa walitti dhufaniif mata duree “Dhiifamaafi Nagaa Barsiisa Amantaalee Keessatti” jedhuun sagantaan hubannoo uumuu gaggeeffameera.",
                    "Waltajjicha irratti kan argaman Dura Taa'aan Mana Marii Dhaabbilee Amantaa Naannoo Hararii Sheek Abdussalaam Jibriil haasaa taasisaniin, haadholiin dhageettii guddaa maatii fi hawaasa keessatti qaban fayyadamuun duudhaa nagaa guddissuu fi tokkummaa cimsuu keessatti gahee bakka hin bu'amne qabaachuu ibsaniiru. Haadholii dhaabbilee amantaa hundaa irraa bakka bu'anii dhufaniif baga nagaan dhuftan jechuun, nagaa waaraa fi walitti dhufeenya hawaasaa cimaa naannoo keenyatti argame keessatti gaheen haadholii olaanaa ta'uu eeranii, duudhaa wal-danda'uu, tokkummaa fi wal-gargaarsa naannoon keenya ittiin beekamu akka cimsanu dhaamsa dabarsaniiru.",
                    "Kaayyoon ijoon leenjichaa haadholiin dhageettii maatii fi hawaasa keessatti qaban fayyadamuun dhaabbilee amantaa isaanii keessatti duudhaa nagaa akka guddisanii fi tokkummaa akka cimsan dandeessisuudha. Waltajjicha irratti ijaarsa nagaa, hiikkaa waldhabdee fi dhimmoota wal-kabajuu fi wal-danda'uu amantaalee gidduu jiru caalaatti guddisuu danda'an irratti mariin bal'aan taasifameera.",
                    "Dhuma irrattis, haadholiin hirmaatan gama isaaniitiin hubannoo argatan gara hawaasaatti gad-buusuun sadarkaa maatiitti ijoollee amala gaariin guddisuun nagaa waaraa naannoo isaaniitiif gahee isaanii akka bahan ibsa ejjennoo waloo fi waadaa galuun sagantichi xumurameera.",
                    "Nagaa hundaaf!!\nHundi nagaaf!!",
                ]),
            },
            "en": {
                "title": "Peace Values Directorate and Harari Inter-Religious Council Conduct Awareness Training for Mothers from Member Faith Institutions",
                "excerpt": 'On Hidar 30, 2019 E.C., the Peace Values Directorate of the Peace and Security Bureau and the Harari Region Inter-Religious Council jointly held an awareness program for mothers on "Forgiveness and Peace in Religious Teachings."',
                "body": "\n\n".join([
                    'On Hidar 30, 2019 E.C., the Peace Values Directorate of the Harari Region Peace and Security Administration Bureau, in collaboration with the Harari Region Inter-Religious Council, conducted an awareness-raising program for mothers drawn from member religious institutions under the theme "Forgiveness and Peace in Religious Teachings."',
                    "Speaking at the forum, Sheikh Abdusalam Jibril, Chairperson of the Harari Region Inter-Religious Council, stated that mothers play an irreplaceable role in strengthening values of peace and solidarity by utilizing their respected influence within families and communities. Extending a warm welcome to mothers representing all faith institutions, he emphasized that mothers' contribution has been vital to the region's lasting peace, strong social interaction, and cohesion, and urged everyone to further strengthen the region's hallmark values of tolerance, unity, and mutual support.",
                    "The main objective of the training was to empower mothers to promote values of peace and strengthen solidarity across their respective religious institutions through their influence at the family and community levels. Extensive discussions were held on peacebuilding, conflict resolution, and ways to further advance mutual respect and tolerance among faiths.",
                    "In conclusion, the participating mothers adopted a joint position statement and pledged to carry the awareness they gained down to the community, nurture children with sound moral character within the family, and fulfill their share for lasting peace in their neighborhoods.",
                    "Peace for all!!\nAll for peace!!",
                ]),
            },
        },
    },
    {
        "slug": "peace-values-q2-checklist-discussion-hidar-2019",
        "category_slug": "peace-values-building",
        "source_image": "929286893_1470013794498235_4362809507513938183_n.jpeg",
        "featured_image": "news/featured/2026/12/929286893_1470013794498235_4362809507513938183_n.jpeg",
        "featured_image_alt": "Officials of the Harari Region Peace and Security Bureau Peace Values Building Directorate leading the 2019 E.C. second-quarter work checklist discussion",
        "is_featured": False,
        "published_at": datetime(2026, 11, 30, 10, 0, tzinfo=dt_timezone.utc),
        "tag_slugs": ["peace-values-building", "second-quarter", "hussein-suleyman", "harari-region"],
        "gallery_images": [],
        "translations": {
            "am": {
                "title": "የሐረሪ ክልል የሰላም እሴት ግንባታ ዳይሬክቶሬት የ2019 ዓ.ም የሁለተኛ ሩብ ዓመት የሥራ ቼክሊስት ላይ ውይይት አካሄደ",
                "excerpt": "ህዳር 21/2019 ዓ.ም የሰላም እሴት ግንባታ ዳይሬክቶሬት ከሰላም ቤተሰብ አባላት፣ ከሰላም እናቶች ኮሚቴ ሰብሳቢዎች፣ ከሰላም አምባሳደር ወጣቶችና ከወረዳ የሰላም እሴት ባለሙያዎች ጋር የሁለተኛ ሩብ ዓመት የሥራ ቼክሊስት ላይ ውይይት አካሄደ።",
                "body": "\n\n".join([
                    "ህዳር 21/2019 ዓ.ም የሐረሪ ክልል ሰላምና ፀጥታ አስተዳደር ቢሮ የሰላም እሴት ግንባታ ዳይሬክቶሬት የ2019 ዓ.ም የሁለተኛ ሩብ ዓመት የሥራ ቼክሊስት ላይ ከተለያዩ የሰላም አደረጃጀቶችና ባለድርሻ አካላት የሰላም ቤተሰብ አባላት፣ የሰላም እናቶች ኮሚቴ ሰብሳቢዎች፣ የሰላም አምባሳደር ወጣቶችና የወረዳ የሰላም እሴት ባለሙያዎች ጋር ውይይት አካሄደ።",
                    "በውይይቱ ላይ የሰላም እሴት ግንባታ ዳይሬክቶሬት አቶ ሁሴን ሱለይማን እንደገለፁት፣ የመንግሥት የቀጣይ የትኩረት አቅጣጫ የሰላም ግንባታ ሲሆን፣ የሐረሪ ክልል ሰላምና ፀጥታ አስተዳደር ቢሮም በክልሉ የሚገኙ የማህበረሰብ አብሮነት፣ መቻቻል፣ መተባበር፣ ሰላምና መተሳሰብ እሴቶችን ለማጎልበትና ይበልጥ ለማጠናከር የተለያዩ ተግባራትን ለማከናወን እቅድ ተይዟል።",
                    "የውይይቱ ዋና ዓላማ ሐረሪ ክልል የምትታወቅባቸውን የሰላም፣ የመቻቻልና የአብሮነት እሴቶች ይበልጥ ማጎልበት፣ ማህበረሰቡን የሰላም ባለቤት ማድረግ እንዲሁም በተግባራት አፈጻጸም ላይ የጋራ ግንዛቤ በመፍጠር በቅንጅት ወደ ሥራ ለመግባት መሆኑን ገልፀዋል።",
                    "በመድረኩ ላይ በተለይ የሚከናወኑ ዋና ዋና ተግባራት ላይ ውይይት የተደረገ ሲሆን፣ እነዚህም፦\n• የማህበረሰብ ተኮር የምክክር መድረኮችን ማጠናከር፤\n• የሰላም አደረጃጀቶችን ማጥራትና ማጠናከር፤\n• ከሃይማኖት ተቋማትና ከሃይማኖት አባቶች ጋር በጋራ በሰላም ግንባታ ዙሪያ መሥራት፤\n• የብሔራዊ በጎ ፈቃድ ማህበረሰብ ልማት አገልግሎት ሥራዎችን መከታተልና ድጋፍ ማድረግ ናቸው።",
                    "በአጠቃላይ የሰላም ግንባታ የመንግሥት ብቻ ሳይሆን የመላው ማህበረሰብ የጋራ ኃላፊነት በመሆኑ፣ ሁሉም አካላት በቅንጅት በመሥራት የክልሉን የሰላም፣ የመቻቻልና የአብሮነት እሴቶች ለማስቀጠል ንቁ ተሳትፎ ማድረግ እንደሚገባ በውይይቱ ላይ ትኩረት ተሰጥቶታል።",
                ]),
            },
            "om": {
                "title": "Daayirektoreetiin Ijaarsa Duudhaa Nagaa Naannoo Hararii Cheekliistii Hojii Kurmaana Lammaffaa Bara 2019 Irratti Marii Gaggeesse",
                "excerpt": "Sadaasa 21 bara 2019 A.L.I., Daayirektoreetiin Ijaarsa Duudhaa Nagaa miseensota Maatii Nagaa, dura taa'ota Koree Haadholii Nagaa, Ambaasaaddaroota Nagaa Dargaggootaa fi ogeeyyii aanaalee waliin cheekliistii hojii kurmaana 2ffaa irratti mari'ate.",
                "body": "\n\n".join([
                    "Sadaasa 21 bara 2019 A.L.I., Daayirektoreetiin Ijaarsa Duudhaa Nagaa Biiroo Bulchiinsa Nageenyaa fi Tasgabbii Naannoo Hararii cheekliistii hojii kurmaana lammaffaa bara 2019 irratti caasaalee nagaa fi qooda fudhattoota adda addaa, miseensota Maatii Nagaa, dura taa'ota Koree Haadholii Nagaa, Ambaasaaddaroota Nagaa Dargaggootaa fi ogeeyyii duudhaa nagaa aanaalee waliin marii gaggeesseera.",
                    "Marii kana irratti Daayirektoreetii Ijaarsa Duudhaa Nagaa irraa Obbo Huseen Suleeymaan akka ibsanitti, xiyyeeffannoon mootummaa itti aanu ijaarsa nagaa yoo ta'u, Biiroon Bulchiinsa Nageenyaa fi Tasgabbii Naannoo Harariis tokkummaa hawaasaa, wal-danda'uu, wal-ta'iinsa, nagaa fi wal-yaaduu naannichaa guddissuu fi caalaatti cimsuuf hojiiwwan garaagaraa raawwachuuf karoora qabateera.",
                    "Kaayyoon ijoon marii kanaa duudhaalee nagaa, wal-danda'uu fi tokkummaa Naannoon Hararii ittiin beekamtu caalaatti guddissuu, hawaasa abbaa nagaa taasisuu akkasumas raawwii hojii irratti hubannoo waloo uumuun qindoominaan gara hojiitti galuudha jedhan.",
                    "Waltajjicha irratti keessattuu hojiiwwan ijoo raawwataman irratti mariin kan taasifame yoo ta'u, isaanis:\n• Waltajjiiwwan marii hawaasa irratti xiyyeeffatan cimsuu;\n• Caasaalee nagaa qulqulleessuu fi cimsuu;\n• Dhaabbilee amantaa fi abbootii amantaa waliin ijaarsa nagaa irratti waloon hojjechuu;\n• Hojiiwwan Tajaajila Misooma Hawaasaa Tola Ooltummaa Biyyaalessaa hordofuu fi deeggarsa taasisuudha.",
                    "Waliigalatti ijaarsi nagaa gahee mootummaa qofa osoo hin taane itti gaafatamummaa waloo hawaasa guutuu waan ta'eef, qaamoleen hundi qindoominaan hojjechuun duudhaalee nagaa, wal-danda'uu fi tokkummaa naannichaa itti fufsiisuuf hirmaannaa cimaa taasisuu akka qaban mariicha irratti xiyyeeffannoon kennameera.",
                ]),
            },
            "en": {
                "title": "Harari Region Peace Values Building Directorate Holds Discussion on 2019 E.C. Second-Quarter Work Checklist",
                "excerpt": "On Hidar 21, 2019 E.C., the Peace Values Building Directorate held a second-quarter work checklist discussion with Peace Family members, Peace Mothers Committee chairs, Youth Peace Ambassadors, and woreda specialists.",
                "body": "\n\n".join([
                    "On Hidar 21, 2019 E.C., the Peace Values Building Directorate of the Harari Region Peace and Security Administration Bureau held a discussion on its 2019 E.C. second-quarter operational checklist with diverse peace structures and stakeholders, including Peace Family members, Peace Mothers Committee chairpersons, Youth Peace Ambassadors, and woreda peace-value specialists.",
                    "Speaking during the consultation, Ato Hussein Suleyman of the Peace Values Building Directorate noted that peacebuilding is the government's key priority moving forward and that the Harari Region Peace and Security Administration Bureau has planned various initiatives to promote and further strengthen community solidarity, tolerance, cooperation, peace, and mutual care across the region.",
                    "He explained that the main objective of the discussion was to further strengthen the values of peace, tolerance, and unity for which Harari Region is known, make the community owners of peace, and build a shared understanding on activity execution so partners can enter implementation in coordination.",
                    "The forum focused in particular on key operational priorities:\n• Strengthening community-centered consultation forums;\n• Refining and strengthening grassroots peace structures;\n• Working jointly with religious institutions and faith leaders on peacebuilding;\n• Monitoring and supporting National Volunteer Community Development Service activities.",
                    "Overall, participants underscored that because peacebuilding is not solely the government's responsibility but a shared duty of the entire community, all stakeholders must work in coordination and actively participate to preserve the region's values of peace, tolerance, and unity.",
                ]),
            },
        },
    },
    {
        "slug": "nations-nationalities-peace-dialogue",
        "category_slug": "peace-building",
        "source_image": "citizen discsucion.jpg",
        "featured_image": "news/featured/2026/12/citizen_discussion.jpg",
        "featured_image_alt": "Community dialogue forum in Harar bringing elders, religious leaders, women, and residents together",
        "is_featured": False,
        "published_at": datetime(2026, 12, 2, 10, 0, tzinfo=dt_timezone.utc),
        "tag_slugs": ["peace-building", "community-dialogue"],
        "gallery_images": [],
        "translations": {
            "am": {
                "title": "በሰላማዊ አብሮ መኖርና በክልላዊ አንድነት ዙሪያ የውይይት መድረክ ተካሄደ",
                "excerpt": "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ የሀገር ሽማግሌዎችን፣ የወጣት ተወካዮችን፣ የሲቪክ ተቋማትንና የክልል አመራሮችን ያሳተፈ ክልላዊ የውይይት መድረክ አካሄደ።",
                "body": "\n\n".join([
                    "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ የሀገር ሽማግሌዎችን፣ የወጣት ተወካዮችን፣ የሲቪክ ተቋማትንና የክልል አመራሮችን ያሳተፈ ክልላዊ የውይይት መድረክ አካሂዷል።",
                    "ተሳታፊዎቹ የሐረሪ ክልልን የረጅም ዘመን የሰላማዊ አብሮ መኖር ቅርስ ለመጠበቅ ገንቢ ውይይት፣ ብዝሃነትን ማክበርና የጋራ መግባባት ወሳኝ ሚና እንደሚጫወቱ አጽንኦት ሰጥተዋል።",
                ]),
            },
            "om": {
                "title": "Waltajjiin Marii Waliin Jireenya Nagaa fi Tokkummaa Naannoo Gaggeeffame",
                "excerpt": "Biiroon Nageenyaa fi Tasgabbii Naannoo Hararii waltajjii marii naannoo kan jaarsolii biyyaa, bakka bu'oota dargaggootaa fi dhaabbilee hawaasaa hirmaachise gaggeesseera.",
                "body": "\n\n".join([
                    "Biiroon Nageenyaa fi Tasgabbii Naannoo Hararii waltajjii marii naannoo kan jaarsolii biyyaa, bakka bu'oota dargaggootaa, dhaabbilee siivikii fi hoggantoota naannoo walitti fide gaggeesseera.",
                    "Hirmaattonni duudhaa waliin jireenya nagaa Naannoo Hararii eeguuf mariin ijaaraa, kabajaan wal-simachuu fi waliigalteen murteessaa ta'uu cimsanii ibsaniiru.",
                ]),
            },
            "en": {
                "title": "Panel Discussion on Peaceful Coexistence and Regional Unity",
                "excerpt": "The Harari Region Peace and Security Bureau convened a regional panel discussion bringing together community elders, youth representatives, civic institutions, and regional officials.",
                "body": "\n\n".join([
                    "The Harari Region Peace and Security Bureau convened a regional panel discussion bringing together community elders, youth representatives, civic institutions, and regional officials.",
                    "Participants emphasized the vital role of constructive dialogue, respect for diversity, and mutual understanding in preserving Harari Region's longstanding heritage of peaceful coexistence.",
                ]),
            },
        },
    },
]


class Command(BaseCommand):
    help = "Seed verified multilingual news articles, categories, tags, and media files into the CMS database."

    def handle(self, *args, **options):
        frontend_images_dir = Path(settings.BASE_DIR).parent / "frontend" / "public" / "images"
        public_images_dir = (
            frontend_images_dir
            if frontend_images_dir.is_dir()
            else Path(settings.BASE_DIR).parent / "public" / "images"
        )
        media_root = Path(settings.MEDIA_ROOT)
        author = get_user_model().objects.order_by("id").first()

        categories = {}
        for item in CATEGORIES:
            cat, _ = NewsCategory.objects.update_or_create(
                slug=item["slug"],
                defaults={
                    "name_en": item["name_en"],
                    "name_om": item["name_om"],
                    "name_am": item["name_am"],
                },
            )
            categories[item["slug"]] = cat

        tags = {}
        for slug, name in TAGS:
            tag, _ = NewsTag.objects.get_or_create(slug=slug, defaults={"name": name})
            tags[slug] = tag

        for art_data in ARTICLES:
            src_img = public_images_dir / art_data["source_image"]
            dest_img = media_root / art_data["featured_image"]
            if src_img.is_file():
                dest_img.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(src_img, dest_img)

            article, _ = NewsArticle.objects.update_or_create(
                slug=art_data["slug"],
                defaults={
                    "category": categories[art_data["category_slug"]],
                    "status": WorkflowStatusChoices.PUBLISHED,
                    "published_at": art_data["published_at"],
                    "scheduled_publish_at": None,
                    "featured_image_alt": art_data["featured_image_alt"][:255],
                    "is_featured": art_data["is_featured"],
                    "author": author,
                    "published_by": author,
                },
            )
            if art_data["featured_image"] and article.featured_image.name != art_data["featured_image"]:
                NewsArticle.objects.filter(pk=article.pk).update(featured_image=art_data["featured_image"])

            article.tags.set([tags[s] for s in art_data["tag_slugs"]])

            for lang, tr in art_data["translations"].items():
                NewsArticleTranslation.objects.update_or_create(
                    article=article,
                    language=lang,
                    defaults={
                        "title": tr["title"][:255],
                        "excerpt": tr["excerpt"],
                        "body": tr["body"],
                        "seo_title": tr["title"][:255],
                        "seo_description": tr["excerpt"],
                    },
                )

            for img in art_data["gallery_images"]:
                src_gallery = public_images_dir / img["source_image"]
                dest_gallery = media_root / img["image"]
                if src_gallery.is_file():
                    dest_gallery.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copy2(src_gallery, dest_gallery)
                gallery_obj, created = NewsImage.objects.get_or_create(
                    article=article,
                    display_order=img["display_order"],
                    defaults={
                        "caption": img["caption"][:255],
                        "alt_text": img["alt_text"][:255],
                    },
                )
                NewsImage.objects.filter(pk=gallery_obj.pk).update(
                    image=img["image"],
                    caption=img["caption"][:255],
                    alt_text=img["alt_text"][:255],
                )

        self.stdout.write(self.style.SUCCESS("Seeded 4 multilingual news articles and media assets."))
