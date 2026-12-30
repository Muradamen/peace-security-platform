import type {
  Announcement,
  ApiResult,
  ContactInfo,
  Department,
  GalleryAlbum,
  HeroSlide,
  HomepagePayload,
  InstitutionalIdentityPayload,
  LanguageCode,
  NewsArticle,
  NewsCategory,
  PageData,
  PaginatedResponse,
  PartnerOrganization,
  Publication,
  SocialLink,
} from "../types/cms";

const rawBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "";
export const API_BASE_URL = rawBaseUrl.replace(/\/+$/, "");

export function isApiConfigured(): boolean {
  return Boolean(API_BASE_URL);
}

export function sanitizeUrl(url: string | null | undefined, fallback = "#"): string {
  if (!url) return fallback;
  const trimmed = url.trim();
  if (trimmed.startsWith("/")) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    return fallback;
  }
  return fallback;
}

export function resolveMediaUrl(pathOrUrl: string | null | undefined): string | null {
  if (!pathOrUrl) return null;
  const trimmed = pathOrUrl.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return sanitizeUrl(trimmed, "");
  }
  if (
    trimmed.startsWith("/images/") ||
    trimmed.startsWith("/assets/") ||
    trimmed.startsWith("/favicon")
  ) {
    return trimmed;
  }
  if (trimmed.startsWith("/") && API_BASE_URL) {
    return `${API_BASE_URL}${trimmed}`;
  }
  if (trimmed.startsWith("/")) {
    return trimmed;
  }
  return null;
}

async function apiGet<T>(path: string, timeoutMs = 2500): Promise<ApiResult<T>> {
  if (!API_BASE_URL) {
    return { data: null, error: "API base URL not configured", offline: true };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) {
      return {
        data: null,
        error: `CMS API responded with status ${response.status}`,
        offline: false,
      };
    }
    const data = (await response.json()) as T;
    return { data, error: null, offline: false };
  } catch (err) {
    return {
      data: null,
      error: err instanceof Error ? err.message : "Unable to reach CMS API",
      offline: true,
    };
  } finally {
    clearTimeout(timer);
  }
}

const CACHE_TTL_MS =
  process.env.NODE_ENV === "production" ? Number.POSITIVE_INFINITY : 30_000;

interface CacheEntry<T> {
  result: ApiResult<T>;
  timestamp: number;
}

const responseCache = new Map<string, CacheEntry<unknown>>();
const inFlightRequests = new Map<string, Promise<ApiResult<unknown>>>();

function setCachedSuccess<T>(key: string, data: T): void {
  responseCache.set(key, {
    result: { data, error: null, offline: false },
    timestamp: Date.now(),
  });
}

async function cachedApiGet<T>(
  cacheKey: string,
  fetcher: () => Promise<ApiResult<T>>
): Promise<ApiResult<T>> {
  if (!API_BASE_URL) {
    return { data: null, error: "API base URL not configured", offline: true };
  }

  const cached = responseCache.get(cacheKey) as CacheEntry<T> | undefined;
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.result;
  }

  const pending = inFlightRequests.get(cacheKey) as Promise<ApiResult<T>> | undefined;
  if (pending) {
    return pending;
  }

  const requestPromise = fetcher()
    .then((result) => {
      if (!result.error && result.data !== null) {
        responseCache.set(cacheKey, { result, timestamp: Date.now() });
      }
      return result;
    })
    .finally(() => {
      inFlightRequests.delete(cacheKey);
    });

  inFlightRequests.set(cacheKey, requestPromise as Promise<ApiResult<unknown>>);
  return requestPromise;
}

export function fetchInstitutionalIdentity(
  lang: LanguageCode
): Promise<ApiResult<InstitutionalIdentityPayload>> {
  return cachedApiGet<InstitutionalIdentityPayload>(
    `institutional-identity:${lang}`,
    () =>
      apiGet<InstitutionalIdentityPayload>(
        `/api/v1/institutional-identity/?lang=${encodeURIComponent(lang)}`
      )
  );
}

export async function fetchHomepage(
  lang: LanguageCode
): Promise<ApiResult<HomepagePayload>> {
  const result = await apiGet<HomepagePayload>(
    `/api/v1/homepage/?lang=${encodeURIComponent(lang)}`
  );
  if (!result.error && result.data) {
    if (result.data.site) {
      setCachedSuccess(`institutional-identity:${lang}`, result.data.site);
    }
    setCachedSuccess(`contact:${lang}`, { contact: result.data.contact ?? null });
    if (Array.isArray(result.data.social_links)) {
      setCachedSuccess<PaginatedResponse<SocialLink>>("social-links", {
        count: result.data.social_links.length,
        next: null,
        previous: null,
        results: result.data.social_links,
      });
    }
  }
  return result;
}

