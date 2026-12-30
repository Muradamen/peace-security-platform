import Link from "next/link";
import type { ContactInfo, LanguageCode, SocialLink } from "../types/cms";
import { OFFICIAL_FACEBOOK_URL } from "../lib/api";
import {
  resolveInstitutionalIdentity,
  type ResolvedInstitutionalIdentity,
} from "../lib/institutional";
import {
  defaultLang,
  isLanguageCode,
  useTranslations,
} from "../i18n/translations";
import SocialMediaIcons from "./SocialMediaIcons";
import styles from "./Footer.module.css";

interface FooterProps {
  lang?: string;
  contact?: ContactInfo | null;
  socialLinks?: SocialLink[];
  identity?: ResolvedInstitutionalIdentity;
}

export default function Footer({
  lang = defaultLang,
  contact = null,
  socialLinks = [],
  identity: passedIdentity,
}: FooterProps) {
  const safeLang: LanguageCode = isLanguageCode(lang) ? lang : defaultLang;
  const t = useTranslations(safeLang);
  const identity = passedIdentity ?? resolveInstitutionalIdentity(safeLang);
  const base = `/${safeLang}`;
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: t("nav.home"), href: base },
    { label: t("nav.aboutBureau"), href: `${base}/about` },
    { label: t("nav.mission"), href: `${base}/mission-vision` },
    { label: t("nav.leadership"), href: `${base}/leadership` },
    { label: t("nav.history"), href: `${base}/about/history` },
    { label: t("nav.departmentsStructure"), href: `${base}/departments` },
    { label: t("nav.responsibleInstitutions"), href: `${base}/institutions` },
  ];

  const resourceLinks = [
    { label: t("nav.peacebuilding"), href: `${base}/peace-building` },
    { label: t("nav.security"), href: `${base}/public-security` },
    { label: t("nav.community"), href: `${base}/community-engagement` },
    { label: t("nav.latestNews"), href: `${base}/news` },
    { label: t("nav.announcements"), href: `${base}/announcements` },
    { label: t("nav.upcomingEvents"), href: `${base}/events` },
    { label: t("nav.publications"), href: `${base}/publications` },
    { label: t("nav.mediaGallery"), href: `${base}/gallery` },
    {
      label:
        safeLang === "om"
          ? "Gaaffilee & Qajeelfama"
          : safeLang === "am"
          ? "ተደጋጋሚ ጥያቄዎች"
          : "FAQ & Guidance",
      href: `${base}/faq`,
    },
    { label: t("nav.contact"), href: `${base}/contact` },
    { label: t("nav.login"), href: `${base}/login` },
    { label: t("nav.signup"), href: `${base}/signup` },
  ];

  const officeAddress =
    contact?.office_address?.trim() || t("footer.defaultAddress");
  const primaryPhone = contact?.primary_phone?.trim() || "";
  const secondaryPhone = contact?.secondary_phone?.trim() || "";
  const officialEmail = contact?.official_email?.trim() || "";

  const cmsVerifiedSocials = socialLinks.filter(
    (soc) => soc.is_verified && Boolean(soc.url?.trim())
  );

  const hasOfficialFacebook = cmsVerifiedSocials.some((soc) =>
    soc.platform.toLowerCase().includes("facebook")
  );

  const fallbackFacebookEntry: SocialLink = {
    id: 0,
    platform: "facebook",
    label: t("footer.socialLabel"),
    url: OFFICIAL_FACEBOOK_URL,
    is_verified: true,
    display_order: 1,
  };

  const verifiedSocials = hasOfficialFacebook
    ? cmsVerifiedSocials
    : [fallbackFacebookEntry, ...cmsVerifiedSocials];

  return (
    <footer className={styles.siteFooter} aria-label={t("footer.navAriaLabel")}>
      <div className={styles.footerContainer}>
        <div className={styles.footerGrid}>
          <div>
            <Link
              className={styles.footerBrand}
              href={base}
              aria-label={identity.bureauName}
            >
              <img
                src={identity.logoUrl}
                alt={identity.bureauName}
                className={styles.footerEmblem}
                width={48}
                height={48}
                loading="lazy"
                decoding="async"
              />
              <div className={styles.footerBrandText}>
                <strong>{identity.bureauName}</strong>
                <span>{identity.tagline}</span>
              </div>
            </Link>

            <p className={styles.footerDesc}>{t("footer.description")}</p>

            {identity.mottoLines.length > 0 && (
              <div
                className={styles.footerMottoBox}
                aria-label={t("footer.mottoLabel")}
              >
                <span className={styles.footerMottoLabel}>
                  {t("footer.mottoLabel")}
                </span>
                <div className={styles.footerMottoLines}>
                  {identity.mottoLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <nav aria-label={t("footer.quickLinksTitle")}>
            <h3 className={styles.footerHeading}>
              {t("footer.quickLinksTitle")}
            </h3>
            <ul className={styles.footerLinks}>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t("footer.resourcesTitle")}>
            <h3 className={styles.footerHeading}>
              {t("footer.resourcesTitle")}
            </h3>
            <ul className={styles.footerLinks}>
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className={styles.footerHeading}>{t("footer.contactTitle")}</h3>
            <ul className={styles.footerContactList}>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div className={styles.contactEntry}>
                  <span className={styles.contactLabel}>
                    {t("footer.addressLabel")}
                  </span>
                  <span>{officeAddress}</span>
                </div>
              </li>

              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <div className={styles.contactEntry}>
                  <span className={styles.contactLabel}>
                    {t("footer.phoneLabel")}
                  </span>
                  {primaryPhone ? (
                    <span className={styles.contactLinksStack}>
                      <a href={`tel:${primaryPhone}`}>{primaryPhone}</a>
                      {secondaryPhone && (
                        <a href={`tel:${secondaryPhone}`}>{secondaryPhone}</a>
                      )}
                    </span>
                  ) : (
                    <span className={styles.contactPending}>
                      {t("footer.phonePending")}
                    </span>
                  )}
                </div>
              </li>

              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <div className={styles.contactEntry}>
                  <span className={styles.contactLabel}>
                    {t("footer.emailLabel")}
                  </span>
                  {officialEmail ? (
                    <a href={`mailto:${officialEmail}`}>{officialEmail}</a>
                  ) : (
                    <span className={styles.contactPending}>
                      {t("footer.emailPending")}
                    </span>
                  )}
                </div>
              </li>

              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <div className={styles.contactEntry}>
                  <span className={styles.contactLabel}>
                    {t("footer.websiteLabel")}
                  </span>
                  <Link href={base}>{t("footer.websiteLinkText")}</Link>
                </div>
              </li>

            </ul>

            <div className={styles.footerSocialBlock}>
              <span className={styles.footerSocialLabel}>
                {safeLang === "om"
                  ? "Nu Hordofaa"
                  : safeLang === "am"
                  ? "ይከተሉን"
                  : "Follow Us"}
              </span>
              <SocialMediaIcons
                lang={safeLang}
                socialLinks={verifiedSocials}
                size="md"
                variant="footer"
              />
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>
            © {currentYear} {identity.footerCopyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
