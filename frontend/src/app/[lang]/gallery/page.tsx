import type { Metadata } from "next";
import PageBanner from "../../../components/PageBanner";
import GalleryLightboxClient, {
  type GalleryLightboxPhoto,
} from "../../../components/GalleryLightboxClient";
import { fetchGallery, resolveMediaUrl } from "../../../lib/api";
import { getGalleryLabels, getGalleryPhotos } from "../../../lib/gallery";
import { HOMEPAGE_COPY } from "../../../lib/homepageCopy";
import { buildPageMetadata } from "../../../lib/seo";
import type { LanguageCode } from "../../../types/cms";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const copy = HOMEPAGE_COPY[lang] || HOMEPAGE_COPY.en;
  return buildPageMetadata({
    lang,
    path: "/gallery",
    title: copy.gallerySection.heading,
    description: copy.gallerySection.lead,
    image: "/images/post.jpg",
  });
}

export default async function GalleryPage({ params }: PageProps) {
  const { lang: rawLang } = await params;
  const lang = (["en", "om", "am"].includes(rawLang) ? rawLang : "en") as LanguageCode;
  const copy = HOMEPAGE_COPY[lang] || HOMEPAGE_COPY.en;
  const labels = getGalleryLabels(lang);
  const galleryRes = await fetchGallery(lang);
  const albums = galleryRes.data?.results ?? [];

  const cmsPhotos: GalleryLightboxPhoto[] = albums.flatMap((album) => {
    const albumCategory = (album.category || "").toLowerCase();
    const mappedCat =
      albumCategory.includes("dialog") || albumCategory.includes("peace")
        ? "dialogue"
        : albumCategory.includes("secur") || albumCategory.includes("police")
        ? "security"
        : albumCategory.includes("land") || albumCategory.includes("harar")
        ? "landmarks"
        : "community";
    const cover =
      resolveMediaUrl(album.cover_image || album.photos?.[0]?.image) ||
      "/images/harar.jpg";
    if (album.photos && album.photos.length > 0) {
      return album.photos.map((photo) => ({
        image: resolveMediaUrl(photo.image) || cover,
        alt: photo.alt_text || album.translation?.title || album.slug,
        title: album.translation?.title || album.slug,
        caption: photo.caption || album.translation?.description || "",
        category: mappedCat,
        categoryLabel: album.category || labels.categories[mappedCat],
        dateLabel: album.event_date || undefined,
      }));
    }
    return [
      {
        image: cover,
        alt: album.translation?.title || album.slug,
        title: album.translation?.title || album.slug,
        caption: album.translation?.description || "",
        category: mappedCat,
        categoryLabel: album.category || labels.categories[mappedCat],
        dateLabel: album.event_date || undefined,
      },
    ];
  });

  const localPhotos: GalleryLightboxPhoto[] = getGalleryPhotos(lang).map((photo) => ({
    image: photo.image,
    alt: photo.alt,
    title: photo.title,
    caption: photo.caption,
    category: photo.category,
    categoryLabel: labels.categories[photo.category],
    dateLabel: photo.dateLabel,
  }));

  const allPhotos = cmsPhotos.length > 0 ? cmsPhotos : localPhotos;

  const tabs = [
    { key: "all", label: labels.allLabel },
    { key: "dialogue", label: labels.categories.dialogue },
    { key: "community", label: labels.categories.community },
    { key: "security", label: labels.categories.security },
    { key: "landmarks", label: labels.categories.landmarks },
  ];

  return (
    <>
      <PageBanner
        title={copy.gallerySection.heading}
        subtitle={copy.gallerySection.lead}
        lang={lang}
      />

      <section className="section">
        <div className="container">
          <GalleryLightboxClient
            photos={allPhotos}
            tabs={tabs}
            filterAriaLabel={labels.filterAriaLabel}
            photosCountLabel={labels.photosCountLabel}
            openLabel={labels.openLabel}
            closeLabel={labels.closeLabel}
            prevLabel={labels.prevLabel}
            nextLabel={labels.nextLabel}
            emptyText={labels.emptyText}
          />
        </div>
      </section>
    </>
  );
}
