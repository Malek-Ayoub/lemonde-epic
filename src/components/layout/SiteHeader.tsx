"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/content/i18n/config";
import type { Dictionary } from "@/content/i18n/types";
import { restaurantSlugs } from "@/content/restaurants/slugs";
import { homePath } from "@/lib/paths";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "./LanguageSwitcher";

/** Shared top bar for non-menu pages. Hidden on restaurant menus so slides sit flush to the top. */
export function SiteHeader({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const pathname = usePathname();
  const onRestaurantMenu = restaurantSlugs.some((slug) =>
    pathname === `/${locale}/${slug}` || pathname.startsWith(`/${locale}/${slug}/`),
  );
  if (onRestaurantMenu) return null;

  return (
    <header className="border-b border-[#4a4a4a] bg-[#2f2f2f]">
      <Container className="flex items-center justify-between gap-3 py-2.5 sm:gap-4 sm:py-5">
        <Link
          href={homePath(locale)}
          className="font-serif text-[0.8125rem] tracking-[0.18em] text-brand-detail uppercase sm:text-base sm:tracking-[0.22em]"
        >
          {dict.metadata.wordmark}
        </Link>
        <LanguageSwitcher
          locale={locale}
          label={dict.common.languageSwitcherLabel}
        />
      </Container>
    </header>
  );
}
