import type { Metadata, Viewport } from "next";
import "../styles/global.css";
import { defaultLang } from "../i18n/translations";
import { getSiteOrigin } from "../lib/seo";

const siteOrigin = getSiteOrigin();

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: "Harari Region Peace and Security Bureau",
    template: "%s | Harari Region Peace and Security Bureau",
  },
  description:
    "Official portal of the Harari Region Peace and Security Bureau — peacebuilding, public safety, rule of law, emergency contacts, and regional updates.",
  openGraph: {
    type: "website",
    siteName: "Harari Region Peace and Security Bureau",
    title: "Harari Region Peace and Security Bureau",
    description:
      "Official portal for peacebuilding, public safety, rule of law, emergency contacts, and official updates in Harari Region.",
    images: [{ url: "/images/harar.jpg", alt: "Historic Harar city" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harari Region Peace and Security Bureau",
    description:
      "Official portal for peacebuilding, public safety, rule of law, emergency contacts, and official updates in Harari Region.",
    images: ["/images/harar.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#124075",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={defaultLang} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Ethiopic:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
