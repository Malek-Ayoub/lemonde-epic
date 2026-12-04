import type { Locale } from "@/content/i18n/config";
import type { MenuCategory } from "@/content/restaurants/types";
import { categoryAnchor } from "@/lib/paths";
import { textMeta } from "@/lib/text";
import { MenuItemList } from "./MenuItemList";
import { MenuItemRow } from "./MenuItemRow";

export type ImagePlacement = "top" | "right" | "left";

const PLACEMENTS: ImagePlacement[] = ["top", "right", "left"];

export function imagePlacementForIndex(index: number): ImagePlacement {
  return PLACEMENTS[index % PLACEMENTS.length];
}

/**
 * One full-viewport category slide.
 * Image docks top → right → left; category title sits on the photo
 * (horizontal on top images, vertical on tall side images).
 */
export function MenuSection({
  category,
  index,
  locale,
  currency,
  priceUnavailableLabel,
}: {
  category: MenuCategory;
  index: number;
  locale: Locale;
  currency?: string;
  priceUnavailableLabel: string;
}) {
  const anchor = categoryAnchor(category.id);
  const headingId = `${anchor}-heading`;
  const title = category.name[locale];
  const titleMeta = textMeta(title);
  const placement = imagePlacementForIndex(index);
  const imageSrc = category.image ? encodeURI(category.image) : undefined;
  const isSide = placement === "left" || placement === "right";
  const titleOnPhoto = Boolean(imageSrc);

  const titleOnPhotoClass = titleMeta.isArabic
    ? isSide
      ? "font-menu-ar text-[clamp(2.4rem,12vh,4.5rem)] leading-none text-white"
      : "font-menu-ar text-[clamp(2.6rem,11vw,5rem)] leading-none text-white"
    : isSide
      ? "font-serif text-[clamp(2.6rem,13vh,5rem)] font-semibold leading-none text-white"
      : "font-serif text-[clamp(2.8rem,12vw,5.5rem)] font-semibold leading-none text-white";

  const titleFallbackClass = titleMeta.isArabic
    ? "font-menu-ar text-[1.45rem] leading-none text-white sm:text-[1.85rem]"
    : "font-serif text-[1.75rem] font-semibold leading-none text-white sm:text-[2.15rem]";

  const titleHeading = (
    <h2
      id={headingId}
      lang={titleMeta.lang}
      dir={titleMeta.dir}
      className={
        titleOnPhoto
          ? isSide
            ? `${titleOnPhotoClass} max-h-[92%] max-w-full [writing-mode:vertical-rl] [text-orientation:mixed] tracking-[0.08em] ${
                placement === "left" ? "rotate-180" : ""
              }`
            : `${titleOnPhotoClass} max-w-[94%] px-2 text-balance`
          : titleFallbackClass
      }
    >
      {title}
    </h2>
  );

  const panel = (
    <div
      className={`flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden ${
        isSide ? "px-4 py-5 sm:px-6 sm:py-7" : "px-5 py-5 sm:px-8 sm:py-7"
      }`}
    >
      {!titleOnPhoto ? (
        <header className="shrink-0 text-center">
          {titleHeading}
          <span
            aria-hidden="true"
            className="mx-auto mt-3 block h-px w-[min(100%,18rem)] border-t border-dashed border-white/85"
          />
        </header>
      ) : null}

      <MenuItemList
        className={`grid flex-1 content-start gap-x-5 gap-y-5 pe-1 sm:gap-x-8 sm:gap-y-6 ${
          titleOnPhoto ? "mt-1" : "mt-4 sm:mt-5"
        } ${isSide ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-2"}`}
      >
        {category.items.map((item) => (
          <MenuItemRow
            key={item.id}
            item={item}
            locale={locale}
            currency={currency}
            priceUnavailableLabel={priceUnavailableLabel}
          />
        ))}
      </MenuItemList>
    </div>
  );

  const photo = imageSrc ? (
    <div
      className={
        placement === "top"
          ? "relative h-[30%] min-h-[8rem] w-full shrink-0 overflow-hidden sm:h-[32%]"
          : "relative h-full w-[34%] min-w-[7.5rem] shrink-0 overflow-hidden sm:w-[36%]"
      }
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url("${imageSrc}")` }}
      />
      {/* Tint with page surface so the photo sits in the menu color. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[var(--menu-surface)]/55"
      />
      <div
        className={
          isSide
            ? "absolute inset-0 flex items-center justify-center px-1 py-4"
            : "absolute inset-0 flex items-center justify-center px-4 text-center"
        }
      >
        {titleHeading}
      </div>
    </div>
  ) : null;

  return (
    <section
      id={anchor}
      aria-labelledby={headingId}
      data-menu-slide
      data-placement={placement}
      className="box-border flex h-full min-h-full w-full shrink-0 snap-start snap-always flex-col overflow-hidden bg-[var(--menu-surface)]"
    >
      {placement === "top" ? photo : null}
      {isSide ? (
        <div className="flex min-h-0 min-w-0 flex-1 flex-row overflow-hidden">
          {placement === "left" ? photo : null}
          {panel}
          {placement === "right" ? photo : null}
        </div>
      ) : (
        panel
      )}
    </section>
  );
}
