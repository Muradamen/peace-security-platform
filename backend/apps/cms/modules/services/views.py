from rest_framework import serializers, viewsets
from rest_framework.permissions import AllowAny

from apps.accounts.permissions import GENERAL_CONTENT_ROLES, CanManageGeneralContent, user_has_any_role
from apps.cms.modules.core.mixins import AuditedModelViewSetMixin
from .models import InstitutionalService, InstitutionalServiceTranslation


class InstitutionalServiceTranslationSerializer(serializers.ModelSerializer):
    class Meta:
        model = InstitutionalServiceTranslation
        fields = ["language", "title", "description"]


class InstitutionalServiceSerializer(serializers.ModelSerializer):
    translation = serializers.SerializerMethodField()

    class Meta:
        model = InstitutionalService
        fields = ["id", "slug", "service_kind", "icon_name", "target_url", "display_order", "is_active", "translation"]

    def get_translation(self, obj: InstitutionalService):
        req = self.context.get("request")
        lang = req.query_params.get("lang", "en") if req else "en"
        trans = obj.get_translation(lang)
        return InstitutionalServiceTranslationSerializer(trans).data if trans else None


class InstitutionalServiceViewSet(AuditedModelViewSetMixin, viewsets.ModelViewSet):
    serializer_class = InstitutionalServiceSerializer
    lookup_field = "slug"
    filterset_fields = ["service_kind", "is_active"]
    audit_prefix = "service"

    def get_queryset(self):
        qs = InstitutionalService.objects.prefetch_related("translations")
        user = self.request.user
        if self.action in {"update", "partial_update", "destroy"} and user.is_authenticated and user.is_active:
            return qs
        if user_has_any_role(user, GENERAL_CONTENT_ROLES) and self.request.query_params.get("include_inactive") == "1":
            return qs
        return qs.filter(is_active=True)

    def get_permissions(self):
        if self.action in {"list", "retrieve"}:
            return [AllowAny()]
        return [CanManageGeneralContent()]
