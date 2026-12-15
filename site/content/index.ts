import type { Locale } from "@/lib/site";
import { ar } from "./ar";
import { en, type Content } from "./en";
import { fr } from "./fr";

export type { Content };

const translations: Record<Locale, Content | null> = { en, fr, ar };

/**
 * Returns the text for a locale, falling back to English while a translation
 * is missing. `contentLocale` is the language the text is actually written in.
 */
export function getContent(locale: Locale): {
  content: Content;
  contentLocale: Locale;
  isFallback: boolean;
} {
  const translated = translations[locale];
  if (translated) return { content: translated, contentLocale: locale, isFallback: false };
  return { content: en, contentLocale: "en", isFallback: locale !== "en" };
}
