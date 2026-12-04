"use client";

import { useState } from "react";
import { Field, FormCard } from "@/components/admin/Field";
import { AdminReorderButtons } from "@/components/admin/AdminReorderButtons";
import {
  deleteItemAction,
  moveItemAction,
  updateItemAction,
} from "@/lib/admin/actions";

export type AdminItemCardItem = {
  id: string;
  name_ar: string;
  name_en: string;
  description_ar: string | null;
  description_en: string | null;
  price: number | null;
  note_ar: string | null;
  note_en: string | null;
};

export function AdminItemCard({
  restaurantSlug,
  categoryId,
  item,
  canMoveUp,
  canMoveDown,
}: {
  restaurantSlug: string;
  categoryId: string;
  item: AdminItemCardItem;
  canMoveUp: boolean;
  canMoveDown: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const priceLabel =
    item.price == null ? "—" : String(item.price);

  return (
    <li className="border-b border-hairline last:border-b-0">
      <div className="flex flex-wrap items-center gap-2 p-3 sm:gap-3 sm:p-4">
        <button
          type="button"
          onClick={() => setExpanded((open) => !open)}
          className="min-w-0 flex-1 text-start"
          aria-expanded={expanded}
        >
          <span className="block truncate font-bold text-foreground">
            {item.name_ar}
          </span>
          <span className="mt-0.5 block text-sm text-muted">
            {item.name_en}
            <span className="mx-2 text-hairline" aria-hidden="true">
              ·
            </span>
            <span dir="ltr" className="font-mono tabular-nums">
              {priceLabel}
            </span>
          </span>
        </button>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <AdminReorderButtons
            action={moveItemAction}
            fields={{
              restaurantSlug,
              categoryId,
              itemId: item.id,
            }}
            canMoveUp={canMoveUp}
            canMoveDown={canMoveDown}
          />
          <button
            type="button"
            onClick={() => setExpanded((open) => !open)}
            className="rounded border border-hairline px-2.5 py-1.5 text-sm hover:border-foreground"
          >
            {expanded ? "إخفاء" : "تعديل"}
          </button>
        </div>
      </div>

      {expanded ? (
        <div className="space-y-3 border-t border-hairline bg-surface/40 px-3 py-4 sm:px-4">
          <FormCard
            title={`تعديل: ${item.name_ar}`}
            action={updateItemAction}
            submitLabel="حفظ التعديلات"
          >
            <input type="hidden" name="restaurantSlug" value={restaurantSlug} />
            <input type="hidden" name="categoryId" value={categoryId} />
            <input type="hidden" name="itemId" value={item.id} />
            <Field
              label="الاسم بالعربية"
              name="name_ar"
              required
              dir="rtl"
              defaultValue={item.name_ar}
            />
            <Field
              label="الاسم بالإنجليزية"
              name="name_en"
              required
              dir="ltr"
              defaultValue={item.name_en}
            />
            <Field
              label="الوصف بالعربية"
              name="description_ar"
              dir="rtl"
              rows={2}
              defaultValue={item.description_ar}
            />
            <Field
              label="الوصف بالإنجليزية"
              name="description_en"
              dir="ltr"
              rows={2}
              defaultValue={item.description_en}
            />
            <Field
              label="السعر (اتركه فارغاً إن لم يتوفر)"
              name="price"
              type="number"
              dir="ltr"
              defaultValue={item.price ?? ""}
            />
            <Field
              label="ملاحظة AR"
              name="note_ar"
              dir="rtl"
              defaultValue={item.note_ar}
            />
            <Field
              label="ملاحظة EN"
              name="note_en"
              dir="ltr"
              defaultValue={item.note_en}
            />
          </FormCard>
          <form action={deleteItemAction}>
            <input type="hidden" name="restaurantSlug" value={restaurantSlug} />
            <input type="hidden" name="categoryId" value={categoryId} />
            <input type="hidden" name="itemId" value={item.id} />
            <button
              type="submit"
              className="text-sm text-muted underline hover:text-foreground"
            >
              حذف هذا الصنف
            </button>
          </form>
        </div>
      ) : null}
    </li>
  );
}
