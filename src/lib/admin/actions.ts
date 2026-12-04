"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin/auth";
import { isRestaurantSlug } from "@/content/restaurants";

function revalidatePublic() {
  revalidatePath("/", "layout");
  revalidatePath("/en", "layout");
  revalidatePath("/ar", "layout");
}

function emptyToNull(value: FormDataEntryValue | null): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length === 0 ? null : trimmed;
}

function parsePrice(value: FormDataEntryValue | null): number | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : null;
}

function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64) || `cat-${Date.now()}`;
}

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    redirect(`/admin/login?error=${encodeURIComponent(error.message)}`);
  }
  redirect("/admin");
}

export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function createCategoryAction(formData: FormData) {
  await requireAdmin();
  const restaurantSlug = String(formData.get("restaurantSlug") ?? "");
  if (!isRestaurantSlug(restaurantSlug)) {
    throw new Error("Unknown restaurant");
  }

  const nameAr = String(formData.get("name_ar") ?? "").trim();
  const nameEn = String(formData.get("name_en") ?? "").trim();
  if (!nameAr || !nameEn) throw new Error("Category names are required");

  const supabase = await createClient();
  const { data: restaurant } = await supabase
    .from("restaurants")
    .select("id")
    .eq("slug", restaurantSlug)
    .single();
  if (!restaurant) throw new Error("Restaurant not found in database");

  const { data: last } = await supabase
    .from("categories")
    .select("sort_order")
    .eq("restaurant_id", restaurant.id)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const slug =
    emptyToNull(formData.get("slug")) ??
    slugify(nameEn || nameAr);

  const { error } = await supabase.from("categories").insert({
    restaurant_id: restaurant.id,
    slug,
    name_ar: nameAr,
    name_en: nameEn,
    image: emptyToNull(formData.get("image")),
    sort_order: (last?.sort_order ?? -1) + 1,
  });
  if (error) throw new Error(error.message);

  revalidatePublic();
  redirect(`/admin/${restaurantSlug}`);
}

export async function updateCategoryAction(formData: FormData) {
  await requireAdmin();
  const restaurantSlug = String(formData.get("restaurantSlug") ?? "");
  const categoryId = String(formData.get("categoryId") ?? "");
  const nameAr = String(formData.get("name_ar") ?? "").trim();
  const nameEn = String(formData.get("name_en") ?? "").trim();
  if (!categoryId || !nameAr || !nameEn) throw new Error("Invalid category");

  const supabase = await createClient();
  const { error } = await supabase
    .from("categories")
    .update({
      name_ar: nameAr,
      name_en: nameEn,
      image: emptyToNull(formData.get("image")),
    })
    .eq("id", categoryId);
  if (error) throw new Error(error.message);

  revalidatePublic();
  redirect(`/admin/${restaurantSlug}`);
}

async function swapSortOrder(
  table: "categories" | "items",
  idA: string,
  orderA: number,
  idB: string,
  orderB: number,
) {
  const supabase = await createClient();
  const { error: firstError } = await supabase
    .from(table)
    .update({ sort_order: orderB })
    .eq("id", idA);
  if (firstError) throw new Error(firstError.message);

  const { error: secondError } = await supabase
    .from(table)
    .update({ sort_order: orderA })
    .eq("id", idB);
  if (secondError) throw new Error(secondError.message);
}

export async function moveCategoryAction(formData: FormData) {
  await requireAdmin();
  const restaurantSlug = String(formData.get("restaurantSlug") ?? "");
  const categoryId = String(formData.get("categoryId") ?? "");
  const direction = String(formData.get("direction") ?? "");
  if (!categoryId || (direction !== "up" && direction !== "down")) {
    throw new Error("Invalid category move");
  }

  const supabase = await createClient();
  const { data: current } = await supabase
    .from("categories")
    .select("id, restaurant_id, sort_order")
    .eq("id", categoryId)
    .single();
  if (!current) throw new Error("Category not found");

  const { data: neighbor } = await supabase
    .from("categories")
    .select("id, sort_order")
    .eq("restaurant_id", current.restaurant_id)
    .eq(
      "sort_order",
      direction === "up" ? current.sort_order - 1 : current.sort_order + 1,
    )
    .maybeSingle();

  // If sort_order has gaps, find the nearest neighbor by order.
  let target = neighbor;
  if (!target) {
    const query = supabase
      .from("categories")
      .select("id, sort_order")
      .eq("restaurant_id", current.restaurant_id);
    const { data: candidates } =
      direction === "up"
        ? await query
            .lt("sort_order", current.sort_order)
            .order("sort_order", { ascending: false })
            .limit(1)
        : await query
            .gt("sort_order", current.sort_order)
            .order("sort_order", { ascending: true })
            .limit(1);
    target = candidates?.[0] ?? null;
  }

  if (!target) {
    redirect(`/admin/${restaurantSlug}`);
  }

  await swapSortOrder(
    "categories",
    current.id,
    current.sort_order,
    target.id,
    target.sort_order,
  );

  revalidatePublic();
  redirect(`/admin/${restaurantSlug}`);
}

