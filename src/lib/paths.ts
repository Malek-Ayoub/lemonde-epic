import type { Locale } from "@/content/i18n/config";

/** Localized path to the shared homepage. */
export function homePath(locale: Locale): string {
  return `/${locale}`;
}

/** Localized path to a restaurant menu. */
export function restaurantPath(locale: Locale, slug: string): string {
  return `/${locale}/${slug}`;
}

/** DOM id / anchor fragment for a menu category section. */
export function categoryAnchor(categoryId: string): string {
  return `category-${categoryId}`;
}
