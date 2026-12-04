import type { Metadata } from "next";
import { Suspense, type CSSProperties } from "react";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/content/i18n/config";
import { getDictionary } from "@/content/i18n";
import { getRestaurant, restaurantSlugs } from "@/content/restaurants";
import { MenuPageFallback } from "@/components/menu/MenuPageFallback";
import { RestaurantMenu } from "@/components/menu/RestaurantMenu";
import { RestaurantSwitchChip } from "@/components/menu/RestaurantSwitchChip";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    restaurantSlugs.map((restaurant) => ({ locale, restaurant })),
  );
}

type RestaurantParams = Promise<{ locale: string; restaurant: string }>;

export default function RestaurantPage({ params }: { params: RestaurantParams }) {
  return (
    <Suspense fallback={<MenuPageFallback />}>
      <RestaurantPageContent params={params} />
    </Suspense>
  );
}

async function RestaurantPageContent({ params }: { params: RestaurantParams }) {
  const { locale, restaurant: slug } = await params;
  if (!isLocale(locale)) notFound();

  const restaurant = await getRestaurant(slug);
  if (!restaurant) notFound();

  const otherSlug = restaurant.slug === "le-monde" ? "epic-lounge" : "le-monde";
  const otherRestaurant = await getRestaurant(otherSlug);
  if (!otherRestaurant) notFound();

  const activeLocale: Locale = locale;
  const dict = getDictionary(activeLocale);

  // Le Monde: original slate-blue surface. Both menus use gold + cream ink.
  const menuSurface =
    restaurant.slug === "epic-lounge"
      ? restaurant.brand.accentSoft
      : "#2c3542";
  const menuInk = "#e0c56e";
  const menuPrice = "#f3eee3";

  const brandStyle = {
    "--brand-accent": restaurant.brand.accent,
    "--brand-accent-soft": restaurant.brand.accentSoft,
    "--brand-accent-contrast": restaurant.brand.accentContrast,
    "--brand-detail": restaurant.brand.detail,
    "--menu-surface": menuSurface,
    "--menu-ink": menuInk,
    "--menu-price": menuPrice,
  } as CSSProperties;

  return (
    <div
      data-brand={restaurant.slug}
      style={brandStyle}
      className="relative isolate h-[100dvh] overflow-hidden bg-[var(--menu-surface)]"
    >
      <RestaurantSwitchChip
        locale={activeLocale}
        targetSlug={otherRestaurant.slug}
        targetName={otherRestaurant.name[activeLocale]}
        label={dict.menu.switchRestaurantLabel}
      />
      <RestaurantMenu
        restaurant={restaurant}
        locale={activeLocale}
        dict={dict}
      />
      <p
        dir="ltr"
        className="pointer-events-none absolute inset-x-0 bottom-1 z-20 text-center text-[0.65rem] tracking-wide text-white/45"
      >
        Powered by malek.teaches
      </p>
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; restaurant: string }>;
}): Promise<Metadata> {
  const { locale, restaurant: slug } = await params;
  const restaurant = await getRestaurant(slug);
  const activeLocale: Locale = isLocale(locale) ? locale : "en";
  if (!restaurant) return {};
  return {
    title: restaurant.name[activeLocale],
    description: restaurant.tagline[activeLocale],
  };
}
