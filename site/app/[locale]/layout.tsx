import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";

// Self-hosted fonts (@fontsource): no request to Google Fonts.
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";
// Arabic: Noto Naskh Arabic (titles, prices), IBM Plex Sans Arabic (text). Downloaded only when Arabic text is shown.
import "@fontsource/noto-naskh-arabic/500.css";
import "@fontsource/noto-naskh-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/300.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@/styles/globals.css";

import { SiteProvider } from "@/components/SiteProvider";
import { getContent } from "@/content";
import { isLocale, localeDir, locales, site } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { content } = getContent(locale);
  return {
    metadataBase: new URL(site.url),
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}`])), "x-default": "/en" },
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#1f1827",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { contentLocale } = getContent(locale);

  return (
    <html lang={locale} dir={localeDir[locale]} data-scroll-behavior="smooth">
      <body>
        {/* lang = language the text is actually in (English if a translation is ever missing). */}
        <div className="ffg" id="top" dir={localeDir[locale]} lang={contentLocale}>
          <SiteProvider locale={locale}>{children}</SiteProvider>
        </div>
      </body>
    </html>
  );
}
