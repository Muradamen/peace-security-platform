from django.contrib import admin
from django.core.exceptions import PermissionDenied
from django.utils import timezone
from rest_framework import serializers, status
from rest_framework.decorators import action
from rest_framework.response import Response

from apps.accounts.permissions import CanPublishContent
from apps.cms.modules.audit.services import log_audit_event
from .models import WorkflowStatusChoices

RESTRICTED_WORKFLOW_STATUSES = {
    WorkflowStatusChoices.APPROVED,
    WorkflowStatusChoices.PUBLISHED,
    WorkflowStatusChoices.ARCHIVED,
}


class AuditedAdminMixin:
    """Logs create, update, publish, and delete operations and enforces publish RBAC in Django Admin."""

    def get_readonly_fields(self, request, obj=None):
        readonly = list(super().get_readonly_fields(request, obj))
        if not getattr(request.user, "can_publish_content", False):
            for field_name in ("published_by", "published_at", "reviewed_by"):
                if hasattr(self.model, field_name) and field_name not in readonly:
                    readonly.append(field_name)
            if obj is not None and getattr(obj, "status", None) in RESTRICTED_WORKFLOW_STATUSES:
                if "status" not in readonly:
                    readonly.append("status")
        return readonly

    def formfield_for_choice_field(self, db_field, request, **kwargs):
        if db_field.name == "status" and not getattr(request.user, "can_publish_content", False):
            kwargs["choices"] = [
                (choice.value, choice.label)
                for choice in (WorkflowStatusChoices.DRAFT, WorkflowStatusChoices.PENDING_REVIEW)
            ]
        return super().formfield_for_choice_field(db_field, request, **kwargs)

    def save_model(self, request, obj, form, change) -> None:
        if hasattr(obj, "status") and not getattr(request.user, "can_publish_content", False):
            if obj.status in RESTRICTED_WORKFLOW_STATUSES and (
                not change or "status" in getattr(form, "changed_data", [])
            ):
                raise PermissionDenied("Your role is not permitted to approve, publish, or archive content.")
        if hasattr(obj, "author") and not obj.author_id:
            obj.author = request.user
        if hasattr(obj, "status") and obj.status == WorkflowStatusChoices.PUBLISHED:
            if hasattr(obj, "published_by") and not obj.published_by_id:
                obj.published_by = request.user
            if hasattr(obj, "published_at") and not obj.published_at:
                obj.published_at = timezone.now()
        super().save_model(request, obj, form, change)
        action = "content_updated" if change else "content_created"
        if hasattr(obj, "status") and obj.status == WorkflowStatusChoices.PUBLISHED and "status" in getattr(form, "changed_data", []):
            action = "content_published"
        log_audit_event(
            user=request.user,
            action=action,
            object_type=obj._meta.label,
            object_id=str(obj.pk),
            object_repr=str(obj),
            request=request,
        )

    def delete_model(self, request, obj) -> None:
        obj_id = str(obj.pk)
        obj_repr = str(obj)
        obj_type = obj._meta.label
        super().delete_model(request, obj)
        log_audit_event(
            user=request.user,
            action="content_deleted",
            object_type=obj_type,
            object_id=obj_id,
            object_repr=obj_repr,
            request=request,
        )


def make_workflow_actions():
    @admin.action(description="Submit selected items for review")
    def submit_for_review(modeladmin, request, queryset):
        updated = queryset.update(status=WorkflowStatusChoices.PENDING_REVIEW)
        log_audit_event(
            user=request.user,
            action="content_submitted_for_review",
            object_type=queryset.model._meta.label,
            details={"count": updated},
            request=request,
        )

    @admin.action(description="Approve selected items")
    def approve_items(modeladmin, request, queryset):
        if not getattr(request.user, "can_publish_content", False):
            raise PermissionDenied("Your role is not permitted to approve content.")
        updated = queryset.update(status=WorkflowStatusChoices.APPROVED, reviewed_by=request.user)
        log_audit_event(
            user=request.user,
            action="content_approved",
            object_type=queryset.model._meta.label,
            details={"count": updated},
            request=request,
        )

    @admin.action(description="Publish selected items")
    def publish_items(modeladmin, request, queryset):
        if not getattr(request.user, "can_publish_content", False):
            raise PermissionDenied("Your role is not permitted to publish content.")
        updated = queryset.update(
            status=WorkflowStatusChoices.PUBLISHED,
            published_by=request.user,
            published_at=timezone.now(),
        )
        log_audit_event(
            user=request.user,
            action="content_published",
            object_type=queryset.model._meta.label,
            details={"count": updated},
            request=request,
        )

    @admin.action(description="Archive selected items")
    def archive_items(modeladmin, request, queryset):
        if not getattr(request.user, "can_publish_content", False):
            raise PermissionDenied("Your role is not permitted to archive content.")
        updated = queryset.update(status=WorkflowStatusChoices.ARCHIVED)
        log_audit_event(
            user=request.user,
            action="content_archived",
            object_type=queryset.model._meta.label,
            details={"count": updated},
            request=request,
        )

    return [submit_for_review, approve_items, publish_items, archive_items]


