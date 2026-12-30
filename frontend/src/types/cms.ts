export type LanguageCode = "en" | "om" | "am";

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface ApiResult<T> {
  data: T | null;
  error: string | null;
  offline: boolean;
}

export interface HeroSlideTranslation {
  language: LanguageCode;
  title: string;
  subtitle: string;
  description: string;
  alt_text: string;
  cta_title: string;
  cta_url: string;
  secondary_cta_title: string;
  secondary_cta_url: string;
  is_fallback?: boolean;
}

export interface HeroSlide {
  id: number;
  slug: string;
  image: string;
  display_order: number;
  start_date: string | null;
  end_date: string | null;
  is_active: boolean;
  translation: HeroSlideTranslation | null;
}

export interface PageTranslation {
  language: LanguageCode;
  title: string;
  subtitle: string;
  description: string;
  content: string;
  sections_json: Array<{ title?: string; desc?: string; items?: string[] }>;
  seo_title: string;
  seo_description: string;
  is_fallback?: boolean;
  requested_language?: string;
}

export interface PageData {
  id: number;
  page_key: string;
  slug: string;
  featured_image: string | null;
  status: string;
  published_at: string | null;
  display_order: number;
  translation: PageTranslation | null;
  available_languages: LanguageCode[];
  updated_at: string;
}

export interface InstitutionalService {
  id: number;
  slug: string;
  service_kind?: "core_priority" | "digital_service";
  icon_name: string;
  target_url: string;
  display_order: number;
  is_active: boolean;
  translation: {
    language: LanguageCode;
    title: string;
    description: string;
  } | null;
}

export interface NewsCategory {
  id: number;
  slug: string;
  name: string;
  name_en: string;
  name_om: string;
  name_am: string;
}

export interface NewsImage {
  id: number;
  image: string;
  caption: string;
  alt_text: string;
  display_order: number;
}

export interface NewsAttachment {
  id: number;
  title: string;
  file: string;
}

export interface NewsArticle {
  id: number;
  slug: string;
  category: NewsCategory;
  tags: string[];
  featured_image: string | null;
  featured_image_alt: string;
  is_featured: boolean;
  status: string;
  published_at: string | null;
  translation: {
    language: LanguageCode;
    title: string;
    excerpt: string;
    body: string;
    seo_title: string;
    seo_description: string;
    is_fallback?: boolean;
  } | null;
  gallery_images: NewsImage[];
  attachments: NewsAttachment[];
  related_slugs: string[];
  created_at: string;
  updated_at: string;
}

export interface Announcement {
  id: number;
  slug: string;
  category: string;
  priority: "normal" | "high" | "urgent";
  is_event?: boolean;
  event_date?: string | null;
  event_location?: string;
  attachment: string | null;
  status: string;
  published_at: string | null;
  expires_at: string | null;
  translation: {
    language: LanguageCode;
    title: string;
    description: string;
    seo_title: string;
    seo_description: string;
    is_fallback?: boolean;
  } | null;
  created_at: string;
}

export interface Publication {
  id: number;
  slug: string;
  category: "report" | "official_document" | "policy" | "guideline" | "research";
  category_display: string;
  document_file: string;
  access_status: string;
  file_size_bytes: number;
  status: string;
  published_at: string | null;
  translation: {
    language: LanguageCode;
    title: string;
    description: string;
    seo_title: string;
    seo_description: string;
    is_fallback?: boolean;
  } | null;
  created_at: string;
}

export interface Department {
  id: number;
  slug: string;
  image: string | null;
  director_info: { name: string; title: string } | null;
  contact_email: string;
  contact_phone: string;
  display_order: number;
  is_active: boolean;
  translation: {
    language: LanguageCode;
    name: string;
    description: string;
    responsibilities: string[];
    is_fallback?: boolean;
  } | null;
}

export interface GalleryAlbum {
  id: number;
  slug: string;
  category: string;
  event_date: string | null;
  cover_image: string | null;
  status: string;
  translation: {
    language: LanguageCode;
    title: string;
    description: string;
  } | null;
  photos: Array<{
    id: number;
    image: string;
    caption: string;
    alt_text: string;
    display_order: number;
  }>;
}

export interface BureauStatistic {
  id: number;
  slug: string;
  value: string;
  source_reference: string;
  is_verified: boolean;
  display_order: number;
  translation: {
    language: LanguageCode;
    label: string;
    unit_note: string;
  } | null;
}

export interface SocialLink {
  id: number;
  platform: string;
  label: string;
  url: string;
  is_verified: boolean;
  display_order: number;
}

export interface ContactInfo {
  id: number;
  office_address: string;
  office_hours: string;
  primary_phone: string;
  secondary_phone: string;
  official_email: string;
  updated_at: string;
}

export interface InstitutionalIdentityPayload {
  language: LanguageCode;
  bureau_name: string;
  short_name: string;
  tagline: string;
  motto: string;
  logo_url: string | null;
  show_motto_in_hero: boolean;
  show_trilingual_motto_in_footer: boolean;
  footer_copyright: string;
  names: {
    en: string;
    om: string;
    am: string;
    short_en: string;
    short_om: string;
    short_am: string;
    extended_om: string;
    use_extended_name_om: boolean;
  };
  mottos: {
    en: string;
    om: string;
    am: string;
  };
  taglines: {
    en: string;
    om: string;
    am: string;
  };
  copyrights: {
    en: string;
    om: string;
    am: string;
  };
}

export interface PartnerOrganization {
  id: number;
  slug: string;
  partner_type:
    | "government"
    | "community"
    | "federal"
    | "regional"
    | "civic"
    | "academic"
    | "international";
  logo: string | null;
  website_url: string;
  is_verified: boolean;
  display_order: number;
  translation: {
    language: LanguageCode;
    name: string;
    description: string;
  } | null;
}

export interface HomepagePayload {
  language: LanguageCode;
  site: InstitutionalIdentityPayload;
  hero_slides: HeroSlide[];
  about_page: PageData | null;
  leadership_message: PageData | null;
  peace_building_page: PageData | null;
  public_security_page: PageData | null;
  community_engagement_page: PageData | null;
  services: InstitutionalService[];
  digital_services: InstitutionalService[];
  latest_news: NewsArticle[];
  announcements: Announcement[];
  upcoming_events: Announcement[];
  partners: PartnerOrganization[];
  publications: Publication[];
  gallery_albums: GalleryAlbum[];
  statistics: BureauStatistic[];
  social_links: SocialLink[];
  contact: ContactInfo | null;
}
