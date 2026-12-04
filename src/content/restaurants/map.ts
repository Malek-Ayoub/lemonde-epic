import type {
  DbCategory,
  DbItem,
  DbRestaurant,
} from "@/lib/supabase/database.types";
import type { MenuCategory, MenuItem, Restaurant } from "./types";

function localized(
  ar: string | null | undefined,
  en: string | null | undefined,
): { ar: string; en: string } | undefined {
  if (!ar && !en) return undefined;
  const a = ar ?? en ?? "";
  const e = en ?? ar ?? "";
  return { ar: a, en: e };
}

export function mapItem(row: DbItem): MenuItem {
  return {
    id: row.id,
    name: { ar: row.name_ar, en: row.name_en },
    description: localized(row.description_ar, row.description_en),
    price: row.price === null ? null : Number(row.price),
    note: localized(row.note_ar, row.note_en),
  };
}

export function mapCategory(
  row: DbCategory,
  items: DbItem[],
): MenuCategory {
  return {
    id: row.slug,
    name: { ar: row.name_ar, en: row.name_en },
    image: row.image ?? undefined,
    items: items
      .slice()
      .sort((a, b) => a.sort_order - b.sort_order)
      .map(mapItem),
  };
}

export function mapRestaurant(
  row: DbRestaurant,
  categories: DbCategory[],
  itemsByCategory: Map<string, DbItem[]>,
): Restaurant {
  const sorted = categories
    .slice()
    .sort((a, b) => a.sort_order - b.sort_order);

  return {
    slug: row.slug,
    name: { ar: row.name_ar, en: row.name_en },
    tagline: { ar: row.tagline_ar, en: row.tagline_en },
    cuisine: { ar: row.cuisine_ar, en: row.cuisine_en },
    logo: row.logo ?? undefined,
    logoAlt: { ar: row.logo_alt_ar, en: row.logo_alt_en },
    brand: row.brand,
    categories: sorted.map((category) =>
      mapCategory(category, itemsByCategory.get(category.id) ?? []),
    ),
  };
}
