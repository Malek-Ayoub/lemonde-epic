import Link from "next/link";
import type { CSSProperties } from "react";
import type { Locale } from "@/content/i18n/config";
import type { Restaurant } from "@/content/restaurants/types";
import { restaurantPath } from "@/lib/paths";

/** An editorial "destination" panel for a single restaurant.
 *
 * On mobile the two panels sit side-by-side in a compact first-screen grid;
 * from sm up they regain editorial breathing room. Brand colors are injected
 * as scoped CSS variables. */
export function RestaurantEntry({
  restaurant,
  locale,
  actionLabel,
  className = "",
}: {
  restaurant: Restaurant;
  locale: Locale;
  actionLabel: string;
  className?: string;
}) {
  const brandStyle = {
    "--brand-accent": restaurant.brand.accent,
    "--brand-accent-soft": restaurant.brand.accentSoft,
    "--brand-accent-contrast": restaurant.brand.accentContrast,
    "--brand-detail": restaurant.brand.detail,
  } as CSSProperties;

  const backdrop = `/images/restaurants/${restaurant.slug}/hero.jpg`;

  return (
    <article
      data-brand={restaurant.slug}
      style={brandStyle}
      className={`group relative isolate flex h-full min-h-0 flex-col justify-between gap-4 overflow-hidden border-t-2 border-brand px-3 py-4 sm:min-h-[26rem] sm:gap-12 sm:px-10 sm:py-16 lg:px-16 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-brand has-[a:focus-visible]:ring-inset ${className}`}
    >
      {/* Brand atmosphere: imagery dissolved into a deep brand wash. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-brand-soft" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.35] transition-opacity duration-500 group-hover:opacity-[0.45]"
          style={{ backgroundImage: `url('${backdrop}')` }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--brand-accent-soft)_0%,transparent_45%,var(--brand-accent-soft)_100%)] opacity-90" />
        <div className="absolute -bottom-20 start-1/4 size-72 rounded-full bg-brand/25 blur-3xl transition-opacity duration-500 group-hover:opacity-80" />
      </div>

      <div className="min-w-0">
        <p className="text-[0.625rem] font-medium tracking-[0.14em] text-brand uppercase sm:text-xs sm:tracking-[0.18em]">
          {restaurant.cuisine[locale]}
        </p>
        <h3 className="mt-2 font-serif text-[1.35rem] leading-[1.08] text-foreground sm:mt-5 sm:text-5xl sm:leading-[1.04] lg:text-6xl">
          <Link
            href={restaurantPath(locale, restaurant.slug)}
            className="outline-none after:absolute after:inset-0"
          >
            {restaurant.name[locale]}
            <span className="sr-only"> — {actionLabel}</span>
          </Link>
        </h3>
        <p className="mt-2 hidden max-w-xs text-muted sm:mt-5 sm:block">
          {restaurant.tagline[locale]}
        </p>
      </div>

      <p
        aria-hidden="true"
        className="flex items-center gap-1.5 text-[0.75rem] font-medium text-foreground sm:gap-2 sm:text-sm"
      >
        <span className="underline decoration-brand decoration-1 underline-offset-[5px] group-hover:decoration-2 sm:underline-offset-[6px]">
          {actionLabel}
        </span>
        <span className="text-brand-detail rtl:-scale-x-100">&rarr;</span>
      </p>
    </article>
  );
}
