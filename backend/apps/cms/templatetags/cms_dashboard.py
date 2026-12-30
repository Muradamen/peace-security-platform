from django import template

from apps.accounts.models import User
from apps.cms.modules.announcements.models import Announcement
from apps.cms.modules.audit.models import AuditLog
from apps.cms.views import get_active_hero_slides_queryset
from apps.cms.modules.core.models import WorkflowStatusChoices
from apps.cms.modules.news.models import NewsArticle
from apps.cms.modules.publications.models import Publication

register = template.Library()


@register.simple_tag
def get_cms_dashboard_stats():
    return {
        "published_news": NewsArticle.objects.filter(status=WorkflowStatusChoices.PUBLISHED).count(),
        "draft_news": NewsArticle.objects.filter(status=WorkflowStatusChoices.DRAFT).count(),
        "pending_announcements": Announcement.objects.filter(status=WorkflowStatusChoices.PENDING_REVIEW).count(),
        "published_publications": Publication.objects.filter(status=WorkflowStatusChoices.PUBLISHED).count(),
        "active_hero_slides": get_active_hero_slides_queryset().count(),
        "registered_users": User.objects.filter(is_active=True).count(),
        "recent_activities": AuditLog.objects.all()[:10],
    }
