import type { RestaurantBrand, RestaurantLogo } from "@/content/restaurants/types";

export type DbRestaurant = {
  id: string;
  slug: string;
  name_ar: string;
  name_en: string;
  tagline_ar: string;
  tagline_en: string;
  cuisine_ar: string;
  cuisine_en: string;
  logo: RestaurantLogo | null;
  logo_alt_ar: string;
  logo_alt_en: string;
  brand: RestaurantBrand;
  created_at: string;
};

export type DbCategory = {
  id: string;
  restaurant_id: string;
  slug: string;
  name_ar: string;
  name_en: string;
  image: string | null;
  sort_order: number;
  created_at: string;
};

export type DbItem = {
  id: string;
  category_id: string;
  name_ar: string;
  name_en: string;
  description_ar: string | null;
  description_en: string | null;
  price: number | null;
  note_ar: string | null;
  note_en: string | null;
  sort_order: number;
  created_at: string;
};
