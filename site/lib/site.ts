/**
 * Site-wide settings that are not translated text.
 */

export const locales = ["en", "fr", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Text direction per locale. Arabic mirrors the whole layout. */
export const localeDir: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  fr: "ltr",
  ar: "rtl",
};

/** Labels shown in the language selector, always in their own language. */
export const localeLabels: Record<Locale, { code: string; name: string }> = {
  en: { code: "EN", name: "English" },
  fr: { code: "FR", name: "Français" },
  ar: { code: "AR", name: "العربية" },
};

export const site = {
  name: "French for Gulf",
  /** Public URL, used for canonical and hreflang links. Set NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /**
   * Instagram profile URL. Not supplied yet: while it is empty the footer
   * does not show the Instagram icon.
   */
  instagramUrl: "",
};
