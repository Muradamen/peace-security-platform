from django.contrib import admin

from apps.cms.modules.core.mixins import AuditedAdminMixin
from .models import ContactInfo, ContactSubmission


@admin.register(ContactInfo)
class ContactInfoAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("office_address_en", "primary_phone", "official_email", "is_active", "updated_at")


@admin.register(ContactSubmission)
class ContactSubmissionAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("full_name", "contact_info", "subject", "status", "created_at")
    list_filter = ("status", "subject", "created_at")
    search_fields = ("full_name", "contact_info", "message")
    readonly_fields = ("full_name", "contact_info", "subject", "message", "language", "ip_address", "created_at")
