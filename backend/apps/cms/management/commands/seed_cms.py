import json
from pathlib import Path
import shutil

from django.conf import settings
from django.core.management.base import BaseCommand
from django.utils import timezone

from apps.cms.models import (
    PartnerOrganization,
    PartnerOrganizationTranslation,
    PartnerTypeChoices,
)
from apps.cms.modules.core.models import SiteSetting, WorkflowStatusChoices
from apps.cms.modules.pages.models import Page, PageKeyChoices, PageTranslation
from apps.cms.modules.services.models import (
    InstitutionalService,
    InstitutionalServiceTranslation,
    ServiceKindChoices,
)
from apps.cms.modules.social.models import SocialLink


class Command(BaseCommand):
    help = "Seed verified baseline institutional settings, official social link, services, and page skeletons."

    def handle(self, *args, **options):
        SiteSetting.objects.update_or_create(
            pk=1,
            defaults={
                "bureau_name_en": "Harari Region Peace and Security Bureau",
                "bureau_name_om": "Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
                "bureau_name_am": "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ",
                "extended_name_om": "Biiroo Bulchiinsa Nageenyaa fi Tasgabbii Naannoo Hararii",
                "short_name_en": "Harari Peace & Security Bureau",
                "short_name_om": "Biiroo Nageenyaa fi Tasgabbii",
                "short_name_am": "የሐረሪ ክልል ሰላምና ጸጥታ ቢሮ",
                "motto_en": "Peace for all!!\nAll for peace!!",
                "motto_om": "Nagaa hundaaf!!\nHundi nagaaf!!",
                "motto_am": "ሰላም ለሁሉም!!\nሁሉም ለሰላም!!",
            },
        )

        SocialLink.objects.get_or_create(
            platform="facebook",
            url="https://web.facebook.com/profile.php?id=100086086821577",
            defaults={
                "label": "Official Facebook Page",
                "is_verified": True,
                "is_active": True,
                "display_order": 1,
            },
        )

        services_seed = [
            (ServiceKindChoices.CORE_PRIORITY, "peace-building", "dove", "/peace-building", "Peace Building", "Ijaarsa Nagaa", "ሰላም ግንባታ"),
            (ServiceKindChoices.CORE_PRIORITY, "conflict-prevention", "shield", "/peace-building", "Conflict Prevention", "Ittisa Wal Dhabdee", "ግጭት መከላከል"),
            (ServiceKindChoices.CORE_PRIORITY, "conflict-resolution", "handshake", "/peace-building", "Conflict Resolution", "Hiikkaa Wal Dhabdee", "ግጭት አፈታት"),
            (ServiceKindChoices.CORE_PRIORITY, "public-security", "lock", "/public-security", "Public Security", "Nageenyaa fi Tasgabbii Uummataa", "የሕዝብ ጸጥታ"),
            (ServiceKindChoices.CORE_PRIORITY, "community-engagement", "users", "/community-engagement", "Community Engagement", "Hirmaannaa Hawaasaa", "የማኅበረሰብ ተሳትፎ"),
            (ServiceKindChoices.CORE_PRIORITY, "early-warning-response", "bell", "/peace-building", "Early Warning and Response", "Akeekkachiisa Duraa", "ቀደምት ማስጠንቀቂያና ምላሽ"),
            (ServiceKindChoices.DIGITAL_SERVICE, "digital-public-information", "info", "/news", "Public Information & Notices", "Odeeffannoo & Beeksisa Uummataa", "የሕዝብ መረጃና ማስታወቂያዎች"),
            (ServiceKindChoices.DIGITAL_SERVICE, "digital-publications-library", "file", "/publications", "Downloadable Public Documents", "Galmeewwan Uummataa", "የሚወርዱ ይፋዊ ሰነዶች"),
            (ServiceKindChoices.DIGITAL_SERVICE, "digital-contact-feedback", "mail", "/contact", "Public Contact & Feedback", "Quunnamtii & Yaada Uummataa", "የሕዝብ ግንኙነትና አስተያየት"),
            (ServiceKindChoices.DIGITAL_SERVICE, "digital-search-directory", "search", "/search", "Bureau Information Search", "Barbaacha Odeeffannoo Biiroo", "የቢሮ መረጃ ፍለጋ"),
        ]

        for order, (kind, slug, icon, target_url, en_t, om_t, am_t) in enumerate(services_seed, start=1):
            svc, _ = InstitutionalService.objects.get_or_create(
                slug=slug,
                defaults={
                    "service_kind": kind,
                    "icon_name": icon,
                    "target_url": target_url,
                    "display_order": order,
                    "is_active": True,
                },
            )
            for lang, title in [("en", en_t), ("om", om_t), ("am", am_t)]:
                InstitutionalServiceTranslation.objects.get_or_create(
                    service=svc,
                    language=lang,
                    defaults={
                        "title": title,
                        "description": f"{title} — Official institutional service of the Harari Region Peace and Security Bureau.",
                    },
                )

        pages_seed = [
            (PageKeyChoices.ABOUT, "about", "About Us", "Waa'ee Keenya", "ስለ እኛ"),
            (PageKeyChoices.MISSION_VISION, "mission-vision", "Mission and Vision", "Ergama & Mul'ata", "ራዕይና ተልዕኮ"),
            (PageKeyChoices.STRUCTURE, "structure", "Organizational Structure", "Caasaa Dhaabbataa", "ተቋማዊ መዋቅር"),
            (PageKeyChoices.PEACE_BUILDING, "peace-building", "Peace Building", "Ijaarsa Nagaa", "ሰላም ግንባታ"),
            (PageKeyChoices.PUBLIC_SECURITY, "public-security", "Public Security", "Nageenyaa fi Tasgabbii Uummataa", "የሕዝብ ጸጥታ"),
            (PageKeyChoices.COMMUNITY_ENGAGEMENT, "community-engagement", "Community Engagement", "Hirmaannaa Hawaasaa", "የማኅበረሰብ ተሳትፎ"),
        ]

        subtitles = {
            "en": "Harari Region Peace and Security Bureau",
            "om": "Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
            "am": "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ",
        }

        for order, (key, slug, en_t, om_t, am_t) in enumerate(pages_seed, start=1):
            page, _ = Page.objects.get_or_create(
                slug=slug,
                defaults={
                    "page_key": key,
                    "status": WorkflowStatusChoices.PUBLISHED,
                    "published_at": timezone.now(),
                    "display_order": order,
                },
            )
            for lang, title in [("en", en_t), ("om", om_t), ("am", am_t)]:
                PageTranslation.objects.get_or_create(
                    page=page,
                    language=lang,
                    defaults={
                        "title": title,
                        "subtitle": subtitles[lang],
                        "description": f"{title} — {subtitles[lang]}.",
                        "content": f"{title} content managed via Django CMS.",
                        "sections_json": json.loads("[]"),
                    },
                )

        frontend_public = Path(settings.BASE_DIR).parent / "frontend" / "public"
        public_root = frontend_public if frontend_public.is_dir() else Path(settings.BASE_DIR).parent / "public"
        media_root = Path(settings.MEDIA_ROOT)
        partners_seed = [
            {
                "slug": "ministry-of-peace",
                "partner_type": PartnerTypeChoices.GOVERNMENT,
                "source_logo": "assets/aistudio/mopcirclelogo_d1863764.webp",
                "logo": "partners/2026/12/mopcirclelogo_d1863764.webp",
                "display_order": 1,
                "translations": {
                    "en": (
                        "Ministry of Peace",
                        "Federal institutional partner collaborating with the Bureau on peacebuilding, conflict prevention, and national social cohesion.",
                    ),
                    "om": (
                        "Ministeera Nagaa",
                        "Qooda fudhataa mootummaa federaalaa kan ijaarsa nagaa, ittisa waldhabdee fi tokkummaa hawaasaa irratti Biiroo waliin qindoominaan hojjetu.",
                    ),
                    "am": (
                        "የሰላም ሚኒስቴር",
                        "ከቢሮው ጋር በሰላም ግንባታ፣ በግጭት መከላከልና በማኅበራዊ ትስስር ዙሪያ በቅንጅት የሚሠራ የፌዴራል አጋር ተቋም።",
                    ),
                },
            },
            {
                "slug": "harari-islamic-affairs-supreme-council",
                "partner_type": PartnerTypeChoices.CIVIC,
                "source_logo": "assets/aistudio/islamic_affairs_a5cffc2c.jpg",
                "logo": "partners/2026/12/islamic_affairs_a5cffc2c.jpg",
                "display_order": 2,
                "translations": {
                    "en": (
                        "Harari Region Islamic Affairs Supreme Council",
                        "Faith-based institutional partner working with the Bureau to promote tolerance, forgiveness, community dialogue, and lasting peace across Harari Region.",
                    ),
                    "om": (
                        "Mana Marii Olaanaa Dhimmoota Islaamummaa Naannoo Hararii",
                        "Dhaabbata amantaa naannichaa kan wal-danda'uu, dhiifamaa, marii hawaasaa fi nagaa waaraa Naannoo Hararii keessatti cimsuuf Biiroo waliin qindoominaan hojjetu.",
                    ),
                    "am": (
                        "የሐረሪ ክልል እስልምና ጉዳዮች ከፍተኛ ም/ቤት",
                        "በሐረሪ ክልል መቻቻልን፣ ይቅርታን፣ የማኅበረሰብ ውይይትንና ዘላቂ ሰላምን ለማጠናከር ከቢሮው ጋር በቅንጅት የሚሠራ የሃይማኖት ተቋም አጋር።",
                    ),
                },
            },
            {
                "slug": "inter-religious-council-harari",
                "partner_type": PartnerTypeChoices.CIVIC,
                "source_logo": "images/partner organization.jpg",
                "logo": "partners/2026/12/inter_religious_council.jpg",
                "display_order": 3,
                "translations": {
                    "en": (
                        "Inter-Religious Council of Harari Region — For Peace, Solidarity and Unity",
                        "Collaborating closely with the Bureau on inter-faith dialogue, reconciliation, and community peace education across Harari Region.",
                    ),
                    "om": (
                        "Mana Marii Amantaawwan Waloo Naannoo Hararii — Nagaa, Tokkummaa fi Wal-tumsuuf",
                        "Dhiifama, araaraa fi waliin jireenya nagaa uummata naannichaa gidduutti cimsuuf Biiroo keenya waliin qindoominaan hojjeta.",
                    ),
                    "am": (
                        "የሐረሪ ክልል የሃይማኖት ተቋማት ጉባኤ — ለሰላም፣ ለአብሮነትና ለአንድነት",
                        "በክልሉ ማኅበረሰቦች መካከል ይቅርታን፣ እርቅንና ሰላማዊ አብሮ መኖርን ለማጠናከር ከቢሮው ጋር በቅንጅት ይሠራል።",
                    ),
                },
            },
            {
                "slug": "harari-police-commission",
                "partner_type": PartnerTypeChoices.GOVERNMENT,
                "source_logo": "images/police commision.jpg",
                "logo": "partners/2026/12/harari_police_commission.jpg",
                "website_url": "https://web.facebook.com/hararipolice",
                "display_order": 4,
                "translations": {
                    "en": (
                        "Harari Police Commission",
                        "Statutory regional policing institution partnering with the Bureau on community policing, crime prevention, rule of law enforcement, and public safety coordination across Harari Region.",
                    ),
                    "om": (
                        "Komishinii Poolisii Naannoo Hararii",
                        "Dhaabbata poolisii naannichaa kan poolisii hawaasaa, ittisa yakkaa, ol'aantummaa seeraa fi qindoomina nageenya uummataa irratti Biiroo waliin hojjetu.",
                    ),
                    "am": (
                        "የሐረሪ ክልል ፖሊስ ኮሚሽን",
                        "ከቢሮው ጋር በማኅበረሰብ ፖሊስ አገልግሎት፣ በወንጀል መከላከል፣ በሕግ ማስከበርና በሕዝብ ደህንነት ቅንጅት ላይ በጋራ የሚሠራ የክልሉ ፖሊስ ተቋም።",
                    ),
                },
            },
        ]

        for p_item in partners_seed:
            src_logo = public_root / p_item["source_logo"]
            dest_logo = media_root / p_item["logo"]
            if src_logo.is_file():
                dest_logo.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(src_logo, dest_logo)

            partner, _ = PartnerOrganization.objects.update_or_create(
                slug=p_item["slug"],
                defaults={
                    "partner_type": p_item["partner_type"],
                    "website_url": p_item.get("website_url", ""),
                    "is_verified": True,
                    "is_active": True,
                    "display_order": p_item["display_order"],
                },
            )
            PartnerOrganization.objects.filter(pk=partner.pk).update(logo=p_item["logo"])

            for lang, (name, desc) in p_item["translations"].items():
                PartnerOrganizationTranslation.objects.update_or_create(
                    partner=partner,
                    language=lang,
                    defaults={
                        "name": name,
                        "description": desc,
                    },
                )

        self.stdout.write(self.style.SUCCESS("Seeded baseline Harari Peace & Security CMS data."))
