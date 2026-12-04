import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { isRestaurantSlug } from "@/content/restaurants";
import {
  getDbCategory,
  getDbItems,
  getDbRestaurantBySlug,
} from "@/lib/admin/queries";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminItemCard } from "@/components/admin/AdminItemCard";
import { Field, FormCard } from "@/components/admin/Field";
import { createItemAction } from "@/lib/admin/actions";

/** Auth-gated + DB-backed — Instant Shell / Suspense streaming is not appropriate. */
export const instant = false;

export default async function AdminCategoryPage({
  params,
}: {
  params: Promise<{ restaurant: string; category: string }>;
}) {
  await requireAdmin();
  const { restaurant: slug, category: categoryId } = await params;
  if (!isRestaurantSlug(slug)) notFound();

  const restaurant = await getDbRestaurantBySlug(slug);
  if (!restaurant) notFound();

  const category = await getDbCategory(categoryId);
  if (!category || category.restaurant_id !== restaurant.id) notFound();

  const items = await getDbItems(category.id);

  return (
    <AdminShell
      title={category.name_ar}
      breadcrumbs={[
        { href: "/admin", label: "لوحة التحكم" },
        { href: `/admin/${slug}`, label: restaurant.name_ar },
        { href: `/admin/${slug}/${category.id}`, label: category.name_ar },
      ]}
    >
      <p className="mb-6 text-sm text-muted">{category.name_en}</p>

      <section className="mb-10">
        <h2 className="mb-4 text-base font-bold">
          الأصناف ({items.length})
        </h2>
        {items.length === 0 ? (
          <p className="text-sm text-muted">لا توجد أصناف في هذا التصنيف.</p>
        ) : (
          <ul className="overflow-hidden rounded border border-hairline">
            {items.map((item, index) => (
              <AdminItemCard
                key={item.id}
                restaurantSlug={slug}
                categoryId={category.id}
                item={item}
                canMoveUp={index > 0}
                canMoveDown={index < items.length - 1}
              />
            ))}
          </ul>
        )}
      </section>

      <FormCard
        title="إضافة صنف جديد"
        action={createItemAction}
        submitLabel="إضافة الصنف"
      >
        <input type="hidden" name="restaurantSlug" value={slug} />
        <input type="hidden" name="categoryId" value={category.id} />
        <Field label="الاسم بالعربية" name="name_ar" required dir="rtl" />
        <Field label="الاسم بالإنجليزية" name="name_en" required dir="ltr" />
        <Field label="الوصف بالعربية" name="description_ar" dir="rtl" rows={2} />
        <Field
          label="الوصف بالإنجليزية"
          name="description_en"
          dir="ltr"
          rows={2}
        />
        <Field
          label="السعر (اتركه فارغاً إن لم يتوفر)"
          name="price"
          type="number"
          dir="ltr"
        />
        <Field label="ملاحظة AR" name="note_ar" dir="rtl" />
        <Field label="ملاحظة EN" name="note_en" dir="ltr" />
      </FormCard>
    </AdminShell>
  );
}
