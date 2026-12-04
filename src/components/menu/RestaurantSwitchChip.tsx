import Link from "next/link";
import type { Locale } from "@/content/i18n/config";
import { restaurantPath } from "@/lib/paths";
import { textMeta } from "@/lib/text";

/** Menu wash colors — same surfaces used on each restaurant page. */
const TARGET_SURFACE: Record<string, { bg: string; fg: string; border: string }> = {
  "le-monde": {
    bg: "#2c3542",
    fg: "#ffffff",
    border: "rgba(115, 147, 179, 0.55)",
  },
  "epic-lounge": {
    bg: "#2F361C",
    fg: "#f3b762",
    border: "rgba(243, 183, 98, 0.45)",
  },
};

/**
 * Soft corner chip that jumps to the other restaurant menu,
 * tinted with that restaurant's menu color.
 */
export function RestaurantSwitchChip({
  locale,
  targetSlug,
  targetName,
  label,
}: {
  locale: Locale;
  targetSlug: string;
  targetName: string;
  label: string;
}) {
  const meta = textMeta(targetName);
  const colors = TARGET_SURFACE[targetSlug] ?? {
    bg: "rgba(0,0,0,0.3)",
    fg: "rgba(255,255,255,0.85)",
    border: "rgba(255,255,255,0.15)",
  };

  return (
    <Link
      href={restaurantPath(locale, targetSlug)}
      aria-label={label}
      className="absolute right-3 bottom-8 z-30 inline-flex max-w-[9.5rem] items-center gap-1.5 rounded-full border px-2.5 py-1.5 shadow-sm backdrop-blur-md transition-opacity hover:opacity-90"
      style={{
        backgroundColor: colors.bg,
        color: colors.fg,
        borderColor: colors.border,
      }}
    >
      <svg
        viewBox="0 0 24 24"
        className="size-3.5 shrink-0 opacity-80"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M7 7h10v10" />
        <path d="M7 17 17 7" />
      </svg>
      <span
        lang={meta.lang}
        dir={meta.dir}
        className={
          meta.isArabic
            ? "truncate font-menu-ar text-[0.8rem] leading-none"
            : "truncate font-serif text-[0.85rem] font-semibold leading-none tracking-wide"
        }
      >
        {targetName}
      </span>
    </Link>
  );
}
