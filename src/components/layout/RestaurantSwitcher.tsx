import Link from "next/link";
import type { Locale } from "@/content/i18n/config";
import type { Restaurant } from "@/content/restaurants/types";
import { restaurantPath } from "@/lib/paths";

export type RestaurantSwitcherItem = Pick<Restaurant, "slug" | "name" | "brand">;

/**
 * Compact segmented control for moving between restaurant menus without going
 * back to the homepage. Both names are always visible; the active segment is
 * filled with the current brand color.
 */
export function RestaurantSwitcher({
  locale,
  currentSlug,
  label,
  restaurants,
}: {
  locale: Locale;
  currentSlug: string;
  label: string;
  restaurants: RestaurantSwitcherItem[];
}) {
  return (
    <nav aria-label={label} className="shrink-0">
      <ul className="flex rounded-[3px] border border-hairline bg-background p-0.5">
        {restaurants.map((restaurant) => {
          const isActive = restaurant.slug === currentSlug;
          return (
            <li key={restaurant.slug}>
              <Link
                href={restaurantPath(locale, restaurant.slug)}
                aria-current={isActive ? "page" : undefined}
                className={`flex h-10 items-center gap-1.5 rounded-[2px] px-2 text-[0.8125rem] font-medium whitespace-nowrap transition-colors focus-visible:outline-offset-1 sm:px-2.5 rtl:text-[0.875rem] ${
                  isActive
                    ? "bg-brand text-brand-contrast"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="hidden size-1.5 shrink-0 rounded-full sm:block"
                  style={{
                    backgroundColor: isActive
                      ? "var(--brand-accent-contrast)"
                      : restaurant.brand.accent,
                  }}
                />
                {restaurant.name[locale]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
