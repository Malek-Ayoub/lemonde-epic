import { createClient } from "@/lib/supabase/server";
import type { DbCategory, DbItem, DbRestaurant } from "@/lib/supabase/database.types";
import { hasSupabaseEnv } from "@/lib/supabase/env";

export async function getDbRestaurantBySlug(slug: string) {
  if (!hasSupabaseEnv()) return null;
  const supabase = await createClient();
  const { data } = await supabase
    .from("restaurants")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  return (data as DbRestaurant | null) ?? null;
}

export async function getDbCategories(restaurantId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("*")
    .eq("restaurant_id", restaurantId)
    .order("sort_order", { ascending: true });
  return (data as DbCategory[] | null) ?? [];
}

export async function getDbCategory(categoryId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("*")
    .eq("id", categoryId)
    .maybeSingle();
  return (data as DbCategory | null) ?? null;
}

export async function getDbItems(categoryId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("items")
    .select("*")
    .eq("category_id", categoryId)
    .order("sort_order", { ascending: true });
  return (data as DbItem[] | null) ?? [];
}
