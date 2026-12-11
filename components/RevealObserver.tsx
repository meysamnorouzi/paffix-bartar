"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const SELECTOR = "[data-reveal]:not([data-in])";
/** An element reveals once its top passes this fraction of the viewport height. */
const TRIGGER = 0.92;
/** Upper bound on waiting for React to hydrate an element before revealing it anyway. */
const HYDRATION_WAIT = 3000;

/** React tags every DOM node it has rendered or hydrated with a `__reactFiber$…` key. */
function isHydrated(el: Element) {
  return Object.keys(el).some((key) => key.startsWith("__reactFiber$"));
}

/**
 * Sets `data-in` on every `[data-reveal]` element as it scrolls into view.
 *
 * Visibility is decided from layout geometry (getBoundingClientRect), not
 * IntersectionObserver: Chrome's IntersectionObserver reports an element as
 * not intersecting when it, or an ancestor, is clipped or masked (clip-path,
 * mask-image), which left such reveals hidden forever.
 */
export default function RevealObserver() {
  const pathname = usePathname();
  const firstPath = useRef(pathname);

  // The splash only delays the first page; later pages animate in right away.
  useEffect(() => {
    if (pathname !== firstPath.current) document.documentElement.classList.remove("intro");
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-ready");

    const started = performance.now();
    let frame = 0;
    let retry = 0;
    const check = () => {
      frame = 0;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      let waiting = false;
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) return; // display: none at this breakpoint
        if (!(r.top < vh * TRIGGER && r.bottom > 0 && r.left < vw && r.right > 0)) return;
        // Touching server HTML before React hydrates it (e.g. inside a Suspense
        // boundary) causes a hydration mismatch, so wait until it is hydrated.
        if (!isHydrated(el) && performance.now() - started < HYDRATION_WAIT) {
          waiting = true;
          return;
        }
        el.setAttribute("data-in", "");
      });
      window.clearTimeout(retry);
      if (waiting) retry = window.setTimeout(schedule, 60);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    check();
    // Capture phase also catches scrolling inside horizontal carousels.
    window.addEventListener("scroll", schedule, { passive: true, capture: true });
    window.addEventListener("resize", schedule, { passive: true });
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(retry);
      window.removeEventListener("scroll", schedule, { capture: true });
      window.removeEventListener("resize", schedule);
      mo.disconnect();
    };
  }, []);

  return null;
}
