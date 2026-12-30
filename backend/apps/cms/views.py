from django.db.models import Q
from django.utils import timezone
from rest_framework import serializers, viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.models import RoleChoices, User
from apps.accounts.permissions import (
    GENERAL_CONTENT_ROLES,
    CanManageGeneralContent,
    HasCMSRole,
    IsCMSAdminOrSuperAdmin,
    user_has_any_role,
)
from apps.cms.modules.announcements.models import Announcement
from apps.cms.modules.announcements.views import AnnouncementSerializer
from apps.cms.modules.audit.models import AuditLog
from apps.cms.modules.audit.services import log_audit_event
from apps.cms.modules.audit.views import AuditLogSerializer
from apps.cms.modules.contact.models import ContactInfo
from apps.cms.modules.contact.views import ContactInfoSerializer
from apps.cms.modules.core.mixins import AuditedModelViewSetMixin
from apps.cms.modules.core.models import LanguageChoices, SiteSetting, WorkflowStatusChoices
from apps.cms.modules.gallery.models import GalleryAlbum
from apps.cms.modules.gallery.views import GalleryAlbumSerializer
from apps.cms.modules.news.models import NewsArticle
from apps.cms.modules.news.views import NewsArticleSerializer
from apps.cms.modules.pages.models import Page, PageKeyChoices
from apps.cms.modules.pages.views import PageSerializer
from apps.cms.modules.publications.models import Publication, PublicationAccessChoices
from apps.cms.modules.publications.views import PublicationSerializer
from apps.cms.modules.services.models import InstitutionalService, ServiceKindChoices
from apps.cms.modules.services.views import InstitutionalServiceSerializer
from apps.cms.modules.social.models import SocialLink
from apps.cms.modules.social.views import SocialLinkSerializer
from .models import (
    BureauStatistic,
    BureauStatisticTranslation,
    HeroSlide,
    HeroSlideTranslation,
    PartnerOrganization,
    PartnerOrganizationTranslation,
)


class SiteSettingSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSetting
        fields = [
            "id",
            "bureau_name_en",
            "bureau_name_om",
            "bureau_name_am",
            "extended_name_om",
            "use_extended_name_om",
            "short_name_en",
            "short_name_om",
            "short_name_am",
            "motto_en",
            "motto_om",
            "motto_am",
            "official_logo",
            "tagline_en",
            "tagline_om",
            "tagline_am",
            "show_motto_in_hero",
            "show_trilingual_motto_in_footer",
            "footer_copyright_en",
            "footer_copyright_om",
            "footer_copyright_am",
            "default_language",
            "maintenance_mode",
            "updated_at",
        ]


def build_institutional_identity_payload(site_setting: SiteSetting | None, lang: str, request=None) -> dict:
    resolved_lang = lang if lang in {c for c, _ in LanguageChoices.choices} else LanguageChoices.EN
    setting = site_setting or SiteSetting()

    logo_url = None
    if setting.pk and setting.official_logo:
        logo_url = request.build_absolute_uri(setting.official_logo.url) if request else setting.official_logo.url

    return {
        "language": resolved_lang,
        "bureau_name": setting.get_bureau_name(resolved_lang),
        "short_name": setting.get_short_name(resolved_lang),
        "tagline": setting.get_tagline(resolved_lang),
        "motto": setting.get_motto(resolved_lang),
        "logo_url": logo_url,
        "show_motto_in_hero": setting.show_motto_in_hero,
        "show_trilingual_motto_in_footer": setting.show_trilingual_motto_in_footer,
        "footer_copyright": setting.get_footer_copyright(resolved_lang),
        "names": {
            "en": setting.bureau_name_en,
            "om": setting.get_bureau_name("om"),
            "am": setting.bureau_name_am,
            "short_en": setting.short_name_en,
            "short_om": setting.short_name_om,
            "short_am": setting.short_name_am,
            "extended_om": setting.extended_name_om,
            "use_extended_name_om": setting.use_extended_name_om,
        },
        "mottos": {
            "en": setting.motto_en,
            "om": setting.motto_om,
            "am": setting.motto_am,
        },
        "taglines": {
            "en": setting.tagline_en,
            "om": setting.tagline_om,
            "am": setting.tagline_am,
        },
        "copyrights": {
            "en": setting.footer_copyright_en,
            "om": setting.footer_copyright_om,
            "am": setting.footer_copyright_am,
        },
    }


