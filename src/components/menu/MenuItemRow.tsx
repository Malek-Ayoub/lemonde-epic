import type { Locale } from "@/content/i18n/config";
import type { MenuItem } from "@/content/restaurants/types";
import { formatPrice } from "@/lib/format";
import { textMeta } from "@/lib/text";

/**
 * Compact name / price cell for the swipe menu slides.
 * EN + AR share the same gold / cream colors and type scale;
 * only the typeface changes for Arabic script.
 */
export function MenuItemRow({
  item,
  locale,
  currency,
  priceUnavailableLabel,
}: {
  item: MenuItem;
  locale: Locale;
  currency?: string;
  priceUnavailableLabel: string;
}) {
  const hasPrice = typeof item.price === "number";
  const nameText = item.name[locale];
  const name = textMeta(nameText);
  const descriptionText = item.description?.[locale]?.trim();
  const description = descriptionText ? textMeta(descriptionText) : null;
  const priceLabelMeta = textMeta(priceUnavailableLabel);
  const priceText = hasPrice
    ? formatPrice(item.price as number, currency, locale)
    : priceUnavailableLabel;
  const priceDir = hasPrice ? "ltr" : priceLabelMeta.dir;
  const face = name.isArabic ? "font-menu-ar" : "font-serif";
  const descFace = description?.isArabic ? "font-menu-ar" : "font-serif";
  const nameSize = name.isArabic
    ? "text-[0.92rem] sm:text-[1.02rem]"
    : "text-[0.78rem] sm:text-[0.88rem]";
  const priceSize = name.isArabic
    ? "text-[0.95rem] sm:text-[1.05rem]"
    : "text-[0.85rem] sm:text-[0.95rem]";
  const descSize = description?.isArabic
    ? "text-[0.68rem] sm:text-[0.75rem]"
    : "text-[0.58rem] sm:text-[0.65rem]";

  return (
    <li dir={name.dir} className="min-w-0">
      <div className="flex items-baseline gap-2">
        <span
          lang={name.lang}
          dir={name.dir}
          className={`min-w-0 flex-1 ${face} ${nameSize} font-medium leading-[1.2] text-[var(--menu-ink,#e0c56e)] [overflow-wrap:anywhere]`}
        >
          {nameText}
        </span>
        <span
          lang={hasPrice ? undefined : priceLabelMeta.lang}
          dir={priceDir}
          className={
            hasPrice
              ? `shrink-0 ${face} ${priceSize} font-semibold leading-none tabular-nums text-[var(--menu-price,#f3eee3)] [unicode-bidi:isolate]`
              : "shrink-0 text-[0.65rem] text-[var(--menu-ink,#e0c56e)]/70"
          }
        >
          {priceText}
        </span>
      </div>
      {description && descriptionText ? (
        <p
          lang={description.lang}
          dir={description.dir}
          className={`mt-1 max-w-[92%] ${descFace} ${descSize} font-normal leading-[1.25] text-[#e6d5b8]`}
        >
          {descriptionText}
        </p>
      ) : null}
    </li>
  );
}
