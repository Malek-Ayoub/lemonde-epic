"use client";

import { usePathname } from "next/navigation";
import { locales } from "@/content/i18n/config";
import { restaurantSlugs } from "@/content/restaurants/slugs";
import type { Dictionary } from "@/content/i18n/types";
import { Container } from "@/components/ui/Container";

/** Minimal credit line only — no wordmark / tagline. */
export function SiteFooter({ dict: _dict }: { dict: Dictionary }) {
  const pathname = usePathname();
  const isHome = locales.some((locale) => pathname === `/${locale}`);
  const onRestaurantMenu = locales.some((locale) =>
    restaurantSlugs.some(
      (slug) =>
        pathname === `/${locale}/${slug}` ||
        pathname.startsWith(`/${locale}/${slug}/`),
    ),
  );

  // Menu pages render their own overlay credit so full-page snap is not pushed down.
  if (onRestaurantMenu) return null;

  return (
    <footer
      className={
        isHome
          ? "mt-0 border-t border-hairline py-2.5 sm:mt-12 sm:py-8"
          : "mt-12 border-t border-hairline py-6 sm:mt-20 sm:py-10"
      }
    >
      <Container>
        <p
          dir="ltr"
          className={`text-center tracking-wide text-muted ${
            isHome ? "text-[0.6875rem]" : "text-xs"
          }`}
        >
          Powered by malek.teaches
        </p>
      </Container>
    </footer>
  );
}
