import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { getAllRestaurants } from "@/content/restaurants";
import { AdminShell } from "@/components/admin/AdminShell";
import { hasSupabaseEnv } from "@/lib/supabase/env";

/** Auth-gated + DB-backed — Instant Shell / Suspense streaming is not appropriate. */
export const instant = false;

export default async function AdminHomePage() {
  await requireAdmin();
  const restaurants = await getAllRestaurants();

  return (
    <AdminShell title="لوحة التحكم">
      {!hasSupabaseEnv() ? (
        <p className="rounded border border-hairline bg-surface p-4 text-sm text-muted">
          Supabase غير مُعدّ. التعديلات لن تُحفظ حتى تضبط البيئة وتشغّل الهجرة
          والـ seed.
        </p>
      ) : null}

      <p className="mb-6 text-sm text-muted">
        اختر مطعماً لإدارة التصنيفات والأصناف والأسعار.
      </p>

      <ul className="grid gap-4 sm:grid-cols-2">
        {restaurants.map((restaurant) => (
          <li key={restaurant.slug}>
            <Link
              href={`/admin/${restaurant.slug}`}
              className="block rounded border border-hairline p-5 transition-colors hover:border-foreground"
              style={{
                borderTopWidth: 3,
                borderTopColor: restaurant.brand.accent,
              }}
            >
              <p className="text-xs tracking-[0.16em] text-muted uppercase">
                {restaurant.cuisine.ar}
              </p>
              <h2 className="mt-2 text-xl font-bold" style={{ color: restaurant.brand.accent }}>
                {restaurant.name.ar}
              </h2>
              <p className="mt-1 text-sm text-muted">{restaurant.name.en}</p>
              <p className="mt-4 text-sm text-foreground">
                {restaurant.categories.length} تصنيفات
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </AdminShell>
  );
}
