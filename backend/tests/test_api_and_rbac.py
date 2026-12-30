import re
import shutil
import tempfile
from io import BytesIO

from django.core.exceptions import PermissionDenied, ValidationError
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase, override_settings
from django.urls import reverse
from PIL import Image
from rest_framework import status
from rest_framework.test import APIClient

from apps.accounts.models import RoleChoices, User
from apps.cms.modules.announcements.models import Announcement, AnnouncementTranslation
from apps.cms.modules.audit.models import AuditLog
from apps.cms.models import (
    BureauStatistic,
    BureauStatisticTranslation,
    HeroSlide,
    HeroSlideTranslation,
    PartnerOrganization,
    PartnerOrganizationTranslation,
)
from apps.cms.modules.core.models import SiteSetting, WorkflowStatusChoices
from apps.cms.modules.core.validators import validate_document_file, validate_safe_url
from apps.cms.modules.news.models import NewsArticle, NewsArticleTranslation, NewsCategory
from apps.cms.modules.pages.models import Page, PageKeyChoices, PageTranslation
from apps.cms.modules.services.models import InstitutionalService, InstitutionalServiceTranslation, ServiceKindChoices


def make_test_image(name: str = "test.png") -> SimpleUploadedFile:
    buf = BytesIO()
    Image.new("RGB", (120, 80), color=(18, 64, 117)).save(buf, format="PNG")
    buf.seek(0)
    return SimpleUploadedFile(name, buf.read(), content_type="image/png")


class CMSBackendSecurityAndRBACTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.password = "StrongGovPass!2026"
        self.super_admin = User.objects.create_user(
            username="superadmin", email="super@harari.gov.et", password=self.password, role=RoleChoices.SUPER_ADMIN
        )
        self.cms_admin = User.objects.create_user(
            username="cmsadmin", email="cmsadmin@harari.gov.et", password=self.password, role=RoleChoices.CMS_ADMIN
        )
        self.editor = User.objects.create_user(
            username="editor", email="editor@harari.gov.et", password=self.password, role=RoleChoices.EDITOR
        )
        self.publisher = User.objects.create_user(
            username="publisher", email="publisher@harari.gov.et", password=self.password, role=RoleChoices.PUBLISHER
        )
        self.news_officer = User.objects.create_user(
            username="newsofficer", email="news@harari.gov.et", password=self.password, role=RoleChoices.NEWS_OFFICER
        )
        self.viewer = User.objects.create_user(
            username="viewer", email="viewer@harari.gov.et", password=self.password, role=RoleChoices.VIEWER
        )
        self.category = NewsCategory.objects.create(slug="peace", name_en="Peace Building")

    def test_public_endpoints_expose_only_published_content(self):
        draft = NewsArticle.objects.create(
            slug="draft-article", category=self.category, status=WorkflowStatusChoices.DRAFT, author=self.editor
        )
        NewsArticleTranslation.objects.create(
            article=draft, language="en", title="Draft Only", excerpt="Draft", body="Hidden"
        )
        published = NewsArticle.objects.create(
            slug="published-article", category=self.category, status=WorkflowStatusChoices.PUBLISHED, author=self.editor
        )
        NewsArticleTranslation.objects.create(
            article=published, language="en", title="Published News", excerpt="Public", body="Visible"
        )

        resp = self.client.get("/api/v1/news/?lang=en")
        self.assertEqual(resp.status_code, status.HTTP_200_OK)
        slugs = [item["slug"] for item in resp.data["results"]]
        self.assertIn("published-article", slugs)
        self.assertNotIn("draft-article", slugs)

    def test_rbac_blocks_viewer_and_allows_news_officer_draft_but_not_publish(self):
        article = NewsArticle.objects.create(
            slug="workflow-article", category=self.category, status=WorkflowStatusChoices.DRAFT, author=self.news_officer
        )
        # Viewer cannot create news category
        self.client.force_authenticate(user=self.viewer)
        resp_viewer = self.client.post("/api/v1/news/categories/", {"slug": "test", "name_en": "Test"})
        self.assertEqual(resp_viewer.status_code, status.HTTP_403_FORBIDDEN)

        # News officer cannot publish
        self.client.force_authenticate(user=self.news_officer)
        resp_publish_denied = self.client.post(f"/api/v1/news/{article.slug}/publish/")
        self.assertEqual(resp_publish_denied.status_code, status.HTTP_403_FORBIDDEN)

        # Publisher can publish
        self.client.force_authenticate(user=self.publisher)
        resp_publish_ok = self.client.post(f"/api/v1/news/{article.slug}/publish/")
        self.assertEqual(resp_publish_ok.status_code, status.HTTP_200_OK)
        article.refresh_from_db()
        self.assertEqual(article.status, WorkflowStatusChoices.PUBLISHED)

    def test_audit_log_is_immutable(self):
        log = AuditLog.objects.create(
            user=self.super_admin,
            username_snapshot="superadmin",
            action="test_action",
            object_type="core.SiteSetting",
            object_id="1",
            object_repr="Site",
        )
        with self.assertRaises(PermissionDenied):
            log.action = "tampered"
            log.save()
        with self.assertRaises(PermissionDenied):
            log.delete()

    def test_hero_slider_and_verified_statistics_endpoints(self):
        slide = HeroSlide.objects.create(slug="slide-1", image=make_test_image(), is_active=True, display_order=1)
        HeroSlideTranslation.objects.create(
            slide=slide, language="en", title="Regional Peace Forum", alt_text="Peace Forum"
        )
        stat = BureauStatistic.objects.create(
            slug="unverified-stat", value="999", source_reference="Pending", is_verified=False, is_active=True
        )
        BureauStatisticTranslation.objects.create(statistic=stat, language="en", label="Pending Stat")

        resp = self.client.get("/api/v1/homepage/?lang=om")
        self.assertEqual(resp.status_code, status.HTTP_200_OK)
        self.assertEqual(len(resp.data["hero_slides"]), 1)
        # Fallback to English when 'om' translation does not exist
        self.assertTrue(resp.data["hero_slides"][0]["translation"]["is_fallback"])
        # Unverified statistics must never appear publicly
        self.assertEqual(len(resp.data["statistics"]), 0)

    def test_institutional_identity_trilingual_names_mottos_and_cms_permissions(self):
        SiteSetting.objects.get_or_create(pk=1)

        resp_en = self.client.get("/api/v1/institutional-identity/?lang=en")
        self.assertEqual(resp_en.status_code, status.HTTP_200_OK)
        self.assertEqual(resp_en.data["bureau_name"], "Harari Region Peace and Security Bureau")
        self.assertEqual(resp_en.data["motto"], "Peace for all!!\nAll for peace!!")

        resp_om = self.client.get("/api/v1/institutional-identity/?lang=om")
        self.assertEqual(resp_om.status_code, status.HTTP_200_OK)
        self.assertEqual(resp_om.data["bureau_name"], "Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii")
        self.assertEqual(resp_om.data["motto"], "Nagaa hundaaf!!\nHundi nagaaf!!")

        resp_am = self.client.get("/api/v1/institutional-identity/?lang=am")
        self.assertEqual(resp_am.status_code, status.HTTP_200_OK)
        self.assertEqual(resp_am.data["bureau_name"], "የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ")
        self.assertEqual(resp_am.data["short_name"], "የሐረሪ ክልል ሰላምና ጸጥታ ቢሮ")
        self.assertEqual(resp_am.data["motto"], "ሰላም ለሁሉም!!\nሁሉም ለሰላም!!")

        # Editor cannot mutate institutional settings
        self.client.force_authenticate(user=self.editor)
        denied = self.client.patch("/api/v1/institutional-identity/", {"show_motto_in_hero": False}, format="json")
        self.assertEqual(denied.status_code, status.HTTP_403_FORBIDDEN)

        # CMS Admin can toggle extended Afaan Oromoo name and hero motto display
        self.client.force_authenticate(user=self.cms_admin)
        allowed = self.client.patch(
            "/api/v1/institutional-identity/?lang=om",
            {"use_extended_name_om": True, "show_motto_in_hero": False},
            format="json",
        )
        self.assertEqual(allowed.status_code, status.HTTP_200_OK)
        self.assertEqual(
            allowed.data["bureau_name"],
            "Biiroo Bulchiinsa Nageenyaa fi Tasgabbii Naannoo Hararii",
        )
        self.assertFalse(allowed.data["show_motto_in_hero"])

    def test_file_and_url_validators_and_contact_honeypot(self):
        with self.assertRaises(ValidationError):
            validate_safe_url("javascript:alert(1)")
        fake_pdf = SimpleUploadedFile("bad.pdf", b"not-a-pdf", content_type="application/pdf")
        with self.assertRaises(ValidationError):
            validate_document_file(fake_pdf)

        spam = self.client.post(
            "/api/v1/contact/",
            {
                "full_name": "Bot",
                "contact_info": "bot@example.com",
                "subject": "other",
                "message": "Spam",
                "website": "http://spam.example",
            },
            format="json",
        )
        self.assertEqual(spam.status_code, status.HTTP_400_BAD_REQUEST)

        valid = self.client.post(
            "/api/v1/contact/",
            {
                "full_name": "Abebe Kebede",
                "contact_info": "abebe@example.com",
                "subject": "peace-building",
                "message": "Requesting community dialogue schedule.",
            },
            format="json",
        )
        self.assertEqual(valid.status_code, status.HTTP_201_CREATED)
        self.assertIn("id", valid.data)

    def test_homepage_expanded_institutional_sections_and_verification_gates(self):
        from datetime import timedelta
        from django.utils import timezone

        # Leadership message is only exposed when explicitly PUBLISHED
        leadership = Page.objects.create(
            page_key=PageKeyChoices.LEADERSHIP,
            slug="leadership-message",
            status=WorkflowStatusChoices.DRAFT,
            author=self.editor,
        )
        PageTranslation.objects.create(
            page=leadership,
            language="en",
            title="Leadership",
            description="Pending approval",
            content="Draft leadership statement",
        )

        # Core priority vs Digital service separation
        core_svc = InstitutionalService.objects.create(
            slug="core-peace",
            service_kind=ServiceKindChoices.CORE_PRIORITY,
            target_url="/peace-building",
            is_active=True,
        )
        InstitutionalServiceTranslation.objects.create(
            service=core_svc, language="en", title="Core Peace", description="Core mandate"
        )
        digital_svc = InstitutionalService.objects.create(
            slug="digital-notices",
            service_kind=ServiceKindChoices.DIGITAL_SERVICE,
            target_url="/publications",
            is_active=True,
        )
        InstitutionalServiceTranslation.objects.create(
            service=digital_svc, language="en", title="Public Documents", description="Official PDFs"
        )

        # Announcements vs Upcoming Events separation
        notice = Announcement.objects.create(
            slug="official-notice",
            status=WorkflowStatusChoices.PUBLISHED,
            is_event=False,
            author=self.editor,
        )
        AnnouncementTranslation.objects.create(
            announcement=notice, language="en", title="Official Notice", description="Public notice"
        )
        event = Announcement.objects.create(
            slug="peace-forum-event",
            status=WorkflowStatusChoices.PUBLISHED,
            is_event=True,
            event_date=timezone.now() + timedelta(days=7),
            event_location="Harar City Hall",
            author=self.editor,
        )
        AnnouncementTranslation.objects.create(
            announcement=event, language="en", title="Regional Peace Forum", description="Public forum"
        )

        # Verified vs Unverified Partner Organization
        verified_partner = PartnerOrganization.objects.create(
            slug="verified-partner", is_verified=True, is_active=True
        )
        PartnerOrganizationTranslation.objects.create(
            partner=verified_partner, language="en", name="Harari Civic Council"
        )
        unverified_partner = PartnerOrganization.objects.create(
            slug="unverified-partner", is_verified=False, is_active=True
        )
        PartnerOrganizationTranslation.objects.create(
            partner=unverified_partner, language="en", name="Unverified Org"
        )

        resp = self.client.get("/api/v1/homepage/?lang=en")
        self.assertEqual(resp.status_code, status.HTTP_200_OK)
        self.assertIsNone(resp.data["leadership_message"])
        self.assertEqual([s["slug"] for s in resp.data["services"]], ["core-peace"])
        self.assertEqual([s["slug"] for s in resp.data["digital_services"]], ["digital-notices"])
        self.assertEqual([a["slug"] for a in resp.data["announcements"]], ["official-notice"])
        self.assertEqual([e["slug"] for e in resp.data["upcoming_events"]], ["peace-forum-event"])
        self.assertEqual([p["slug"] for p in resp.data["partners"]], ["verified-partner"])

        # Publish leadership message and verify it now appears on homepage
        leadership.status = WorkflowStatusChoices.PUBLISHED
        leadership.save()
        resp_pub = self.client.get("/api/v1/homepage/?lang=en")
        self.assertIsNotNone(resp_pub.data["leadership_message"])
        self.assertEqual(resp_pub.data["leadership_message"]["slug"], "leadership-message")


