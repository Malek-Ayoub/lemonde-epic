"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeLabels, type Locale } from "@/content/i18n/config";

/** Toggles locale while preserving the current path (e.g. /en/le-monde ->
 * /ar/le-monde). Client component because it reads the active pathname. */
export function LanguageSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname();

  function pathForLocale(target: Locale): string {
    const segments = pathname.split("/");
    // segments[0] is "" (leading slash); segments[1] is the locale.
    segments[1] = target;
    return segments.join("/") || `/${target}`;
  }

  return (
    <nav aria-label={label} className="flex items-center gap-3 text-sm">
      {locales.map((option) => {
        const isActive = option === locale;
        return (
          <Link
            key={option}
            href={pathForLocale(option)}
            hrefLang={option}
            aria-current={isActive ? "true" : undefined}
            className={`-my-1 inline-flex items-center py-1 text-[0.8125rem] sm:-my-2 sm:py-2 sm:text-sm ${
              isActive
                ? "font-medium text-white underline underline-offset-4"
                : "text-brand-detail/80 hover:text-white"
            }`}
          >
            {localeLabels[option]}
          </Link>
        );
      })}
    </nav>
  );
}
