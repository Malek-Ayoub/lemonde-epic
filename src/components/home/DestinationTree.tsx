import Link from "next/link";
import type { Locale } from "@/content/i18n/config";
import type { Dictionary } from "@/content/i18n/types";
import type { Restaurant } from "@/content/restaurants/types";
import { restaurantPath } from "@/lib/paths";

/**
 * App-style destination picker: one headline at the top, a forked tree, and
 * two large buttons — Le Monde (steel-blue) and Epic (warm gold).
 */
export function DestinationTree({
  restaurants,
  locale,
  dict,
}: {
  restaurants: Restaurant[];
  locale: Locale;
  dict: Dictionary;
}) {
  const leMonde = restaurants.find((restaurant) => restaurant.slug === "le-monde");
  const epic = restaurants.find((restaurant) => restaurant.slug === "epic-lounge");

  if (!leMonde || !epic) return null;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100dvh-5.25rem)] flex-col items-center justify-center overflow-hidden px-5 py-8 sm:min-h-[calc(100dvh-7rem)] sm:px-8"
    >
      {/* Soft app atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[#1a1a1a]" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_20%,rgba(115,147,179,0.18)_0%,transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_85%,rgba(243,183,98,0.16)_0%,transparent_55%)]" />
      </div>

      {/* Top sentence */}
      <div className="home-tree-fade w-full max-w-md text-center">
        <h1
          id="hero-heading"
          className="font-serif text-[1.85rem] leading-[1.15] text-brand-detail sm:text-4xl"
        >
          <span className="block">{dict.home.heroTitleTop}</span>
          <span className="block text-white">{dict.home.heroTitleBottom}</span>
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-brand-detail/80">
          {dict.home.heroLede}
        </p>
      </div>

      {/* Tree + buttons stay LTR so branches always match button positions */}
      <div dir="ltr" className="flex w-full max-w-sm flex-col items-center sm:max-w-md">
      {/* Tree fork */}
      <div className="relative mt-2 w-full sm:mt-4" aria-hidden="true">
        <svg
          viewBox="0 0 320 140"
          className="mx-auto h-28 w-full sm:h-36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Trunk */}
          <path
            d="M160 0 V48"
            stroke="#d4af37"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="home-tree-draw"
          />
          {/* Branch → Le Monde (start side in LTR = left; mirrors in RTL via scale) */}
          <path
            d="M160 48 C160 78, 70 78, 70 110"
            stroke="#7393B3"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="home-tree-draw home-tree-draw-delay-1"
          />
          {/* Branch → Epic */}
          <path
            d="M160 48 C160 78, 250 78, 250 110"
            stroke="#f3b762"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="home-tree-draw home-tree-draw-delay-2"
          />
          {/* End nodes */}
          <circle
            cx="70"
            cy="118"
            r="4.5"
            fill="#7393B3"
            className="home-tree-fade home-tree-fade-delay-3"
          />
          <circle
            cx="250"
            cy="118"
            r="4.5"
            fill="#f3b762"
            className="home-tree-fade home-tree-fade-delay-3"
          />
        </svg>
      </div>

      {/* Destination buttons */}
      <div className="home-tree-fade home-tree-fade-delay-3 mt-1 grid w-full grid-cols-2 gap-3 sm:mt-2 sm:gap-4">
        <DestinationButton
          href={restaurantPath(locale, leMonde.slug)}
          name={leMonde.name[locale]}
          cuisine={leMonde.cuisine[locale]}
          action={dict.home.enterMenu}
          accent="#7393B3"
          surface="#2c3542"
          lang={locale}
        />
        <DestinationButton
          href={restaurantPath(locale, epic.slug)}
          name={epic.name[locale]}
          cuisine={epic.cuisine[locale]}
          action={dict.home.enterMenu}
          accent="#f3b762"
          surface="#2F361C"
          lang={locale}
        />
      </div>
      </div>
    </section>
  );
}

function DestinationButton({
  href,
  name,
  cuisine,
  action,
  accent,
  surface,
  lang,
}: {
  href: string;
  name: string;
  cuisine: string;
  action: string;
  accent: string;
  surface: string;
  lang: Locale;
}) {
  return (
    <Link
      href={href}
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="group relative flex min-h-[8.5rem] flex-col justify-between overflow-hidden rounded-2xl border px-3.5 py-4 transition-transform duration-300 active:scale-[0.98] sm:min-h-[10rem] sm:px-4 sm:py-5"
      style={{
        borderColor: `${accent}88`,
        backgroundColor: surface,
        boxShadow: `0 0 0 1px ${accent}33, 0 12px 28px rgba(0,0,0,0.35)`,
      }}
    >
      <span
        aria-hidden="true"
        className="absolute -end-6 -top-6 size-20 rounded-full opacity-35 blur-2xl transition-opacity group-hover:opacity-55"
        style={{ backgroundColor: accent }}
      />
      <div className="relative">
        <p
          className="text-[0.625rem] font-medium tracking-[0.16em] uppercase"
          style={{ color: accent }}
        >
          {cuisine}
        </p>
        <p className="mt-2 font-serif text-lg leading-tight text-white sm:text-xl">
          {name}
        </p>
      </div>
      <p
        className="relative mt-4 flex items-center gap-1.5 text-[0.75rem] font-medium sm:text-sm"
        style={{ color: accent }}
      >
        <span>{action}</span>
        <span className="transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5">
          →
        </span>
      </p>
    </Link>
  );
}
