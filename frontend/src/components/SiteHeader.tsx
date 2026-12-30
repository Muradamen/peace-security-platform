"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import SocialMediaIcons from "./SocialMediaIcons";
import type { SocialLink } from "../types/cms";
import {
  DEFAULT_INSTITUTIONAL_IDENTITY,
  type ResolvedInstitutionalIdentity,
} from "../lib/institutional";
import {
  defaultLang,
  isLanguageCode,
  useTranslations,
  type LanguageCode,
} from "../i18n/translations";
import {
  getAccountNavigation,
  getPrimaryNavigation,
  isPrimaryItemActive,
  isSubItemActive,
  normalizePathname,
} from "../data/navigation";
import {
  getCurrentUser,
  logout,
  onAuthChanged,
  type AuthUser,
} from "../lib/auth";
import styles from "./SiteHeader.module.css";

interface SiteHeaderProps {
  lang?: string;
  identity: ResolvedInstitutionalIdentity;
  socialLinks?: SocialLink[];
}

export default function SiteHeader({
  lang = defaultLang,
  identity,
  socialLinks = [],
}: SiteHeaderProps) {
  const safeLang: LanguageCode = isLanguageCode(lang) ? lang : defaultLang;
  const t = useTranslations(safeLang);
  const pathname = usePathname() || `/${safeLang}`;
  const router = useRouter();
  const currentPath = normalizePathname(pathname);
  const base = `/${safeLang}`;
  const navGroups = getPrimaryNavigation(safeLang);
  const accountNav = getAccountNavigation(safeLang);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [queryCat, setQueryCat] = useState("");
  const [currentHash, setCurrentHash] = useState("");

  const navRef = useRef<HTMLElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);
  const lastHoveredIdRef = useRef<string | null>(null);

  const isMobileViewport = () =>
    typeof window !== "undefined" && window.innerWidth <= 1050;

  const clearHoverTimer = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  const setScrollLock = useCallback((locked: boolean) => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("nav-scroll-locked", locked);
    document.body.classList.toggle("nav-scroll-locked", locked);
  }, []);

  const closeMobileMenu = useCallback(
    (restoreFocus = false) => {
      setMobileOpen(false);
      setOpenDropdown(null);
      setScrollLock(false);
      if (restoreFocus) {
        toggleBtnRef.current?.focus();
      }
    },
    [setScrollLock]
  );

  const openMobileMenu = useCallback(() => {
    setMobileOpen(true);
    setScrollLock(true);
    const activeGroup = navGroups.find(
      (g) => g.children.length > 0 && isPrimaryItemActive(g, currentPath, base)
    );
    const isAccountActive =
      currentPath === accountNav.loginHref ||
      currentPath === accountNav.signupHref ||
      currentPath === accountNav.accountHref;
    if (activeGroup) {
      setOpenDropdown(activeGroup.id);
    } else if (isAccountActive) {
      setOpenDropdown("account");
    }
    window.setTimeout(() => closeBtnRef.current?.focus(), 30);
  }, [accountNav, base, currentPath, navGroups, setScrollLock]);

  useEffect(() => {
    const syncLocationExtras = () => {
      setQueryCat(new URLSearchParams(window.location.search).get("category") || "");
      setCurrentHash(window.location.hash || "");
    };
    syncLocationExtras();
    window.addEventListener("hashchange", syncLocationExtras);
    return () => window.removeEventListener("hashchange", syncLocationExtras);
  }, [pathname]);

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      try {
        const currentUser = await getCurrentUser();
        if (active) setUser(currentUser);
      } catch (err) {
        console.error("Unable to load Django authentication state.", err);
      }
    };
    void refresh();
    const unsubscribe = onAuthChanged(() => {
      void refresh();
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (
        navRef.current &&
        !navRef.current.contains(target) &&
        !(toggleBtnRef.current && toggleBtnRef.current.contains(target))
      ) {
        setOpenDropdown(null);
        if (mobileOpen) {
          closeMobileMenu(false);
        }
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (openDropdown && !isMobileViewport()) {
        setOpenDropdown(null);
        return;
      }
      if (mobileOpen) {
        closeMobileMenu(true);
      }
    };

    const handleResize = () => {
      if (!isMobileViewport()) {
        setMobileOpen(false);
        setOpenDropdown(null);
        setScrollLock(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      clearHoverTimer();
      setScrollLock(false);
    };
  }, [clearHoverTimer, closeMobileMenu, mobileOpen, openDropdown, setScrollLock]);

  const handleSignOut = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Django logout failed.", error);
    } finally {
      setOpenDropdown(null);
      if (isMobileViewport()) {
        closeMobileMenu(false);
      }
      if (pathname.endsWith("/account")) {
        router.push(`${base}/login`);
      }
    }
  };

  const isLoginActive = currentPath === accountNav.loginHref;
  const isSignupActive = currentPath === accountNav.signupHref;
  const isAccountPageActive = currentPath === accountNav.accountHref;
  const isAccountGroupActive =
    isLoginActive || isSignupActive || isAccountPageActive;

  const accountTriggerLabel = user
    ? (() => {
        const rawName = (
          user.first_name ||
          user.username ||
          user.email ||
          accountNav.label
        ).trim();
        const firstPart = rawName.split(/[\s@]+/)[0] || accountNav.label;
        return firstPart.length > 14 ? `${firstPart.slice(0, 12)}…` : firstPart;
      })()
    : accountNav.label;

  const handleGroupMouseEnter = (id: string) => {
    if (isMobileViewport()) return;
    clearHoverTimer();
    const alreadyOpen = openDropdown === id;
    setOpenDropdown(id);
    if (!alreadyOpen) {
      hoverOpenedAtRef.current = Date.now();
      lastHoveredIdRef.current = id;
    }
  };

  const handleGroupMouseLeave = (id: string) => {
    if (isMobileViewport()) return;
    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      setOpenDropdown((prev) => (prev === id ? null : prev));
      if (lastHoveredIdRef.current === id) {
        lastHoveredIdRef.current = null;
      }
    }, 140);
  };

  const handleTriggerClick = (id: string) => {
    const isOpen = openDropdown === id;
    if (
      !isMobileViewport() &&
      isOpen &&
      lastHoveredIdRef.current === id &&
      Date.now() - hoverOpenedAtRef.current < 260
    ) {
      hoverOpenedAtRef.current = 0;
      return;
    }
    setOpenDropdown(isOpen ? null : id);
  };

  const handleLinkClick = () => {
    if (isMobileViewport()) {
      closeMobileMenu(false);
    } else {
      setOpenDropdown(null);
    }
  };

  return (
    <header className={styles.siteHeader}>
      <div className={styles.topbar}>
        <div className={`${styles.headerContainer} ${styles.topbarContent}`}>
          <div className={styles.topbarLeft}>
            <svg
              className={styles.topbarShield}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" />
            </svg>
            <span>{identity.tagline}</span>
          </div>

          <div className={styles.topbarRight}>
            <nav
              className={styles.topbarLinks}
              aria-label={t("header.utilityNavLabel")}
            >
              <Link href={`${base}/gallery`}>{t("nav.gallery")}</Link>
              <Link href={`${base}/publications`}>{t("nav.publications")}</Link>
              <Link href={`${base}/contact`}>{t("header.topbarContact")}</Link>
            </nav>

            <span className={styles.topbarDivider} aria-hidden="true" />
            <div className={styles.topbarSocial}>
              <SocialMediaIcons
                lang={safeLang}
                socialLinks={socialLinks}
                size="sm"
                variant="topbar"
              />
            </div>
            <span className={styles.topbarDivider} aria-hidden="true" />
            <LanguageSwitcher lang={safeLang} />
          </div>
        </div>
      </div>

      <div className={`${styles.headerContainer} ${styles.headerMain}`}>
        <div className={styles.headerMainTop}>
          <Link
            className={styles.brand}
            href={base}
            aria-label={identity.bureauName}
          >
            <img
              src={identity.logoUrl}
              alt={identity.bureauName}
              className={styles.brandEmblem}
              width={52}
              height={52}
            />

            <div className={styles.brandText}>
              <strong className={styles.brandNameFull}>
                {identity.bureauName}
              </strong>
              <strong className={styles.brandNameCompact}>
                {identity.shortName}
              </strong>
              {safeLang !== "en" && (
                <span className={styles.brandNameEnSub}>
                  {DEFAULT_INSTITUTIONAL_IDENTITY.names.en}
                </span>
              )}
              <span
                className={styles.brandMottoMobile}
                aria-label={t("header.mottoLabel")}
              >
                {identity.mottoInline}
              </span>
            </div>
          </Link>

          <div
            className={styles.headerMottoDesktop}
            aria-label={t("header.mottoLabel")}
          >
            {identity.mottoLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>

          <button
            ref={toggleBtnRef}
            className={styles.menuToggle}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="primary-navigation"
            aria-label={t("header.menuToggleAria")}
            onClick={(e) => {
              e.stopPropagation();
              if (mobileOpen) {
                closeMobileMenu(false);
              } else {
                openMobileMenu();
              }
            }}
          >
            <svg className={styles.menuIcon} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span>{t("header.menu")}</span>
          </button>
        </div>

        <div
          className={`${styles.mobileNavBackdrop} ${
            mobileOpen ? styles.mobileNavBackdropVisible : ""
          }`}
          hidden={!mobileOpen}
          aria-hidden="true"
          onClick={() => closeMobileMenu(true)}
        />

        <nav
          ref={navRef}
          id="primary-navigation"
          className={`${styles.navContainer} ${
            mobileOpen ? styles.navContainerOpen : ""
          }`}
          aria-label={t("header.mainNavLabel")}
        >
          <div className={styles.mobileDrawerHeader}>
            <span className={styles.mobileDrawerTitle}>
              {t("header.drawerTitle")}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              className={styles.mobileDrawerClose}
              aria-label={t("header.closeMenuAria")}
              onClick={() => closeMobileMenu(true)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
              <span>{t("header.closeMenu")}</span>
            </button>
          </div>

          <ul className={styles.navList}>
            {navGroups.map((group) => {
              const groupActive = isPrimaryItemActive(group, currentPath, base);
              const hasChildren = group.children.length > 0;
              const isOpen = openDropdown === group.id;

              if (!hasChildren) {
                return (
                  <li key={group.id} className={styles.navItem}>
                    <Link
                      href={group.href}
                      className={`${styles.navLink} ${
                        groupActive ? styles.navLinkActive : ""
                      }`}
                      aria-current={groupActive ? "page" : undefined}
                      onClick={handleLinkClick}
                    >
                      <span>{group.label}</span>
                    </Link>
                  </li>
                );
              }

              const triggerId = `nav-trigger-${group.id}`;
              const menuId = `submenu-${group.id}`;
              const hasExactSubMatch = group.children.some((child) => {
                const [pathAndQuery, hashPart] = child.href.split("#");
                const [basePart] = pathAndQuery.split("?");
                const cleanBase = basePart.replace(/\/+$/, "") || "/";
                if (cleanBase !== currentPath) return false;
                if (child.queryCategory && queryCat === child.queryCategory) {
                  return true;
                }
                if (!child.queryCategory && hashPart && currentHash === `#${hashPart}`) {
                  return true;
                }
                return false;
              });

              return (
                <li
                  key={group.id}
                  className={`${styles.navItem} ${
                    isOpen ? styles.navItemOpen : ""
                  }`}
                  onMouseEnter={() => handleGroupMouseEnter(group.id)}
                  onMouseLeave={() => handleGroupMouseLeave(group.id)}
                >
                  <button
                    id={triggerId}
                    type="button"
                    className={`${styles.navLink} ${styles.navTrigger} ${
                      groupActive ? styles.navLinkActive : ""
                    }`}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-controls={menuId}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTriggerClick(group.id);
                    }}
                  >
                    <span>{group.label}</span>
                    <svg
                      className={styles.dropdownArrow}
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                    >
                      <path d="m3 6 5 5 5-5" />
                    </svg>
                  </button>

                  <ul
                    id={menuId}
                    className={`${styles.dropdownMenu} ${
                      group.alignRight ? styles.alignRight : ""
                    }`}
                    aria-labelledby={triggerId}
                  >
                    {group.children.map((child) => {
                      const [pathAndQuery, hashPart] = child.href.split("#");
                      const [basePart] = pathAndQuery.split("?");
                      const cleanBase = basePart.replace(/\/+$/, "") || "/";
                      const exactMatch =
                        cleanBase === currentPath &&
                        ((Boolean(child.queryCategory) &&
                          queryCat === child.queryCategory) ||
                          (!child.queryCategory &&
                            Boolean(hashPart) &&
                            currentHash === `#${hashPart}`));
                      const childActive = hasExactSubMatch
                        ? exactMatch
                        : isSubItemActive(child, currentPath, base);

                      return (
                        <li key={child.href} role="none">
                          <Link
                            href={child.href}
                            className={`${styles.dropdownLink} ${
                              childActive ? styles.dropdownLinkActive : ""
                            }`}
                            aria-current={childActive ? "page" : undefined}
                            onClick={handleLinkClick}
                          >
                            <span>{child.label}</span>
                            <svg viewBox="0 0 16 16" aria-hidden="true">
                              <path d="m6 3 5 5-5 5" />
                            </svg>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              );
            })}
          </ul>

          <div className={styles.headerActions}>
            <div
              className={`${styles.navItem} ${
                openDropdown === "account" ? styles.navItemOpen : ""
              }`}
              onMouseEnter={() => handleGroupMouseEnter("account")}
              onMouseLeave={() => handleGroupMouseLeave("account")}
            >
              <button
                id="nav-trigger-account"
                type="button"
                className={`${styles.navLink} ${styles.navTrigger} ${
                  styles.accountTrigger
                } ${isAccountGroupActive ? styles.navLinkActive : ""}`}
                aria-expanded={openDropdown === "account"}
                aria-haspopup="true"
                aria-controls="submenu-account"
                onClick={(e) => {
                  e.stopPropagation();
                  handleTriggerClick("account");
                }}
              >
                <svg
                  className={styles.accountUserIcon}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span>{accountTriggerLabel}</span>
                <svg
                  className={styles.dropdownArrow}
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path d="m3 6 5 5 5-5" />
                </svg>
              </button>

              <ul
                id="submenu-account"
                className={`${styles.dropdownMenu} ${styles.alignRight}`}
                aria-labelledby="nav-trigger-account"
              >
                {user ? (
                  <>
                    <li role="none" className={styles.accountUserSummary}>
                      <span className={styles.accountSummaryLabel}>
                        {accountNav.signedInAsLabel}
                      </span>
                      <strong className={styles.accountSummaryEmail}>
                        {user.email || user.username}
                      </strong>
                    </li>
                    <li role="none">
                      <Link
                        href={accountNav.accountHref}
                        className={`${styles.dropdownLink} ${
                          isAccountPageActive ? styles.dropdownLinkActive : ""
                        }`}
                        aria-current={isAccountPageActive ? "page" : undefined}
                        onClick={handleLinkClick}
                      >
                        <span>{accountNav.accountLabel}</span>
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="m6 3 5 5-5 5" />
                        </svg>
                      </Link>
                    </li>
                    <li role="none">
                      <button
                        type="button"
                        className={`${styles.dropdownLink} ${styles.dropdownActionBtn}`}
                        onClick={handleSignOut}
                      >
                        <span>{accountNav.signOutLabel}</span>
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="m6 3 5 5-5 5" />
                        </svg>
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li role="none">
                      <Link
                        href={accountNav.loginHref}
                        className={`${styles.dropdownLink} ${
                          isLoginActive ? styles.dropdownLinkActive : ""
                        }`}
                        aria-current={isLoginActive ? "page" : undefined}
                        onClick={handleLinkClick}
                      >
                        <span>{accountNav.loginLabel}</span>
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="m6 3 5 5-5 5" />
                        </svg>
                      </Link>
                    </li>
                    <li role="none">
                      <Link
                        href={accountNav.signupHref}
                        className={`${styles.dropdownLink} ${
                          isSignupActive ? styles.dropdownLinkActive : ""
                        }`}
                        aria-current={isSignupActive ? "page" : undefined}
                        onClick={handleLinkClick}
                      >
                        <span>{accountNav.signupLabel}</span>
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="m6 3 5 5-5 5" />
                        </svg>
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>

            <form
              className={styles.searchForm}
              action={`${base}/search`}
              method="GET"
              role="search"
            >
              <label className={styles.visuallyHidden} htmlFor="site-search">
                {t("header.searchLabel")}
              </label>

              <input
                id="site-search"
                type="search"
                name="q"
                placeholder={t("header.searchPlaceholder")}
                aria-label={t("header.searchLabel")}
              />

              <button type="submit" aria-label={t("header.searchSubmit")}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m16 16 5 5" />
                </svg>
              </button>
            </form>
          </div>
        </nav>
      </div>
    </header>
  );
}
