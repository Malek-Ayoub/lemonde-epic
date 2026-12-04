"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";

export interface CategoryNavItem {
  /** Fragment id of the section (without "#"). */
  anchor: string;
  label: string;
  /** Language of the label itself. */
  lang: "ar" | "en";
  isArabic: boolean;
}

/** How long a clicked anchor owns the highlight while the smooth scroll runs. */
const CLICK_LOCK_MS = 900;

function getMenuScroller(): HTMLElement | null {
  return document.querySelector<HTMLElement>("[data-menu-scroller]");
}

/**
 * Centre a tab inside the horizontal scroller. Uses on-screen geometry, so it is
 * identical in LTR and RTL.
 */
function centerTab(list: HTMLElement, tab: HTMLElement) {
  const listBox = list.getBoundingClientRect();
  const tabBox = tab.getBoundingClientRect();
  const delta =
    tabBox.left + tabBox.width / 2 - (listBox.left + listBox.width / 2);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  list.scrollBy({ left: delta, behavior: reduced ? "auto" : "smooth" });
}

/**
 * Horizontal category navigation with scroll-spy against the menu carousel.
 */
export function CategoryNav({
  items,
  label,
}: {
  items: CategoryNavItem[];
  label: string;
}) {
  const [active, setActive] = useState(items[0]?.anchor ?? "");
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const locked = useRef(false);

  useEffect(() => {
    if (items.length === 0) return;
    let frame = 0;

    const compute = () => {
      frame = 0;
      const scroller = getMenuScroller();
      if (!scroller) return;

      const scrollerBox = scroller.getBoundingClientRect();
      const midpoint = scrollerBox.left + scrollerBox.width / 2;

      let current = items[0].anchor;
      let best = Number.POSITIVE_INFINITY;
      for (const item of items) {
        const section = document.getElementById(item.anchor);
        if (!section) continue;
        const box = section.getBoundingClientRect();
        const center = box.left + box.width / 2;
        const distance = Math.abs(center - midpoint);
        if (distance < best) {
          best = distance;
          current = item.anchor;
        }
      }

      setActive((previous) => (previous === current ? previous : current));
    };

    const schedule = () => {
      if (locked.current) return;
      if (!frame) frame = window.requestAnimationFrame(compute);
    };

    const scroller = getMenuScroller();
    scroller?.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    frame = window.requestAnimationFrame(compute);

    return () => {
      scroller?.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, [items]);

  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>("[aria-current='location']");
    if (list && tab) centerTab(list, tab);
  }, [active]);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, anchor: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    const section = document.getElementById(anchor);
    if (section) {
      event.preventDefault();
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      section.scrollIntoView({
        inline: "start",
        block: "nearest",
        behavior: reduced ? "auto" : "smooth",
      });
      window.history.replaceState(null, "", `#${anchor}`);
    }
    locked.current = true;
    setActive(anchor);
    window.setTimeout(() => {
      locked.current = false;
      getMenuScroller()?.dispatchEvent(new Event("scroll"));
    }, CLICK_LOCK_MS);
  };

  return (
    <nav ref={navRef} aria-label={label} className="min-w-0 flex-1 sm:-me-8">
      <ul
        ref={listRef}
        className="scroller-fade no-scrollbar flex overflow-x-auto pe-3 sm:pe-8"
      >
        {items.map((item) => {
          const isActive = item.anchor === active;
          return (
            <li key={item.anchor} className="shrink-0">
              <a
                href={`#${item.anchor}`}
                lang={item.lang}
                aria-current={isActive ? "location" : undefined}
                onClick={(event) => handleClick(event, item.anchor)}
                onFocus={(event) => {
                  const tab = event.currentTarget;
                  window.requestAnimationFrame(() => {
                    if (listRef.current) centerTab(listRef.current, tab);
                  });
                }}
                className={`relative flex h-10 items-center px-2 font-medium whitespace-nowrap transition-colors focus-visible:outline-offset-[-4px] sm:h-11 sm:px-2.5 ${
                  item.isArabic
                    ? "font-menu-ar text-[0.9rem]"
                    : "font-serif text-[0.9rem] tracking-wide"
                } ${isActive ? "text-[#e0c56e]" : "text-white/65 hover:text-[#e0c56e]"}`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-2 bottom-0 h-0.5 bg-[#e0c56e] transition-opacity sm:inset-x-2.5 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
