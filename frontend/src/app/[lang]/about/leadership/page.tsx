import type { Metadata } from "next";
import LeadershipPortal from "../../../../components/leadership/LeadershipPortal";
import { LEADERSHIP_PAGE_DATA } from "../../../../data/leadership";
import { defaultLang, isLanguageCode } from "../../../../i18n/translations";
import type { LanguageCode } from "../../../../types/cms";

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "om" }, { lang: "am" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang: LanguageCode = isLanguageCode(raw) ? raw : defaultLang;
  const content = LEADERSHIP_PAGE_DATA[lang] || LEADERSHIP_PAGE_DATA.en;
  return { title: content.seoTitle, description: content.seoDescription };
}

export default async function LangAboutLeadershipPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <LeadershipPortal lang={lang} />;
}
