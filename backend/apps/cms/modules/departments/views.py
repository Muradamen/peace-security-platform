from rest_framework import serializers, viewsets
from rest_framework.permissions import AllowAny

from apps.accounts.permissions import GENERAL_CONTENT_ROLES, CanManageGeneralContent, user_has_any_role
from apps.cms.modules.core.mixins import AuditedModelViewSetMixin
from .models import Department, DepartmentTranslation


class DepartmentTranslationSerializer(serializers.ModelSerializer):
    class Meta:
        model = DepartmentTranslation
        fields = ["language", "name", "description", "responsibilities"]


class DepartmentSerializer(serializers.ModelSerializer):
    translation = serializers.SerializerMethodField()
    director_info = serializers.SerializerMethodField()

    class Meta:
        model = Department
        fields = [
            "id",
            "slug",
            "image",
            "director_info",
            "contact_email",
            "contact_phone",
            "display_order",
            "is_active",
            "translation",
        ]

    def get_translation(self, obj: Department):
        req = self.context.get("request")
        lang = req.query_params.get("lang", "en") if req else "en"
        trans = obj.get_translation(lang)
        if not trans:
            return None
        data = DepartmentTranslationSerializer(trans).data
        data["is_fallback"] = trans.language != lang
        return data

    def get_director_info(self, obj: Department):
        if not obj.director_bio_authorized:
            return None
        return {"name": obj.director_name, "title": obj.director_title}


class DepartmentViewSet(AuditedModelViewSetMixin, viewsets.ModelViewSet):
    serializer_class = DepartmentSerializer
    lookup_field = "slug"
    audit_prefix = "department"

    def get_queryset(self):
        qs = Department.objects.prefetch_related("translations")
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
