from rest_framework import generics, permissions, serializers, status, viewsets
from rest_framework.response import Response

from apps.accounts.permissions import CanManageCommunications
from apps.cms.modules.audit.services import get_client_ip, log_audit_event
from apps.cms.modules.core.mixins import AuditedModelViewSetMixin
from .models import ContactInfo, ContactSubmission


class ContactInfoSerializer(serializers.ModelSerializer):
    office_address = serializers.SerializerMethodField()
    office_hours = serializers.SerializerMethodField()

    class Meta:
        model = ContactInfo
        fields = [
            "id",
            "office_address",
            "office_hours",
            "primary_phone",
            "secondary_phone",
            "official_email",
            "updated_at",
        ]

    def get_office_address(self, obj: ContactInfo) -> str:
        req = self.context.get("request")
        lang = req.query_params.get("lang", "en") if req else "en"
        return getattr(obj, f"office_address_{lang}", "") or obj.office_address_en

    def get_office_hours(self, obj: ContactInfo) -> str:
        req = self.context.get("request")
        lang = req.query_params.get("lang", "en") if req else "en"
        return getattr(obj, f"office_hours_{lang}", "") or obj.office_hours_en


class ContactSubmissionCreateSerializer(serializers.ModelSerializer):
    # Honeypot anti-spam field; must remain blank
    website = serializers.CharField(write_only=True, required=False, allow_blank=True)

    class Meta:
        model = ContactSubmission
        fields = ["full_name", "contact_info", "subject", "message", "language", "website"]

    def validate_website(self, value: str) -> str:
        if value:
            raise serializers.ValidationError("Spam submission rejected.")
        return value

    def create(self, validated_data):
        validated_data.pop("website", None)
        return super().create(validated_data)


class ContactSubmissionAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactSubmission
        fields = "__all__"


class PublicContactView(generics.GenericAPIView):
    permission_classes = [permissions.AllowAny]
    throttle_scope = "contact"
    serializer_class = ContactSubmissionCreateSerializer

    def get(self, request):
        info = ContactInfo.objects.filter(is_active=True).first()
        if not info:
            return Response({"contact": None})
        return Response({"contact": ContactInfoSerializer(info, context={"request": request}).data})

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        submission = serializer.save(ip_address=get_client_ip(request))
        log_audit_event(
            user=None,
            action="contact_submission_received",
            object_type="contact.ContactSubmission",
            object_id=str(submission.pk),
            object_repr=submission.subject,
            request=request,
        )
        return Response(
            {"id": submission.pk, "detail": "Your inquiry has been submitted to the Bureau."},
            status=status.HTTP_201_CREATED,
        )


class PublicContactInfoView(generics.GenericAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = ContactInfoSerializer

    def get(self, request):
        info = ContactInfo.objects.filter(is_active=True).first()
        if not info:
            return Response({"contact": None})
        return Response({"contact": ContactInfoSerializer(info, context={"request": request}).data})


class PublicContactSubmitView(generics.GenericAPIView):
    permission_classes = [permissions.AllowAny]
    throttle_scope = "contact"
    serializer_class = ContactSubmissionCreateSerializer

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        submission = serializer.save(ip_address=get_client_ip(request))
        log_audit_event(
            user=None,
            action="contact_submission_received",
            object_type="contact.ContactSubmission",
            object_id=str(submission.pk),
            object_repr=submission.subject,
            request=request,
        )
        return Response(
            {"id": submission.pk, "detail": "Your inquiry has been submitted to the Bureau."},
            status=status.HTTP_201_CREATED,
        )


class ContactSubmissionViewSet(AuditedModelViewSetMixin, viewsets.ModelViewSet):
    queryset = ContactSubmission.objects.all()
    serializer_class = ContactSubmissionAdminSerializer
    permission_classes = [CanManageCommunications]
    filterset_fields = ["status", "subject"]
    search_fields = ["full_name", "contact_info", "message"]
    audit_prefix = "contact_submission"