export function fetchHeroSlides(lang: LanguageCode): Promise<ApiResult<PaginatedResponse<HeroSlide>>> {
  return apiGet<PaginatedResponse<HeroSlide>>(`/api/v1/hero-slides/?lang=${encodeURIComponent(lang)}`);
}

export function fetchPage(slug: string, lang: LanguageCode): Promise<ApiResult<PageData>> {
  return apiGet<PageData>(`/api/v1/pages/${encodeURIComponent(slug)}/?lang=${encodeURIComponent(lang)}`);
}

export function fetchNews(params: {
  lang: LanguageCode;
  page?: number;
  search?: string;
  category?: string;
}): Promise<ApiResult<PaginatedResponse<NewsArticle>>> {
  const qs = new URLSearchParams({ lang: params.lang });
  if (params.page && params.page > 1) qs.set("page", String(params.page));
  if (params.search) qs.set("search", params.search);
  if (params.category) qs.set("category__slug", params.category);
  return apiGet<PaginatedResponse<NewsArticle>>(`/api/v1/news/?${qs.toString()}`);
}

export function fetchNewsArticle(slug: string, lang: LanguageCode): Promise<ApiResult<NewsArticle>> {
  return apiGet<NewsArticle>(`/api/v1/news/${encodeURIComponent(slug)}/?lang=${encodeURIComponent(lang)}`);
}

export function fetchNewsCategories(lang: LanguageCode): Promise<ApiResult<PaginatedResponse<NewsCategory>>> {
  return apiGet<PaginatedResponse<NewsCategory>>(`/api/v1/news/categories/?lang=${encodeURIComponent(lang)}`);
}

export function fetchAnnouncements(params: {
  lang: LanguageCode;
  page?: number;
  search?: string;
}): Promise<ApiResult<PaginatedResponse<Announcement>>> {
  const qs = new URLSearchParams({ lang: params.lang });
  if (params.page && params.page > 1) qs.set("page", String(params.page));
  if (params.search) qs.set("search", params.search);
  return apiGet<PaginatedResponse<Announcement>>(`/api/v1/announcements/?${qs.toString()}`);
}

export function fetchPublications(params: {
  lang: LanguageCode;
  page?: number;
  category?: string;
  search?: string;
}): Promise<ApiResult<PaginatedResponse<Publication>>> {
  const qs = new URLSearchParams({ lang: params.lang });
  if (params.page && params.page > 1) qs.set("page", String(params.page));
  if (params.category) qs.set("category", params.category);
  if (params.search) qs.set("search", params.search);
  return apiGet<PaginatedResponse<Publication>>(`/api/v1/publications/?${qs.toString()}`);
}

export function fetchDepartments(lang: LanguageCode): Promise<ApiResult<PaginatedResponse<Department>>> {
  return apiGet<PaginatedResponse<Department>>(`/api/v1/departments/?lang=${encodeURIComponent(lang)}`);
}

export function fetchGallery(lang: LanguageCode): Promise<ApiResult<PaginatedResponse<GalleryAlbum>>> {
  return apiGet<PaginatedResponse<GalleryAlbum>>(`/api/v1/gallery/?lang=${encodeURIComponent(lang)}`);
}

export function fetchContactInfo(lang: LanguageCode): Promise<ApiResult<{ contact: ContactInfo | null }>> {
  return cachedApiGet<{ contact: ContactInfo | null }>(
    `contact:${lang}`,
    () => apiGet<{ contact: ContactInfo | null }>(`/api/v1/contact/?lang=${encodeURIComponent(lang)}`)
  );
}

export function fetchSocialLinks(): Promise<ApiResult<PaginatedResponse<SocialLink>>> {
  return cachedApiGet<PaginatedResponse<SocialLink>>(
    "social-links",
    () => apiGet<PaginatedResponse<SocialLink>>("/api/v1/social-links/")
  );
}

export function fetchPartners(lang: LanguageCode): Promise<ApiResult<PaginatedResponse<PartnerOrganization>>> {
  return apiGet<PaginatedResponse<PartnerOrganization>>(`/api/v1/partners/?lang=${encodeURIComponent(lang)}`);
}

export const OFFICIAL_FACEBOOK_URL = "https://web.facebook.com/profile.php?id=100086086821577";
