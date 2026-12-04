/**
 * Seeds Supabase with the two restaurants and their menus from the local
 * TypeScript content files. Safe to re-run: upserts restaurants by slug and
 * replaces categories/items for those restaurants.
 *
 * Usage:
 *   1. Copy .env.example → .env.local and fill in the three Supabase keys
 *   2. Run supabase/migrations/001_menu.sql (and 002_category_image.sql if needed)
 *      in the Supabase SQL editor
 *   3. npm run seed:menu
 *
 * Seeds category images from the content files along with names, prices, and order.
 */
import { config } from "dotenv";
import { resolve } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { leMonde } from "../src/content/restaurants/le-monde";
import { epicLounge } from "../src/content/restaurants/epic-lounge";
import type { Restaurant } from "../src/content/restaurants/types";

config({ path: resolve(process.cwd(), ".env.local") });
config({ path: resolve(process.cwd(), ".env") });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local",
  );
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

async function seedRestaurant(restaurant: Restaurant) {
  console.log(`Seeding ${restaurant.slug}…`);

  const { data: row, error: restaurantError } = await supabase
    .from("restaurants")
    .upsert(
      {
        slug: restaurant.slug,
        name_ar: restaurant.name.ar,
        name_en: restaurant.name.en,
        tagline_ar: restaurant.tagline.ar,
        tagline_en: restaurant.tagline.en,
        cuisine_ar: restaurant.cuisine.ar,
        cuisine_en: restaurant.cuisine.en,
        logo: restaurant.logo ?? null,
        logo_alt_ar: restaurant.logoAlt.ar,
        logo_alt_en: restaurant.logoAlt.en,
        brand: restaurant.brand,
      },
      { onConflict: "slug" },
    )
    .select("id")
    .single();

  if (restaurantError || !row) {
    throw new Error(
      `Restaurant upsert failed (${restaurant.slug}): ${restaurantError?.message}`,
    );
  }

  const restaurantId = row.id as string;

  // Replace categories (cascade deletes items)
  const { error: deleteError } = await supabase
    .from("categories")
    .delete()
    .eq("restaurant_id", restaurantId);
  if (deleteError) {
    throw new Error(`Category delete failed: ${deleteError.message}`);
  }

  for (const [catIndex, category] of restaurant.categories.entries()) {
    const { data: catRow, error: catError } = await supabase
      .from("categories")
      .insert({
        restaurant_id: restaurantId,
        slug: category.id,
        name_ar: category.name.ar,
        name_en: category.name.en,
        image: category.image ?? null,
        sort_order: catIndex,
      })
      .select("id")
      .single();

    if (catError || !catRow) {
      throw new Error(
        `Category insert failed (${category.id}): ${catError?.message}`,
      );
    }

    const items = category.items.map((item, itemIndex) => ({
      category_id: catRow.id as string,
      name_ar: item.name.ar,
      name_en: item.name.en,
      description_ar: item.description?.ar ?? null,
      description_en: item.description?.en ?? null,
      price: typeof item.price === "number" ? item.price : null,
      note_ar: item.note?.ar ?? null,
      note_en: item.note?.en ?? null,
      sort_order: itemIndex,
    }));

    if (items.length === 0) continue;

    const { error: itemsError } = await supabase.from("items").insert(items);
    if (itemsError) {
      throw new Error(
        `Items insert failed (${category.id}): ${itemsError.message}`,
      );
    }

    console.log(
      `  · ${category.id}: ${items.length} item${items.length === 1 ? "" : "s"}`,
    );
  }
}

async function main() {
  await seedRestaurant(leMonde);
  await seedRestaurant(epicLounge);
  console.log("Done.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
