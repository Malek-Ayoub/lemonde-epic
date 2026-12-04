import type { Locale } from "../i18n/config";

/** A value translated into every supported locale. */
export type Localized<T = string> = Record<Locale, T>;

/** Brand design tokens for a restaurant. These values are applied at runtime
 * as CSS custom properties so UI components stay brand-agnostic. */
export interface RestaurantBrand {
  /** Primary accent (headlines, links, key details). */
  accent: string;
  /** Soft tint of the accent for subtle backgrounds. */
  accentSoft: string;
  /** Readable foreground used on top of the accent color. */
  accentContrast: string;
  /** Secondary detail color (used sparingly, for rules and indicators). */
  detail: string;
  /**
   * Typographic voice for headings in Latin script.
   * "serif" = classical editorial display; "sans" = contemporary, tracked caps.
   * (Arabic always uses the Arabic typeface.)
   */
  headingStyle: "serif" | "sans";
}

/** An original logo asset plus how to present it without distortion. */
export interface RestaurantLogo {
  src: string;
  /** Intrinsic pixel size of the source file (keeps the true proportions). */
  width: number;
  height: number;
  /**
   * Optional display ratio (w/h) used to trim empty margins baked into the
   * artwork. The mark itself is never cropped.
   */
  displayAspect?: number;
  /** Use "multiply" for artwork on a white background shown over a tint. */
  blend?: "multiply";
}

export interface MenuItem {
  id: string;
  name: Localized;
  description?: Localized;
  /**
   * Verified numeric price from the source menu.
   * Omit or set `null` when the price is missing or unreadable — never guess.
   */
  price?: number | null;
  /** Optional source note (serving size, modifiers, etc.). */
  note?: Localized;
}

export interface MenuCategory {
  id: string;
  name: Localized;
  /** Optional background photo for the category panel (public URL path). */
  image?: string;
  items: MenuItem[];
}

export interface Restaurant {
  /** URL slug, e.g. "le-monde". Also the route segment. */
  slug: string;
  name: Localized;
  tagline: Localized;
  cuisine: Localized;
  /**
   * ISO 4217 currency when the source prints one.
   * When omitted, prices render as plain numbers (no invented currency).
   */
  currency?: string;
  /** Original logo asset, when one exists. */
  logo?: RestaurantLogo;
  /** Accessible text for the logo (always provide the restaurant name). */
  logoAlt: Localized;
  brand: RestaurantBrand;
  categories: MenuCategory[];
}

/** Helper: keep Arabic as the source name; add English only when present in source. */
export function named(ar: string, en?: string): Localized {
  return { ar, en: en ?? ar };
}
