"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/content/i18n/config";
import type { Dictionary } from "@/content/i18n/types";
import type { Restaurant } from "@/content/restaurants/types";
import { MenuSection } from "./MenuSection";
import { ScrollDownHint } from "./ScrollDownHint";

function activeIndexFromScroller(scroller: HTMLElement): number {
  const slides = scroller.querySelectorAll<HTMLElement>("[data-menu-slide]");
  if (slides.length === 0) return 0;

  const mid = scroller.getBoundingClientRect().top + scroller.clientHeight / 2;
  let best = 0;
  let bestDist = Number.POSITIVE_INFINITY;

  slides.forEach((slide, index) => {
    const box = slide.getBoundingClientRect();
    const dist = Math.abs(box.top + box.height / 2 - mid);
    if (dist < bestDist) {
      bestDist = dist;
      best = index;
    }
  });

  return best;
}

/**
 * Full-viewport vertical category carousel.
 * Each swipe / wheel step snaps one full page.
 */
export function RestaurantMenu({
  restaurant,
  locale,
  dict,
}: {
  restaurant: Restaurant;
  locale: Locale;
  dict: Dictionary;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const snapRestoreTimer = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const count = restaurant.categories.length;

  const syncActive = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const next = activeIndexFromScroller(scroller);
    setActive((previous) => (previous === next ? previous : next));
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const scroller = scrollerRef.current;
      if (!scroller) return;
      const slides = scroller.querySelectorAll<HTMLElement>("[data-menu-slide]");
      const slide = slides[index];
      if (!slide) return;

      if (snapRestoreTimer.current !== null) {
        window.clearTimeout(snapRestoreTimer.current);
        snapRestoreTimer.current = null;
      }

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setActive(index);

      scroller.style.setProperty("scroll-snap-type", "none");

      const delta =
        slide.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
      scroller.scrollBy({
        top: delta,
        behavior: reduced ? "auto" : "smooth",
      });

      snapRestoreTimer.current = window.setTimeout(
        () => {
          scroller.style.removeProperty("scroll-snap-type");
          snapRestoreTimer.current = null;
          syncActive();
        },
        reduced ? 0 : 500,
      );
    },
    [syncActive],
  );

  useEffect(() => {
    syncActive();
    window.addEventListener("resize", syncActive);
    return () => {
      window.removeEventListener("resize", syncActive);
      if (snapRestoreTimer.current !== null) {
        window.clearTimeout(snapRestoreTimer.current);
      }
    };
  }, [count, syncActive]);

  return (
    <div className="relative h-[100dvh] max-h-[100dvh]">
      <div
        ref={scrollerRef}
        role="region"
        aria-label={dict.menu.menuLabel}
        data-menu-scroller
        onScroll={syncActive}
        className="menu-scroller no-scrollbar h-full w-full snap-y snap-mandatory overflow-y-auto overscroll-y-contain"
      >
        {restaurant.categories.map((category, index) => (
          <MenuSection
            key={category.id}
            category={category}
            index={index}
            locale={locale}
            currency={restaurant.currency}
            priceUnavailableLabel={dict.menu.priceUnavailable}
          />
        ))}
      </div>
      <ScrollDownHint
        visible={active === 0 && count > 1}
        label={dict.menu.scrollDownHint}
        onClick={() => goTo(1)}
      />
    </div>
  );
}