class WorkflowStatusSerializerMixin:
    """Blocks non-publishers from self-publishing, approving, or archiving via REST payloads."""

    def validate_status(self, value: str) -> str:
        if value in RESTRICTED_WORKFLOW_STATUSES:
            request = self.context.get("request")
            user = getattr(request, "user", None) if request else None
            if not user or not user.is_authenticated or not getattr(user, "can_publish_content", False):
                if self.instance is not None and getattr(self.instance, "status", None) == value:
                    return value
                raise serializers.ValidationError(
                    "Your role is not permitted to approve, publish, or archive content."
                )
        return value


class AuditedModelViewSetMixin:
    """Logs create, update, and delete events on REST ViewSets."""

    audit_prefix: str = "content"
    set_author_on_create: bool = False

    def _audit_object_type(self, obj) -> str:
        return obj._meta.label

    def _audit_object_repr(self, obj) -> str:
        return getattr(obj, "slug", None) or str(obj)

    def perform_create(self, serializer):
        save_kwargs = {}
        if self.set_author_on_create:
            save_kwargs["author"] = self.request.user
        obj = serializer.save(**save_kwargs)
        if hasattr(obj, "status") and obj.status == WorkflowStatusChoices.PUBLISHED:
            changed = []
            if hasattr(obj, "published_by") and not obj.published_by_id:
                obj.published_by = self.request.user
                changed.append("published_by")
            if hasattr(obj, "published_at") and not obj.published_at:
                obj.published_at = timezone.now()
                changed.append("published_at")
            if changed:
                obj.save(update_fields=changed)
        log_audit_event(
            user=self.request.user,
            action=f"{self.audit_prefix}_created",
            object_type=self._audit_object_type(obj),
            object_id=str(obj.pk),
            object_repr=self._audit_object_repr(obj),
            request=self.request,
        )

    def perform_update(self, serializer):
        obj = serializer.save()
        log_audit_event(
            user=self.request.user,
            action=f"{self.audit_prefix}_updated",
            object_type=self._audit_object_type(obj),
            object_id=str(obj.pk),
            object_repr=self._audit_object_repr(obj),
            request=self.request,
        )

    def perform_destroy(self, instance):
        obj_id = str(instance.pk)
        obj_repr = self._audit_object_repr(instance)
        obj_type = self._audit_object_type(instance)
        super().perform_destroy(instance)
        log_audit_event(
            user=self.request.user,
            action=f"{self.audit_prefix}_deleted",
            object_type=obj_type,
            object_id=obj_id,
            object_repr=obj_repr,
            request=self.request,
        )


class PublishableWorkflowViewSetMixin(AuditedModelViewSetMixin):
    """Adds audited publish, archive, and submit_for_review endpoints to publishable ViewSets."""

    set_author_on_create: bool = True

    @action(detail=True, methods=["post"])
    def submit_for_review(self, request, *args, **kwargs):
        obj = self.get_object()
        obj.status = WorkflowStatusChoices.PENDING_REVIEW
        obj.save(update_fields=["status"])
        log_audit_event(
            user=request.user,
            action=f"{self.audit_prefix}_submitted_for_review",
            object_type=self._audit_object_type(obj),
            object_id=str(obj.pk),
            object_repr=self._audit_object_repr(obj),
            request=request,
        )
        return Response({"slug": getattr(obj, "slug", obj.pk), "status": obj.status}, status=status.HTTP_200_OK)

    @action(detail=True, methods=["post"], permission_classes=[CanPublishContent])
    def publish(self, request, *args, **kwargs):
        obj = self.get_object()
        obj.status = WorkflowStatusChoices.PUBLISHED
        obj.published_by = request.user
        obj.published_at = obj.published_at or timezone.now()
        obj.save(update_fields=["status", "published_by", "published_at"])
        log_audit_event(
            user=request.user,
            action=f"{self.audit_prefix}_published",
            object_type=self._audit_object_type(obj),
            object_id=str(obj.pk),
            object_repr=self._audit_object_repr(obj),
            request=request,
        )
        return Response({"slug": getattr(obj, "slug", obj.pk), "status": obj.status}, status=status.HTTP_200_OK)

    @action(detail=True, methods=["post"], permission_classes=[CanPublishContent])
    def archive(self, request, *args, **kwargs):
        obj = self.get_object()
        obj.status = WorkflowStatusChoices.ARCHIVED
        obj.save(update_fields=["status"])
        log_audit_event(
            user=request.user,
            action=f"{self.audit_prefix}_archived",
            object_type=self._audit_object_type(obj),
            object_id=str(obj.pk),
            object_repr=self._audit_object_repr(obj),
            request=request,
        )
        return Response({"slug": getattr(obj, "slug", obj.pk), "status": obj.status}, status=status.HTTP_200_OK)

