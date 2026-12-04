"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const EDGE_PX = 1;
const PAGE_OVERSCROLL_PX = 56;
const SNAP_RESTORE_MS = 480;

function getMenuScroller(from: HTMLElement): HTMLElement | null {
  return from.closest<HTMLElement>("[data-menu-scroller]");
}

function atTop(el: HTMLElement) {
  return el.scrollTop <= EDGE_PX;
}

function atBottom(el: HTMLElement) {
  return el.scrollTop + el.clientHeight >= el.scrollHeight - EDGE_PX;
}

function measuresOverflow(el: HTMLElement) {
  return el.scrollHeight > el.clientHeight + EDGE_PX;
}

/**
 * Category dish list: scrolls locally when content overflows, then chains
 * into the parent page scroller at the edges (one snap page on touch).
 */
export function MenuItemList({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const touchY = useRef<number | null>(null);
  const overscroll = useRef(0);
  const pageLock = useRef(false);
  const snapTimer = useRef<number | null>(null);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;

    const updateOverflow = () => {
      setOverflows(measuresOverflow(list));
    };

    updateOverflow();
    const observer = new ResizeObserver(updateOverflow);
    observer.observe(list);
    window.addEventListener("resize", updateOverflow);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateOverflow);
    };
  }, [children]);

  useEffect(() => {
    const list = ref.current;
    if (!list || !overflows) return;

    const restoreSnap = (scroller: HTMLElement) => {
      if (snapTimer.current !== null) {
        window.clearTimeout(snapTimer.current);
      }
      snapTimer.current = window.setTimeout(() => {
        scroller.style.removeProperty("scroll-snap-type");
        snapTimer.current = null;
        pageLock.current = false;
      }, SNAP_RESTORE_MS);
    };

    const scrollParentPage = (scroller: HTMLElement, direction: 1 | -1) => {
      if (pageLock.current) return;
      pageLock.current = true;
      overscroll.current = 0;
      touchY.current = null;

      scroller.style.setProperty("scroll-snap-type", "none");
      scroller.scrollBy({
        top: direction * scroller.clientHeight,
        behavior: "smooth",
      });
      restoreSnap(scroller);
    };

    const onWheel = (event: WheelEvent) => {
      const goingUp = event.deltaY < 0;
      const goingDown = event.deltaY > 0;
      if (!(goingUp && atTop(list)) && !(goingDown && atBottom(list))) {
        return;
      }

      const scroller = getMenuScroller(list);
      if (!scroller) return;

      event.preventDefault();
      scroller.style.setProperty("scroll-snap-type", "none");
      scroller.scrollBy({ top: event.deltaY });
      restoreSnap(scroller);
    };

    const onTouchStart = (event: TouchEvent) => {
      touchY.current = event.touches[0]?.clientY ?? null;
      overscroll.current = 0;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (pageLock.current) {
        if (event.cancelable) event.preventDefault();
        return;
      }

      const startY = touchY.current;
      const currentY = event.touches[0]?.clientY;
      if (startY == null || currentY == null) return;

      // Finger up → content scrolls down (positive delta), matching wheel.
      const deltaY = startY - currentY;
      touchY.current = currentY;

      const goingUp = deltaY < 0;
      const goingDown = deltaY > 0;
      const atEdge =
        (goingUp && atTop(list)) || (goingDown && atBottom(list));

      if (!atEdge || deltaY === 0) {
        overscroll.current = 0;
        return;
      }

      // Stop the inner rubber-band and accumulate toward a page turn.
      if (event.cancelable) event.preventDefault();
      overscroll.current += deltaY;

      if (Math.abs(overscroll.current) < PAGE_OVERSCROLL_PX) return;

      const scroller = getMenuScroller(list);
      if (!scroller) return;
      scrollParentPage(scroller, overscroll.current > 0 ? 1 : -1);
    };

    const clearTouch = () => {
      touchY.current = null;
      overscroll.current = 0;
    };

    list.addEventListener("wheel", onWheel, { passive: false });
    list.addEventListener("touchstart", onTouchStart, { passive: true });
    list.addEventListener("touchmove", onTouchMove, { passive: false });
    list.addEventListener("touchend", clearTouch, { passive: true });
    list.addEventListener("touchcancel", clearTouch, { passive: true });

    return () => {
      list.removeEventListener("wheel", onWheel);
      list.removeEventListener("touchstart", onTouchStart);
      list.removeEventListener("touchmove", onTouchMove);
      list.removeEventListener("touchend", clearTouch);
      list.removeEventListener("touchcancel", clearTouch);
      if (snapTimer.current !== null) {
        window.clearTimeout(snapTimer.current);
      }
    };
  }, [overflows]);

  const overflowClass = overflows
    ? "min-h-0 overflow-y-auto overscroll-y-none [-webkit-overflow-scrolling:touch]"
    : "overflow-hidden";

  return (
    <ul
      ref={ref}
      className={[className, overflowClass].filter(Boolean).join(" ")}
    >
      {children}
    </ul>
  );
}
