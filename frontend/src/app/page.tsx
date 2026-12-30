import { redirect } from "next/navigation";
import { defaultLang } from "../i18n/translations";

export default function RootRedirectPage() {
  redirect(`/${defaultLang}`);
}
