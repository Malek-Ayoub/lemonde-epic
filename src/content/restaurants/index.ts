import { createClient } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import type { DbCategory, DbItem, DbRestaurant } from "@/lib/supabase/database.types";
import { mapRestaurant } from "./map";
import { leMonde } from "./le-monde";
import { epicLounge } from "./epic-lounge";
import type { Restaurant } from "./types";
import {
  isRestaurantSlug,
  restaurantSlugs,
  type RestaurantSlug,
} from "./slugs";

export { isRestaurantSlug, restaurantSlugs, type RestaurantSlug } from "./slugs";

const staticRestaurants: Record<RestaurantSlug, Restaurant> = {
  "le-monde": leMonde,
  "epic-lounge": epicLounge,
};

async function fetchRestaurantFromSupabase(
  slug: string,
): Promise<Restaurant | undefined> {
  const supabase = await createClient();

  const { data: restaurant, error } = await supabase
    .from("restaurants")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !restaurant) return undefined;

  const row = restaurant as DbRestaurant;

  const { data: categories, error: categoriesError } = await supabase
    .from("categories")
    .select("*")
    .eq("restaurant_id", row.id)
    .order("sort_order", { ascending: true });

  if (categoriesError) return undefined;

  const categoryRows = (categories ?? []) as DbCategory[];
  const categoryIds = categoryRows.map((category) => category.id);

  let itemRows: DbItem[] = [];
  if (categoryIds.length > 0) {
    const { data: items, error: itemsError } = await supabase
      .from("items")
      .select("*")
      .in("category_id", categoryIds)
      .order("sort_order", { ascending: true });

    if (itemsError) return undefined;
    itemRows = (items ?? []) as DbItem[];
  }

  const itemsByCategory = new Map<string, DbItem[]>();
  for (const item of itemRows) {
    const list = itemsByCategory.get(item.category_id) ?? [];
    list.push(item);
    itemsByCategory.set(item.category_id, list);
  }

  return mapRestaurant(row, categoryRows, itemsByCategory);
}

async function fetchAllFromSupabase(): Promise<Restaurant[]> {
  const results: Restaurant[] = [];
  for (const slug of restaurantSlugs) {
    const restaurant = await fetchRestaurantFromSupabase(slug);
    if (restaurant) results.push(restaurant);
  }
  return results;
}

/**
 * Returns a restaurant by slug.
 * Prefers Supabase when configured; falls back to the static TypeScript
 * content so the site still builds and runs without credentials.
 */
export async function getRestaurant(
  slug: string,
): Promise<Restaurant | undefined> {
  if (!isRestaurantSlug(slug)) return undefined;

  if (hasSupabaseEnv()) {
    try {
      const fromDb = await fetchRestaurantFromSupabase(slug);
      if (fromDb) return fromDb;
    } catch {
      // Fall through to static content
    }
  }

  return staticRestaurants[slug];
}

/** All restaurants, in display order. */
export async function getAllRestaurants(): Promise<Restaurant[]> {
  if (hasSupabaseEnv()) {
    try {
      const fromDb = await fetchAllFromSupabase();
      if (fromDb.length > 0) return fromDb;
    } catch {
      // Fall through to static content
    }
  }

  return restaurantSlugs.map((slug) => staticRestaurants[slug]);
}

/** Lightweight list for switchers / admin pickers (always available). */
export async function getRestaurantSummaries(): Promise<
  Pick<Restaurant, "slug" | "name" | "brand">[]
> {
  const all = await getAllRestaurants();
  return all.map((restaurant) => ({
    slug: restaurant.slug,
    name: restaurant.name,
    brand: restaurant.brand,
  }));
}

export type { Restaurant };
