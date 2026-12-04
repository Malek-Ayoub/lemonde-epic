/** Ordered list of restaurant slugs — safe for client + server imports. */
export const restaurantSlugs = ["le-monde", "epic-lounge"] as const;

export type RestaurantSlug = (typeof restaurantSlugs)[number];

export function isRestaurantSlug(value: string): value is RestaurantSlug {
  return (restaurantSlugs as readonly string[]).includes(value);
}
