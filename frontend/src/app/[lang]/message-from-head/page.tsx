import type { Metadata } from "next";
import HeadMessageClient from "../../../components/leadership/HeadMessageClient";
import { HEAD_MESSAGE_CONTENT } from "../../../lib/headMessageData";
import { defaultLang, isLanguageCode } from "../../../i18n/translations";
import type { LanguageCode } from "../../../types/cms";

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
  const content = HEAD_MESSAGE_CONTENT[lang] || HEAD_MESSAGE_CONTENT.en;
  return { title: content.pageTitle, description: content.seoDescription };
}

export default async function LangHeadMessagePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <HeadMessageClient initialLang={lang} />;
}
