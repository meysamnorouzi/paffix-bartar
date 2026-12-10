"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const SELECTOR = "[data-reveal]:not(.is-in)";

/**
 * Adds `.is-in` to every `[data-reveal]` element as it scrolls into view.
 * A MutationObserver picks up elements added later (route changes, pagination).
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

    if (!("IntersectionObserver" in window)) {
      root.classList.remove("motion");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const scan = () => document.querySelectorAll(SELECTOR).forEach((el) => io.observe(el));
    scan();

    let frame = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  return null;
}
