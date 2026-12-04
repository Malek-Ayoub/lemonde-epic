import type { Locale } from "@/content/i18n/config";
import type { Dictionary } from "@/content/i18n/types";
import type { Restaurant } from "@/content/restaurants/types";
import {
  RestaurantSwitcher,
  type RestaurantSwitcherItem,
} from "@/components/layout/RestaurantSwitcher";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { categoryAnchor } from "@/lib/paths";
import { textMeta } from "@/lib/text";
import { CategoryNav, type CategoryNavItem } from "./CategoryNav";

/**
 * Floating bottom chrome: categories, restaurant switch, language.
 * Kept off the top so category photos can sit flush with the viewport edge.
 */
export function MenuBar({
  restaurant,
  restaurants,
  locale,
  dict,
}: {
  restaurant: Restaurant;
  restaurants: RestaurantSwitcherItem[];
  locale: Locale;
  dict: Dictionary;
}) {
  const items: CategoryNavItem[] = restaurant.categories.map((category) => {
    const label = category.name[locale];
    const meta = textMeta(label);
    return {
      anchor: categoryAnchor(category.id),
      label,
      lang: meta.lang,
      isArabic: meta.isArabic,
    };
  });

  return (
    <div
      data-menu-bar
      className="pointer-events-none absolute inset-x-0 bottom-0 z-30 px-3 pb-2 sm:px-5 sm:pb-3"
    >
      <div className="pointer-events-auto mx-auto flex max-w-6xl flex-col gap-2 rounded-md border border-white/12 bg-black/45 px-2 py-2 shadow-[0_8px_28px_rgba(0,0,0,0.35)] backdrop-blur-md sm:flex-row sm:items-center sm:gap-3 sm:px-3">
        <div className="flex items-center justify-between gap-2 sm:contents">
          <RestaurantSwitcher
            locale={locale}
            currentSlug={restaurant.slug}
            label={dict.menu.switchRestaurantLabel}
            restaurants={restaurants}
          />
          <div className="sm:ms-auto">
            <LanguageSwitcher
              locale={locale}
              label={dict.common.languageSwitcherLabel}
            />
          </div>
        </div>
        <CategoryNav items={items} label={dict.menu.categoriesNavLabel} />
      </div>
    </div>
  );
}
