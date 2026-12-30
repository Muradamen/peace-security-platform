from rest_framework import serializers, viewsets
from rest_framework.permissions import AllowAny

from apps.accounts.permissions import COMM_MANAGEMENT_ROLES, CanManageCommunications, user_has_any_role
from apps.cms.modules.core.mixins import AuditedModelViewSetMixin
from .models import SocialLink


class SocialLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = SocialLink
        fields = ["id", "platform", "label", "url", "is_verified", "display_order"]


class SocialLinkViewSet(AuditedModelViewSetMixin, viewsets.ModelViewSet):
    serializer_class = SocialLinkSerializer
    audit_prefix = "social_link"

    def get_queryset(self):
        qs = SocialLink.objects.all()
        user = self.request.user
        if self.action in {"update", "partial_update", "destroy"} and user.is_authenticated and user.is_active:
            return qs
        if user_has_any_role(user, COMM_MANAGEMENT_ROLES) and self.request.query_params.get("include_unverified") == "1":
            return qs
        return qs.filter(is_active=True, is_verified=True)

    def get_permissions(self):
        if self.action in {"list", "retrieve"}:
            return [AllowAny()]
        return [CanManageCommunications()]