export async function moveItemAction(formData: FormData) {
  await requireAdmin();
  const restaurantSlug = String(formData.get("restaurantSlug") ?? "");
  const categoryId = String(formData.get("categoryId") ?? "");
  const itemId = String(formData.get("itemId") ?? "");
  const direction = String(formData.get("direction") ?? "");
  if (!itemId || !categoryId || (direction !== "up" && direction !== "down")) {
    throw new Error("Invalid item move");
  }

  const supabase = await createClient();
  const { data: current } = await supabase
    .from("items")
    .select("id, category_id, sort_order")
    .eq("id", itemId)
    .single();
  if (!current) throw new Error("Item not found");

  const query = supabase
    .from("items")
    .select("id, sort_order")
    .eq("category_id", current.category_id);
  const { data: candidates } =
    direction === "up"
      ? await query
          .lt("sort_order", current.sort_order)
          .order("sort_order", { ascending: false })
          .limit(1)
      : await query
          .gt("sort_order", current.sort_order)
          .order("sort_order", { ascending: true })
          .limit(1);
  const target = candidates?.[0] ?? null;

  if (!target) {
    redirect(`/admin/${restaurantSlug}/${categoryId}`);
  }

  await swapSortOrder(
    "items",
    current.id,
    current.sort_order,
    target.id,
    target.sort_order,
  );

  revalidatePublic();
  redirect(`/admin/${restaurantSlug}/${categoryId}`);
}

export async function deleteCategoryAction(formData: FormData) {
  await requireAdmin();
  const restaurantSlug = String(formData.get("restaurantSlug") ?? "");
  const categoryId = String(formData.get("categoryId") ?? "");
  if (!categoryId) throw new Error("Missing category");

  const supabase = await createClient();
  const { error } = await supabase.from("categories").delete().eq("id", categoryId);
  if (error) throw new Error(error.message);

  revalidatePublic();
  redirect(`/admin/${restaurantSlug}`);
}

export async function createItemAction(formData: FormData) {
  await requireAdmin();
  const restaurantSlug = String(formData.get("restaurantSlug") ?? "");
  const categoryId = String(formData.get("categoryId") ?? "");
  const nameAr = String(formData.get("name_ar") ?? "").trim();
  const nameEn = String(formData.get("name_en") ?? "").trim();
  if (!categoryId || !nameAr || !nameEn) throw new Error("Invalid item");

  const supabase = await createClient();
  const { data: last } = await supabase
    .from("items")
    .select("sort_order")
    .eq("category_id", categoryId)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error } = await supabase.from("items").insert({
    category_id: categoryId,
    name_ar: nameAr,
    name_en: nameEn,
    description_ar: emptyToNull(formData.get("description_ar")),
    description_en: emptyToNull(formData.get("description_en")),
    price: parsePrice(formData.get("price")),
    note_ar: emptyToNull(formData.get("note_ar")),
    note_en: emptyToNull(formData.get("note_en")),
    sort_order: (last?.sort_order ?? -1) + 1,
  });
  if (error) throw new Error(error.message);

  revalidatePublic();
  redirect(`/admin/${restaurantSlug}/${categoryId}`);
}

export async function updateItemAction(formData: FormData) {
  await requireAdmin();
  const restaurantSlug = String(formData.get("restaurantSlug") ?? "");
  const categoryId = String(formData.get("categoryId") ?? "");
  const itemId = String(formData.get("itemId") ?? "");
  const nameAr = String(formData.get("name_ar") ?? "").trim();
  const nameEn = String(formData.get("name_en") ?? "").trim();
  if (!itemId || !nameAr || !nameEn) throw new Error("Invalid item");

  const supabase = await createClient();
  const { error } = await supabase
    .from("items")
    .update({
      name_ar: nameAr,
      name_en: nameEn,
      description_ar: emptyToNull(formData.get("description_ar")),
      description_en: emptyToNull(formData.get("description_en")),
      price: parsePrice(formData.get("price")),
      note_ar: emptyToNull(formData.get("note_ar")),
      note_en: emptyToNull(formData.get("note_en")),
    })
    .eq("id", itemId);
  if (error) throw new Error(error.message);

  revalidatePublic();
  redirect(`/admin/${restaurantSlug}/${categoryId}`);
}

export async function deleteItemAction(formData: FormData) {
  await requireAdmin();
  const restaurantSlug = String(formData.get("restaurantSlug") ?? "");
  const categoryId = String(formData.get("categoryId") ?? "");
  const itemId = String(formData.get("itemId") ?? "");
  if (!itemId) throw new Error("Missing item");

  const supabase = await createClient();
  const { error } = await supabase.from("items").delete().eq("id", itemId);
  if (error) throw new Error(error.message);

  revalidatePublic();
  redirect(`/admin/${restaurantSlug}/${categoryId}`);
}
