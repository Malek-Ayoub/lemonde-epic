// Internationalization configuration.
// Keep this list as the single source of truth for supported locales.

export const locales = ["en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Text direction per locale, used to set the `dir` attribute on <html>. */
export const localeDirection: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  ar: "rtl",
};

/** Native language names, shown in the language switcher. */
export const localeLabels: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
};

/** Type guard that narrows an arbitrary string to a supported Locale. */
export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
