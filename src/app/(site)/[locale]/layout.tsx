import type { Metadata } from "next";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import {
  Inter,
  Playfair_Display,
  Noto_Kufi_Arabic,
  Aref_Ruqaa,
} from "next/font/google";
import "../../globals.css";
import "../../fonts-menu.css";
import {
  isLocale,
  locales,
  localeDirection,
  type Locale,
} from "@/content/i18n/config";
import { getDictionary } from "@/content/i18n";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

// Body (Latin), display serif (Latin), and Arabic fonts.
const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
/** Shared English display face — homepage restaurant names + full menu EN. */
const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const arabic = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  variable: "--font-ar",
  display: "swap",
});

/** Legacy English script face (kept for non-menu surfaces). */
const nickainley = localFont({
  src: "../../../fonts/Nickainley.ttf",
  variable: "--font-nickainley",
  display: "swap",
  weight: "400",
  fallback: ["cursive", "serif"],
});

/**
 * Ruqʿah-style fallback for Arabic menu type when Sultan Nizar Pro is not
 * installed / not yet dropped into /public/fonts.
 */
const arefRuqaa = Aref_Ruqaa({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-aref-ruqaa",
  display: "swap",
});

// Prerender known locales; unknown locales fall through to notFound().
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return {
    title: dict.metadata.siteName,
    description: dict.metadata.description,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const activeLocale: Locale = locale;
  const dict = getDictionary(activeLocale);
  const dir = localeDirection[activeLocale];
  // English site-wide face matches homepage restaurant names (Playfair / font-serif).
  const bodyFont = activeLocale === "ar" ? "font-arabic" : "font-serif";

  return (
    <html
      lang={activeLocale}
      dir={dir}
      className={`${body.variable} ${display.variable} ${arabic.variable} ${nickainley.variable} ${arefRuqaa.variable} h-full`}
    >
      <body
        className={`flex min-h-full flex-col antialiased ${bodyFont}`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-4 focus:rounded focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
        >
          {dict.common.skipToContent}
        </a>
        <SiteHeader locale={activeLocale} dict={dict} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter dict={dict} />
      </body>
    </html>
  );
}
