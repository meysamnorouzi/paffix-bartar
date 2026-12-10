"use client";

import { useEffect, useRef } from "react";

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

/** Persian digits with "." as the thousands separator, as used across the site. */
function format(value: number) {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")
    .replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

/** Counts from 0 to `value` the first time it scrolls into view. */
export default function CountUp({ value, duration = 1800 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 4);
          el.textContent = format(value * eased);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        el.textContent = format(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  // The invisible ::before copy reserves the final width so the row never reflows mid-count.
  return (
    <span
      data-final={format(value)}
      className="inline-grid tabular-nums before:invisible before:col-start-1 before:row-start-1 before:content-[attr(data-final)]"
    >
      <span ref={ref} className="col-start-1 row-start-1">
        {format(value)}
      </span>
    </span>
  );
}