class InstitutionalIdentityAPIView(APIView):
    """Centralized institutional names, trilingual motto, logo, tagline, and copyright settings."""

    def get_permissions(self):
        if self.request.method in {"GET", "HEAD", "OPTIONS"}:
            return [AllowAny()]
        return [IsCMSAdminOrSuperAdmin()]

    def get(self, request):
        lang = request.query_params.get("lang", "en")
        setting = SiteSetting.objects.first()
        return Response(build_institutional_identity_payload(setting, lang, request))

    def patch(self, request):
        setting, _ = SiteSetting.objects.get_or_create(pk=1)
        serializer = SiteSettingSerializer(setting, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        updated = serializer.save()
        log_audit_event(
            user=request.user,
            action="update_institutional_identity",
            object_type="core.SiteSetting",
            object_id=str(updated.pk),
            object_repr=str(updated),
            details={"fields": list(request.data.keys())},
            request=request,
        )
        lang = request.query_params.get("lang", updated.default_language)
        return Response(build_institutional_identity_payload(updated, lang, request))

    def put(self, request):
        return self.patch(request)


class HeroSlideTranslationSerializer(serializers.ModelSerializer):
    class Meta:
        model = HeroSlideTranslation
        fields = [
            "language",
            "title",
            "subtitle",
            "description",
            "alt_text",
            "cta_title",
            "cta_url",
            "secondary_cta_title",
            "secondary_cta_url",
        ]


class HeroSlideSerializer(serializers.ModelSerializer):
    translation = serializers.SerializerMethodField()

    class Meta:
        model = HeroSlide
        fields = ["id", "slug", "image", "display_order", "start_date", "end_date", "is_active", "translation"]

    def get_translation(self, obj: HeroSlide):
        req = self.context.get("request")
        lang = req.query_params.get("lang", "en") if req else "en"
        trans = obj.get_translation(lang)
        if not trans:
            return None
        data = HeroSlideTranslationSerializer(trans).data
        data["is_fallback"] = trans.language != lang
        return data


class BureauStatisticTranslationSerializer(serializers.ModelSerializer):
    class Meta:
        model = BureauStatisticTranslation
        fields = ["language", "label", "unit_note"]


class BureauStatisticSerializer(serializers.ModelSerializer):
    translation = serializers.SerializerMethodField()

    class Meta:
        model = BureauStatistic
        fields = ["id", "slug", "value", "source_reference", "is_verified", "display_order", "translation"]

    def get_translation(self, obj: BureauStatistic):
        req = self.context.get("request")
        lang = req.query_params.get("lang", "en") if req else "en"
        trans = obj.get_translation(lang)
        return BureauStatisticTranslationSerializer(trans).data if trans else None


def get_active_hero_slides_queryset():
    now = timezone.now()
    return (
        HeroSlide.objects.prefetch_related("translations")
        .filter(is_active=True)
        .filter(Q(start_date__isnull=True) | Q(start_date__lte=now))
        .filter(Q(end_date__isnull=True) | Q(end_date__gte=now))
        .order_by("display_order", "-created_at")
    )


class HeroSlideViewSet(AuditedModelViewSetMixin, viewsets.ModelViewSet):
    serializer_class = HeroSlideSerializer
    lookup_field = "slug"
    audit_prefix = "hero_slide"

    def get_queryset(self):
        user = self.request.user
        if self.action in {"update", "partial_update", "destroy"} and user.is_authenticated and user.is_active:
            return HeroSlide.objects.prefetch_related("translations").all()
        if user_has_any_role(user, GENERAL_CONTENT_ROLES) and self.request.query_params.get("include_inactive") == "1":
            return HeroSlide.objects.prefetch_related("translations").all()
        return get_active_hero_slides_queryset()

    def get_permissions(self):
        if self.action in {"list", "retrieve"}:
            return [AllowAny()]
        return [CanManageGeneralContent()]


class BureauStatisticViewSet(AuditedModelViewSetMixin, viewsets.ModelViewSet):
    serializer_class = BureauStatisticSerializer
    lookup_field = "slug"
    audit_prefix = "statistic"

    def get_queryset(self):
        user = self.request.user
        if self.action in {"update", "partial_update", "destroy"} and user.is_authenticated and user.is_active:
            return BureauStatistic.objects.prefetch_related("translations").all()
        if user_has_any_role(user, GENERAL_CONTENT_ROLES) and self.request.query_params.get("include_unverified") == "1":
            return BureauStatistic.objects.prefetch_related("translations").all()
        return BureauStatistic.objects.prefetch_related("translations").filter(is_active=True, is_verified=True)

    def get_permissions(self):
        if self.action in {"list", "retrieve"}:
            return [AllowAny()]
        return [CanManageGeneralContent()]


class PartnerOrganizationTranslationSerializer(serializers.ModelSerializer):
    class Meta:
        model = PartnerOrganizationTranslation
        fields = ["language", "name", "description"]


class PartnerOrganizationSerializer(serializers.ModelSerializer):
    translation = serializers.SerializerMethodField()

    class Meta:
        model = PartnerOrganization
        fields = ["id", "slug", "partner_type", "logo", "website_url", "is_verified", "display_order", "translation"]

    def get_translation(self, obj: PartnerOrganization):
        req = self.context.get("request")
        lang = req.query_params.get("lang", "en") if req else "en"
        trans = obj.get_translation(lang)
        return PartnerOrganizationTranslationSerializer(trans).data if trans else None


class PartnerOrganizationViewSet(AuditedModelViewSetMixin, viewsets.ModelViewSet):
    serializer_class = PartnerOrganizationSerializer
    lookup_field = "slug"
    filterset_fields = ["partner_type", "is_verified", "is_active"]
    audit_prefix = "partner"

    def get_queryset(self):
        user = self.request.user
        if self.action in {"update", "partial_update", "destroy"} and user.is_authenticated and user.is_active:
            return PartnerOrganization.objects.prefetch_related("translations").all()
        if user_has_any_role(user, GENERAL_CONTENT_ROLES) and self.request.query_params.get("include_unverified") == "1":
            return PartnerOrganization.objects.prefetch_related("translations").all()
        return PartnerOrganization.objects.prefetch_related("translations").filter(is_active=True, is_verified=True)

    def get_permissions(self):
        if self.action in {"list", "retrieve"}:
            return [AllowAny()]
        return [CanManageGeneralContent()]


class HomepageAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        now = timezone.now()
        lang = request.query_params.get("lang", "en")
        ctx = {"request": request}

        site_setting = SiteSetting.objects.first()
        slides = get_active_hero_slides_queryset()

        published_pages = Page.objects.prefetch_related("translations").filter(
            status=WorkflowStatusChoices.PUBLISHED
        ).filter(Q(scheduled_publish_at__isnull=True) | Q(scheduled_publish_at__lte=now))
        pages_by_key = {p.page_key: p for p in published_pages}

        core_services = InstitutionalService.objects.prefetch_related("translations").filter(
            is_active=True, service_kind=ServiceKindChoices.CORE_PRIORITY
        )[:6]
        digital_services = InstitutionalService.objects.prefetch_related("translations").filter(
            is_active=True, service_kind=ServiceKindChoices.DIGITAL_SERVICE
        )[:6]

        latest_news = (
            NewsArticle.objects.select_related("category")
            .prefetch_related("translations", "tags")
            .filter(status=WorkflowStatusChoices.PUBLISHED)
            .filter(Q(scheduled_publish_at__isnull=True) | Q(scheduled_publish_at__lte=now))[:6]
        )
        base_announcements = (
            Announcement.objects.prefetch_related("translations")
            .filter(status=WorkflowStatusChoices.PUBLISHED)
            .filter(Q(scheduled_publish_at__isnull=True) | Q(scheduled_publish_at__lte=now))
            .filter(Q(expires_at__isnull=True) | Q(expires_at__gt=now))
        )
        announcements = base_announcements.filter(is_event=False)[:4]
        upcoming_events = base_announcements.filter(is_event=True).order_by("event_date", "-published_at")[:4]

        partners = PartnerOrganization.objects.prefetch_related("translations").filter(
            is_active=True, is_verified=True
        )[:12]
        publications = (
            Publication.objects.prefetch_related("translations")
            .filter(status=WorkflowStatusChoices.PUBLISHED, access_status=PublicationAccessChoices.PUBLIC)
            .filter(Q(scheduled_publish_at__isnull=True) | Q(scheduled_publish_at__lte=now))[:4]
        )
        gallery_albums = (
            GalleryAlbum.objects.prefetch_related("translations", "photos")
            .filter(status=WorkflowStatusChoices.PUBLISHED)
            .filter(Q(scheduled_publish_at__isnull=True) | Q(scheduled_publish_at__lte=now))[:4]
        )
        statistics = BureauStatistic.objects.prefetch_related("translations").filter(is_active=True, is_verified=True)
        social_links = SocialLink.objects.filter(is_active=True, is_verified=True)
        contact_info = ContactInfo.objects.filter(is_active=True).first()

        about_page = pages_by_key.get(PageKeyChoices.ABOUT)
        leadership_page = pages_by_key.get(PageKeyChoices.LEADERSHIP)
        peace_page = pages_by_key.get(PageKeyChoices.PEACE_BUILDING)
        security_page = pages_by_key.get(PageKeyChoices.PUBLIC_SECURITY)
        community_page = pages_by_key.get(PageKeyChoices.COMMUNITY_ENGAGEMENT)

        return Response(
            {
                "language": lang,
                "site": build_institutional_identity_payload(site_setting, lang, request),
                "hero_slides": HeroSlideSerializer(slides, many=True, context=ctx).data,
                "about_page": PageSerializer(about_page, context=ctx).data if about_page else None,
                "leadership_message": PageSerializer(leadership_page, context=ctx).data if leadership_page else None,
                "peace_building_page": PageSerializer(peace_page, context=ctx).data if peace_page else None,
                "public_security_page": PageSerializer(security_page, context=ctx).data if security_page else None,
                "community_engagement_page": (
                    PageSerializer(community_page, context=ctx).data if community_page else None
                ),
                "services": InstitutionalServiceSerializer(core_services, many=True, context=ctx).data,
                "digital_services": InstitutionalServiceSerializer(digital_services, many=True, context=ctx).data,
                "latest_news": NewsArticleSerializer(latest_news, many=True, context=ctx).data,
                "announcements": AnnouncementSerializer(announcements, many=True, context=ctx).data,
                "upcoming_events": AnnouncementSerializer(upcoming_events, many=True, context=ctx).data,
                "partners": PartnerOrganizationSerializer(partners, many=True, context=ctx).data,
                "publications": PublicationSerializer(publications, many=True, context=ctx).data,
                "gallery_albums": GalleryAlbumSerializer(gallery_albums, many=True, context=ctx).data,
                "statistics": BureauStatisticSerializer(statistics, many=True, context=ctx).data,
                "social_links": SocialLinkSerializer(social_links, many=True, context=ctx).data,
                "contact": ContactInfoSerializer(contact_info, context=ctx).data if contact_info else None,
            }
        )


class CMSDashboardAPIView(APIView):
    """Real database statistics for CMS Dashboard (authenticated CMS staff only)."""

    permission_classes = [IsAuthenticated, HasCMSRole]

    def get(self, request):
        active_slides = get_active_hero_slides_queryset().count()
        can_view_audit = user_has_any_role(request.user, {RoleChoices.SUPER_ADMIN, RoleChoices.CMS_ADMIN})
        recent_logs = AuditLog.objects.all()[:15] if can_view_audit else []

        return Response(
            {
                "counts": {
                    "published_news": NewsArticle.objects.filter(status=WorkflowStatusChoices.PUBLISHED).count(),
                    "draft_news": NewsArticle.objects.filter(status=WorkflowStatusChoices.DRAFT).count(),
                    "pending_announcements": Announcement.objects.filter(
                        status=WorkflowStatusChoices.PENDING_REVIEW
                    ).count(),
                    "published_publications": Publication.objects.filter(
                        status=WorkflowStatusChoices.PUBLISHED
                    ).count(),
                    "active_hero_slides": active_slides,
                    "registered_users": User.objects.filter(is_active=True).count(),
                },
                "recent_activities": AuditLogSerializer(recent_logs, many=True).data if can_view_audit else [],
            }
        )
