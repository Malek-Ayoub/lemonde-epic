import type { Locale } from "@/content/i18n/config";
import type { Restaurant } from "@/content/restaurants/types";
import { Container } from "@/components/ui/Container";

/**
 * Brand masthead built from the restaurant's promotional photo (the one that
 * already carries the logo artwork), with a soft veil and gold typography.
 */
export function RestaurantIdentity({
  restaurant,
  locale,
}: {
  restaurant: Restaurant;
  locale: Locale;
}) {
  const isArabic = locale === "ar";
  const nameClass = isArabic
    ? "font-arabic text-[1.75rem] font-bold leading-tight text-brand-detail md:text-[2.5rem]"
    : "font-serif text-[2rem] leading-none text-brand-detail md:text-5xl";

  const heroSrc = encodeURI(
    `/images/restaurants/${restaurant.slug}/hero.jpg`,
  );

  return (
    <header className="relative isolate overflow-hidden border-b border-brand-detail/40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url("${heroSrc}")` }}
        />
        {/* Light veil — keeps the baked-in restaurant logo readable */}
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-soft/80 via-brand-soft/45 to-transparent" />
      </div>

      <Container size="wide" className="py-8 md:py-12">
        <div className="max-w-3xl">
          <p className="text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-white/85">
            {restaurant.cuisine[locale]}
          </p>
          <h1 className={`mt-2 ${nameClass}`}>{restaurant.name[locale]}</h1>
          <p className="mt-2 max-w-md text-sm leading-snug text-brand-detail/90 md:text-base">
            {restaurant.tagline[locale]}
          </p>
        </div>
      </Container>
    </header>
  );
}
