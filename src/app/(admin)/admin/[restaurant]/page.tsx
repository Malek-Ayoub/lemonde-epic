import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { isRestaurantSlug } from "@/content/restaurants";
import {
  getDbCategories,
  getDbRestaurantBySlug,
} from "@/lib/admin/queries";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminReorderButtons } from "@/components/admin/AdminReorderButtons";
import { Field, FormCard } from "@/components/admin/Field";
import {
  createCategoryAction,
  deleteCategoryAction,
  moveCategoryAction,
  updateCategoryAction,
} from "@/lib/admin/actions";

/** Auth-gated + DB-backed — Instant Shell / Suspense streaming is not appropriate. */
export const instant = false;

export default async function AdminRestaurantPage({
  params,
}: {
  params: Promise<{ restaurant: string }>;
}) {
  await requireAdmin();
  const { restaurant: slug } = await params;
  if (!isRestaurantSlug(slug)) notFound();

  const restaurant = await getDbRestaurantBySlug(slug);
  if (!restaurant) {
    return (
      <AdminShell
        title="المطعم غير موجود في قاعدة البيانات"
        breadcrumbs={[{ href: "/admin", label: "لوحة التحكم" }]}
      >
        <p className="text-sm text-muted">
          شغّل الهجرة SQL ثم{" "}
          <code className="font-mono text-foreground">npm run seed:menu</code>{" "}
          لزرع بيانات المطعمين.
        </p>
      </AdminShell>
    );
  }

  const categories = await getDbCategories(restaurant.id);

  return (
    <AdminShell
      title={restaurant.name_ar}
      breadcrumbs={[
        { href: "/admin", label: "لوحة التحكم" },
        { href: `/admin/${slug}`, label: restaurant.name_ar },
      ]}
    >
      <p className="mb-6 text-sm text-muted">{restaurant.name_en}</p>

      <section className="mb-10">
        <h2 className="mb-4 text-base font-bold">التصنيفات</h2>
        {categories.length === 0 ? (
          <p className="mb-6 text-sm text-muted">لا توجد تصنيفات بعد.</p>
        ) : (
          <ul className="mb-8 divide-y divide-hairline rounded border border-hairline">
            {categories.map((category, index) => (
              <li
                key={category.id}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <Link
                    href={`/admin/${slug}/${category.id}`}
                    className="font-bold text-foreground hover:underline"
                  >
                    {category.name_ar}
                  </Link>
                  <p className="text-sm text-muted">{category.name_en}</p>
                  {category.image ? (
                    <p className="mt-1 truncate font-mono text-xs text-muted" dir="ltr">
                      {category.image}
                    </p>
                  ) : null}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <AdminReorderButtons
                    action={moveCategoryAction}
                    fields={{
                      restaurantSlug: slug,
                      categoryId: category.id,
                    }}
                    canMoveUp={index > 0}
                    canMoveDown={index < categories.length - 1}
                  />
                  <Link
                    href={`/admin/${slug}/${category.id}`}
                    className="rounded border border-hairline px-3 py-1.5 text-sm hover:border-foreground"
                  >
                    الأصناف
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <FormCard
          title="إضافة تصنيف"
          action={createCategoryAction}
          submitLabel="إضافة"
        >
          <input type="hidden" name="restaurantSlug" value={slug} />
          <Field label="الاسم بالعربية" name="name_ar" required dir="rtl" />
          <Field label="الاسم بالإنجليزية" name="name_en" required dir="ltr" />
          <Field
            label="المعرّف (اختياري)"
            name="slug"
            dir="ltr"
            placeholder="cold-starters"
          />
          <Field
            label="صورة التصنيف (مسار أو رابط)"
            name="image"
            dir="ltr"
            placeholder="/images/restaurants/..."
          />
        </FormCard>

        {categories.map((category) => (
          <div key={`edit-${category.id}`} className="space-y-3">
            <FormCard
              title={`تعديل: ${category.name_ar}`}
              action={updateCategoryAction}
              submitLabel="حفظ"
            >
              <input type="hidden" name="restaurantSlug" value={slug} />
              <input type="hidden" name="categoryId" value={category.id} />
              <Field
                label="الاسم بالعربية"
                name="name_ar"
                required
                dir="rtl"
                defaultValue={category.name_ar}
              />
              <Field
                label="الاسم بالإنجليزية"
                name="name_en"
                required
                dir="ltr"
                defaultValue={category.name_en}
              />
              <Field
                label="صورة التصنيف (مسار أو رابط)"
                name="image"
                dir="ltr"
                placeholder="/images/restaurants/..."
                defaultValue={category.image}
              />
            </FormCard>
            <form action={deleteCategoryAction}>
              <input type="hidden" name="restaurantSlug" value={slug} />
              <input type="hidden" name="categoryId" value={category.id} />
              <button
                type="submit"
                className="text-sm text-muted underline hover:text-foreground"
              >
                حذف التصنيف وجميع أصنافه
              </button>
            </form>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