def make_test_pdf(name: str = "report.pdf") -> SimpleUploadedFile:
    return SimpleUploadedFile(name, b"%PDF-1.4\n%Harari Official Test\n%%EOF\n", content_type="application/pdf")


class ExtendedRBACAndWorkflowAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.password = "StrongGovPass!2026"
        self.super_admin = User.objects.create_user(
            username="superadmin2", email="super2@harari.gov.et", password=self.password, role=RoleChoices.SUPER_ADMIN
        )
        self.cms_admin = User.objects.create_user(
            username="cmsadmin2", email="cmsadmin2@harari.gov.et", password=self.password, role=RoleChoices.CMS_ADMIN
        )
        self.editor = User.objects.create_user(
            username="editor2", email="editor2@harari.gov.et", password=self.password, role=RoleChoices.EDITOR
        )
        self.publisher = User.objects.create_user(
            username="publisher2", email="publisher2@harari.gov.et", password=self.password, role=RoleChoices.PUBLISHER
        )
        self.news_officer = User.objects.create_user(
            username="newsofficer2", email="news2@harari.gov.et", password=self.password, role=RoleChoices.NEWS_OFFICER
        )
        self.comm_officer = User.objects.create_user(
            username="commofficer2", email="comm2@harari.gov.et", password=self.password, role=RoleChoices.COMM_OFFICER
        )
        self.viewer = User.objects.create_user(
            username="viewer2", email="viewer2@harari.gov.et", password=self.password, role=RoleChoices.VIEWER
        )
        self.category = NewsCategory.objects.create(
            slug="security-brief", name_en="Security Brief", name_om="Odeeffannoo Nageenyaa", name_am="የጸጥታ መረጃ"
        )

    def test_jwt_login_refresh_logout_and_audit_logging(self):
        bad = self.client.post(
            "/api/v1/auth/login/",
            {"username": "editor2", "password": "wrong-password"},
            format="json",
        )
        self.assertEqual(bad.status_code, status.HTTP_401_UNAUTHORIZED)
        self.assertTrue(AuditLog.objects.filter(action="login_failed", object_repr="editor2").exists())

        ok = self.client.post(
            "/api/v1/auth/login/",
            {"username": "editor2", "password": self.password},
            format="json",
        )
        self.assertEqual(ok.status_code, status.HTTP_200_OK)
        self.assertIn("access", ok.data)
        self.assertIn("refresh", ok.data)
        self.assertTrue(AuditLog.objects.filter(action="login_success", object_repr="editor2").exists())

        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {ok.data['access']}")
        me = self.client.get("/api/v1/auth/profile/")
        self.assertEqual(me.status_code, status.HTTP_200_OK)
        self.assertEqual(me.data["role"], RoleChoices.EDITOR)

        logout_resp = self.client.post("/api/v1/auth/logout/", {"refresh": ok.data["refresh"]}, format="json")
        self.assertEqual(logout_resp.status_code, status.HTTP_200_OK)
        self.assertTrue(AuditLog.objects.filter(action="logout", object_repr="editor2").exists())

        # Refresh token should now be blacklisted
        refresh_after_logout = self.client.post(
            "/api/v1/auth/refresh/", {"refresh": ok.data["refresh"]}, format="json"
        )
        self.assertEqual(refresh_after_logout.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_non_publishers_cannot_self_publish_via_api_and_publisher_can_publish_drafts(self):
        # News officer creates draft news article
        self.client.force_authenticate(user=self.news_officer)
        denied_create_pub = self.client.post(
            "/api/v1/news/",
            {"slug": "illegal-self-pub", "category_id": self.category.pk, "status": WorkflowStatusChoices.PUBLISHED},
            format="json",
        )
        self.assertEqual(denied_create_pub.status_code, status.HTTP_400_BAD_REQUEST)

        created = self.client.post(
            "/api/v1/news/",
            {"slug": "officer-draft", "category_id": self.category.pk, "status": WorkflowStatusChoices.DRAFT},
            format="json",
        )
        self.assertEqual(created.status_code, status.HTTP_201_CREATED)

        # News officer cannot PATCH status to published
        denied_patch = self.client.patch(
            "/api/v1/news/officer-draft/",
            {"status": WorkflowStatusChoices.PUBLISHED},
            format="json",
        )
        self.assertEqual(denied_patch.status_code, status.HTTP_400_BAD_REQUEST)

        # News officer can submit for review
        submitted = self.client.post("/api/v1/news/officer-draft/submit_for_review/")
        self.assertEqual(submitted.status_code, status.HTTP_200_OK)
        self.assertEqual(submitted.data["status"], WorkflowStatusChoices.PENDING_REVIEW)

        # News officer is blocked from announcements and pages
        self.assertEqual(
            self.client.post(
                "/api/v1/announcements/",
                {"slug": "nope", "status": WorkflowStatusChoices.DRAFT},
                format="json",
            ).status_code,
            status.HTTP_403_FORBIDDEN,
        )

        # Comm officer creates announcement and publication drafts, blocked from self-publishing or news
        self.client.force_authenticate(user=self.comm_officer)
        self.assertEqual(
            self.client.post(
                "/api/v1/news/",
                {"slug": "comm-news-denied", "category_id": self.category.pk, "status": WorkflowStatusChoices.DRAFT},
                format="json",
            ).status_code,
            status.HTTP_403_FORBIDDEN,
        )
        self.assertEqual(
            self.client.post(
                "/api/v1/announcements/",
                {"slug": "comm-self-pub", "status": WorkflowStatusChoices.PUBLISHED},
                format="json",
            ).status_code,
            status.HTTP_400_BAD_REQUEST,
        )
        ann_created = self.client.post(
            "/api/v1/announcements/",
            {"slug": "comm-notice-draft", "status": WorkflowStatusChoices.DRAFT},
            format="json",
        )
        self.assertEqual(ann_created.status_code, status.HTTP_201_CREATED)

        # Publisher publishes both news and announcement drafts without needing ?include_drafts=1
        self.client.force_authenticate(user=self.publisher)
        pub_news = self.client.post("/api/v1/news/officer-draft/publish/")
        self.assertEqual(pub_news.status_code, status.HTTP_200_OK)
        self.assertEqual(pub_news.data["status"], WorkflowStatusChoices.PUBLISHED)

        pub_ann = self.client.post("/api/v1/announcements/comm-notice-draft/publish/")
        self.assertEqual(pub_ann.status_code, status.HTTP_200_OK)
        self.assertEqual(pub_ann.data["status"], WorkflowStatusChoices.PUBLISHED)

        # Publisher cannot manage users or view audit logs
        self.assertEqual(self.client.get("/api/v1/audit/logs/").status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(self.client.get("/api/v1/auth/users/").status_code, status.HTTP_403_FORBIDDEN)

    def test_viewer_cannot_bypass_drafts_or_internal_docs_or_audit_logs(self):
        from apps.cms.modules.media.models import MediaAsset
        from apps.cms.modules.publications.models import Publication, PublicationAccessChoices

        NewsArticle.objects.create(
            slug="secret-draft", category=self.category, status=WorkflowStatusChoices.DRAFT, author=self.editor
        )
        Publication.objects.create(
            slug="internal-memo",
            document_file=make_test_pdf("internal.pdf"),
            access_status=PublicationAccessChoices.INTERNAL,
            status=WorkflowStatusChoices.PUBLISHED,
            author=self.comm_officer,
        )
        MediaAsset.objects.create(
            title="Private Asset",
            media_type="image",
            image_file=make_test_image("private.png"),
            is_public=False,
            uploaded_by=self.editor,
        )

        self.client.force_authenticate(user=self.viewer)
        news_resp = self.client.get("/api/v1/news/?include_drafts=1")
        self.assertEqual(news_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(news_resp.data["results"], [])

        pub_resp = self.client.get("/api/v1/publications/?include_drafts=1")
        self.assertEqual(pub_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(pub_resp.data["results"], [])

        media_resp = self.client.get("/api/v1/media/")
        self.assertEqual(media_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(media_resp.data["results"], [])

        dash_resp = self.client.get("/api/v1/dashboard/")
        self.assertEqual(dash_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(dash_resp.data["recent_activities"], [])

        self.assertEqual(self.client.get("/api/v1/audit/logs/").status_code, status.HTTP_403_FORBIDDEN)

    def test_user_management_and_production_docs_gate(self):
        from django.test import override_settings

        # CMS admin can list users, cannot create users, cannot view audit logs
        self.client.force_authenticate(user=self.cms_admin)
        self.assertEqual(self.client.get("/api/v1/auth/users/").status_code, status.HTTP_200_OK)
        self.assertEqual(
            self.client.post(
                "/api/v1/auth/users/",
                {
                    "username": "deniednew",
                    "email": "denied@harari.gov.et",
                    "password": self.password,
                    "role": RoleChoices.VIEWER,
                },
                format="json",
            ).status_code,
            status.HTTP_403_FORBIDDEN,
        )
        self.assertEqual(self.client.get("/api/v1/audit/logs/").status_code, status.HTTP_403_FORBIDDEN)

        # Super admin can create user and view audit logs
        self.client.force_authenticate(user=self.super_admin)
        created_u = self.client.post(
            "/api/v1/auth/users/",
            {
                "username": "newstaff",
                "email": "newstaff@harari.gov.et",
                "password": self.password,
                "role": RoleChoices.NEWS_OFFICER,
            },
            format="json",
        )
        self.assertEqual(created_u.status_code, status.HTTP_201_CREATED)
        self.assertEqual(self.client.get("/api/v1/audit/logs/").status_code, status.HTTP_200_OK)

        # OpenAPI schema requires CMS admin/super admin when DEBUG=False
        with override_settings(DEBUG=False):
            anon = APIClient()
            self.assertIn(anon.get("/api/schema/").status_code, {status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN})
            self.assertEqual(self.client.get("/api/schema/").status_code, status.HTTP_200_OK)


class AdminCMSVerificationTests(TestCase):
    def setUp(self):
        from django.test import Client

        self.password = "StrongAdminPass!2026"
        self.super_admin = User.objects.create_user(
            username="admin_super",
            email="admin_super@harari.gov.et",
            password=self.password,
            role=RoleChoices.SUPER_ADMIN,
            is_superuser=True,
        )
        self.editor = User.objects.create_user(
            username="admin_editor",
            email="admin_editor@harari.gov.et",
            password=self.password,
            role=RoleChoices.EDITOR,
        )
        self.news_officer = User.objects.create_user(
            username="admin_news",
            email="admin_news@harari.gov.et",
            password=self.password,
            role=RoleChoices.NEWS_OFFICER,
        )
        self.viewer = User.objects.create_user(
            username="admin_viewer",
            email="admin_viewer@harari.gov.et",
            password=self.password,
            role=RoleChoices.VIEWER,
        )
        self.admin_client = Client(enforce_csrf_checks=True)
        self.category = NewsCategory.objects.create(slug="admin-cat", name_en="Admin Cat")

    def test_super_admin_login_dashboard_and_crud_in_django_admin(self):
        logged_in = self.admin_client.login(username="admin_super", password=self.password)
        self.assertTrue(logged_in)

        index_resp = self.admin_client.get("/cms-admin/")
        self.assertEqual(index_resp.status_code, status.HTTP_200_OK)
        self.assertContains(index_resp, "Harari Region Peace &amp; Security CMS Overview")

        # Create NewsArticle via Django Admin form POST with CSRF token and translation inline
        add_url = reverse("admin:cms_newsarticle_add")
        add_form = self.admin_client.get(add_url)
        self.assertEqual(add_form.status_code, status.HTTP_200_OK)
        self.assertContains(add_form, "news/admin/news_article_slug.js")
        csrf_match = re.search(r'name="csrfmiddlewaretoken" value="([^"]+)"', add_form.content.decode("utf-8"))
        self.assertIsNotNone(csrf_match)
        post_resp = self.admin_client.post(
            add_url,
            {
                "csrfmiddlewaretoken": csrf_match.group(1),
                "slug": "admin-created-news",
                "category": str(self.category.pk),
                "status": WorkflowStatusChoices.PUBLISHED,
                "translations-TOTAL_FORMS": "1",
                "translations-INITIAL_FORMS": "0",
                "translations-MIN_NUM_FORMS": "0",
                "translations-MAX_NUM_FORMS": "3",
                "translations-0-language": "en",
                "translations-0-title": "Admin Created Headline",
                "translations-0-excerpt": "Summary",
                "translations-0-body": "Body text",
                "gallery_images-TOTAL_FORMS": "0",
                "gallery_images-INITIAL_FORMS": "0",
                "gallery_images-MIN_NUM_FORMS": "0",
                "gallery_images-MAX_NUM_FORMS": "1000",
                "attachments-TOTAL_FORMS": "0",
                "attachments-INITIAL_FORMS": "0",
                "attachments-MIN_NUM_FORMS": "0",
                "attachments-MAX_NUM_FORMS": "1000",
            },
        )
        self.assertEqual(post_resp.status_code, status.HTTP_302_FOUND)
        self.assertTrue(NewsArticle.objects.filter(slug="admin-created-news", status="published").exists())
        self.assertTrue(AuditLog.objects.filter(action="content_published", object_type="cms.NewsArticle").exists())

        # AuditLog Admin denies add/change/delete
        self.assertEqual(self.admin_client.get(reverse("admin:cms_auditlog_changelist")).status_code, status.HTTP_200_OK)
        self.assertEqual(self.admin_client.get(reverse("admin:cms_auditlog_add")).status_code, status.HTTP_403_FORBIDDEN)

    def test_admin_rbac_restricts_editor_news_officer_and_viewer(self):
        # Editor cannot publish in Django Admin and cannot delete
        editor_client = self.admin_client
        editor_client.login(username="admin_editor", password=self.password)
        add_url = reverse("admin:cms_newsarticle_add")
        resp_form = editor_client.get(add_url)
        self.assertEqual(resp_form.status_code, status.HTTP_200_OK)
        self.assertNotContains(resp_form, '<option value="published">')

        draft_news = NewsArticle.objects.create(
            slug="editor-admin-draft", category=self.category, status=WorkflowStatusChoices.DRAFT, author=self.editor
        )
        changelist_url = reverse("admin:cms_newsarticle_changelist")
        cl_resp = editor_client.get(changelist_url)
        csrf_match = re.search(r'name="csrfmiddlewaretoken" value="([^"]+)"', cl_resp.content.decode("utf-8"))
        self.assertIsNotNone(csrf_match)
        # Attempted forged POST to publish action fails with 403
        action_resp = editor_client.post(
            changelist_url,
            {
                "csrfmiddlewaretoken": csrf_match.group(1),
                "action": "publish_items",
                "_selected_action": [str(draft_news.pk)],
            },
        )
        self.assertEqual(action_resp.status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(
            editor_client.get(reverse("admin:cms_newsarticle_delete", args=[draft_news.pk])).status_code,
            status.HTTP_403_FORBIDDEN,
        )

        # News officer cannot access Pages or Contact in Admin
        news_client = type(self.admin_client)(enforce_csrf_checks=True)
        news_client.login(username="admin_news", password=self.password)
        self.assertEqual(news_client.get(reverse("admin:cms_newsarticle_changelist")).status_code, status.HTTP_200_OK)
        self.assertEqual(news_client.get(reverse("admin:cms_page_changelist")).status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(
            news_client.get(reverse("admin:cms_contactsubmission_changelist")).status_code,
            status.HTTP_403_FORBIDDEN,
        )

        # Viewer can read news changelist, cannot add news, cannot view audit logs
        viewer_client = type(self.admin_client)(enforce_csrf_checks=True)
        viewer_client.login(username="admin_viewer", password=self.password)
        self.assertEqual(viewer_client.get(reverse("admin:cms_newsarticle_changelist")).status_code, status.HTTP_200_OK)
        self.assertEqual(viewer_client.get(reverse("admin:cms_newsarticle_add")).status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(viewer_client.get(reverse("admin:cms_auditlog_changelist")).status_code, status.HTTP_403_FORBIDDEN)


class MultilingualAndPublicEndpointsTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_seed_cms_trilingual_endpoints_aliases_and_contact_workflow(self):
        from django.core.management import call_command
        from apps.cms.modules.contact.models import ContactInfo, ContactSubmission
        from apps.cms.modules.departments.models import Department, DepartmentTranslation
        from apps.cms.modules.gallery.models import GalleryAlbum, GalleryAlbumTranslation, GalleryPhoto
        from apps.cms.modules.news.models import NewsArticle, NewsArticleTranslation, NewsCategory
        from apps.cms.modules.publications.models import Publication, PublicationAccessChoices, PublicationTranslation

        call_command("seed_cms")
        # Re-running seed_cms must remain idempotent
        call_command("seed_cms")

        ContactInfo.objects.create(
            office_address_en="Harar City Center",
            office_address_om="Magaalaa Harar",
            office_address_am="ሐረር ከተማ",
            office_hours_en="Mon-Fri 8:30 AM - 5:30 PM",
            primary_phone="+251256660000",
            official_email="info@hararipeace.gov.et",
            is_active=True,
        )
        cat = NewsCategory.objects.create(slug="dialogue", name_en="Dialogue", name_om="Marii", name_am="ውይይት")
        article = NewsArticle.objects.create(
            slug="trilingual-forum",
            category=cat,
            featured_image=make_test_image("news.png"),
            status=WorkflowStatusChoices.PUBLISHED,
        )
        NewsArticleTranslation.objects.create(
            article=article, language="en", title="Peace Dialogue", excerpt="EN excerpt", body="EN body"
        )
        NewsArticleTranslation.objects.create(
            article=article, language="om", title="Marii Nagaa", excerpt="OM excerpt", body="OM body"
        )
        NewsArticleTranslation.objects.create(
            article=article, language="am", title="የሰላም ውይይት", excerpt="AM excerpt", body="AM body"
        )

        pub = Publication.objects.create(
            slug="annual-report-2026",
            category="report",
            document_file=make_test_pdf("annual-report.pdf"),
            access_status=PublicationAccessChoices.PUBLIC,
            status=WorkflowStatusChoices.PUBLISHED,
        )
        PublicationTranslation.objects.create(
            publication=pub, language="en", title="Annual Peace Report", description="Official PDF"
        )

        dept = Department.objects.create(slug="conflict-prevention-dept", is_active=True)
        DepartmentTranslation.objects.create(
            department=dept,
            language="en",
            name="Conflict Prevention Directorate",
            description="Monitors early warnings.",
            responsibilities="Early warning\nMediation",
        )

        album = GalleryAlbum.objects.create(
            slug="harar-forum-album",
            cover_image=make_test_image("cover.png"),
            status=WorkflowStatusChoices.PUBLISHED,
        )
        GalleryAlbumTranslation.objects.create(album=album, language="en", title="Peace Forum Gallery")
        GalleryPhoto.objects.create(album=album, image=make_test_image("photo1.png"), caption_en="Opening session")

        # Verify all Phase 5 GET endpoints across en/om/am and aliases
        for lang, expected_title in [("en", "Peace Dialogue"), ("om", "Marii Nagaa"), ("am", "የሰላም ውይይት")]:
            news_r = self.client.get(f"/api/v1/news/?lang={lang}")
            self.assertEqual(news_r.status_code, status.HTTP_200_OK)
            self.assertEqual(news_r.data["results"][0]["translation"]["title"], expected_title)
            self.assertFalse(news_r.data["results"][0]["translation"]["is_fallback"])
            self.assertIn("/media/", news_r.data["results"][0]["featured_image"])

        # Fallback to English when Amharic translation is missing on publication
        pub_am = self.client.get("/api/v1/publications/?lang=am")
        self.assertEqual(pub_am.status_code, status.HTTP_200_OK)
        self.assertEqual(pub_am.data["results"][0]["translation"]["title"], "Annual Peace Report")
        self.assertTrue(pub_am.data["results"][0]["translation"]["is_fallback"])

        for endpoint in [
            "/api/v1/homepage/?lang=om",
            "/api/v1/institutional-identity/?lang=am",
            "/api/v1/hero-slides/",
            "/api/v1/pages/?lang=om",
            "/api/v1/announcements/?lang=en",
            "/api/v1/departments/?lang=en",
            "/api/v1/services/?lang=am",
            "/api/v1/gallery/?lang=en",
            "/api/v1/gallery/albums/?lang=en",
            "/api/v1/contact/?lang=am",
            "/api/v1/contact/info/?lang=om",
            "/api/v1/social-links/",
            "/api/v1/social/links/",
        ]:
            resp = self.client.get(endpoint)
            self.assertEqual(resp.status_code, status.HTTP_200_OK, msg=f"Failed endpoint: {endpoint}")

        # Contact submission validation & persistence via /api/v1/contact/submit/
        invalid_contact = self.client.post("/api/v1/contact/submit/", {"full_name": ""}, format="json")
        self.assertEqual(invalid_contact.status_code, status.HTTP_400_BAD_REQUEST)

        valid_contact = self.client.post(
            "/api/v1/contact/submit/",
            {
                "full_name": "አበበ ከበደ",
                "contact_info": "abebe@harari.gov.et",
                "subject": "peace-building",
                "message": "የማህበረሰብ ሰላም ውይይት ጥያቄ",
                "language": "am",
            },
            format="json",
        )
        self.assertEqual(valid_contact.status_code, status.HTTP_201_CREATED)
        saved = ContactSubmission.objects.get(pk=valid_contact.data["id"])
        self.assertEqual(saved.full_name, "አበበ ከበደ")
        self.assertEqual(saved.language, "am")


