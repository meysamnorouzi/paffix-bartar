"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronLeft } from "lucide-react";
import SplitWords from "./SplitWords";
import { getCardImage, type Product } from "@/lib/data";

const CARD_WIDTH = 358;

interface ProductCarouselProps {
  products: Product[];
  /** When set, a heading is rendered with the arrows beside it (home layout). */
  title?: string;
  gap?: number;
}

export default function ProductCarousel({ products, title, gap = 18 }: ProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  // In RTL the track starts at scrollLeft 0 and scrolls into negative values.
  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const offset = Math.abs(el.scrollLeft);
    setCanPrev(offset > 1);
    setCanNext(offset < el.scrollWidth - el.clientWidth - 1);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = (card?.offsetWidth ?? CARD_WIDTH) + parseFloat(getComputedStyle(el).columnGap || "0");
    el.scrollBy({ left: -direction * step, behavior: "smooth" });
  };

  return (
    <div>
      {title ? (
        <div className="mb-[14px] flex items-center justify-between md:mb-[19px]">
          <h2 data-reveal="words" className="text-[24px] font-normal leading-8 tracking-[0.1px] text-black md:pr-[10px] md:text-[32px] md:font-medium md:leading-[48px] md:tracking-normal md:text-[#111]"><SplitWords text={title} /></h2>
          <div data-reveal="fade" className="flex items-center gap-2 text-[#111] md:gap-[28px] md:pl-3">
            <button
              type="button"
              aria-label="قبلی"
              disabled={!canPrev}
              onClick={() => scroll(-1)}
              className="transition duration-300 hover:translate-x-1 hover:text-[#1c5df7] active:scale-90 disabled:opacity-40 disabled:hover:translate-x-0 disabled:hover:text-[#111]"
            >
              <ArrowRight className="m-2 size-[18px] md:m-0 md:size-6" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              aria-label="بعدی"
              disabled={!canNext}
              onClick={() => scroll(1)}
              className="transition duration-300 hover:-translate-x-1 hover:text-[#1c5df7] active:scale-90 disabled:opacity-40 disabled:hover:translate-x-0 disabled:hover:text-[#111]"
            >
              <ArrowLeft className="m-2 size-[18px] md:m-0 md:size-6" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      ) : null}

      <div className="relative">
        <div
          ref={trackRef}
          onScroll={update}
          style={{ "--gap": `${gap}px` } as React.CSSProperties}
          className="flex gap-3 md:gap-[var(--gap)] snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((item, i) => (
            <div
              key={item.slug}
              data-reveal="up"
              style={{ "--i": Math.min(i, 4) } as React.CSSProperties}
              className="w-[191px] shrink-0 snap-start md:w-[358px]"
            >
            <Link
              href={`/products/${item.slug}`}
              className="group block pb-[21px] md:pb-0"
            >
              <div className="relative h-[345px] overflow-hidden rounded-t-[8px] bg-[#e5e5e5] shadow-[0px_2px_10px_-8px_rgba(12,12,13,0.4)] transition-shadow duration-500 group-hover:shadow-[0_24px_40px_-24px_rgba(24,65,119,0.45)] md:h-auto md:aspect-[358/510] md:rounded-t-[16px] md:shadow-none">
                <Image
                  src={getCardImage(item)}
                  alt={item.shortName}
                  fill
                  sizes="(min-width: 768px) 358px, 191px"
                  quality={90}
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                />
                <span className="absolute left-0 top-0 px-[18px] pb-1.5 pt-2 text-[14px] leading-5 tracking-[0.1px] text-[#1b5df6] md:left-[22px] md:top-[15px] md:p-0 md:text-[16px] md:font-light md:leading-[24px] md:tracking-normal md:text-[#1c5df7]">
                  {item.tag}
                </span>
              </div>
              <div className="mt-[18px] flex items-center justify-between px-2 text-[16px] leading-6 tracking-[0.1px] text-black md:mt-[22px] md:pl-[9px] md:text-[18px] md:leading-[28px] md:tracking-normal md:text-[#111]">
                <span className="transition-colors duration-300 group-hover:text-[#1c5df7]">{item.shortName}</span>
                <ChevronLeft className="size-6 transition duration-300 group-hover:-translate-x-1 group-hover:text-[#1c5df7] md:size-[18px]" strokeWidth={1.5} />
              </div>
            </Link>
            </div>
          ))}
        </div>

        {title ? null : (
          <>
            <OverlayArrow side="right" enabled={canPrev} onClick={() => scroll(-1)} label="قبلی" />
            <OverlayArrow side="left" enabled={canNext} onClick={() => scroll(1)} label="بعدی" />
          </>
        )}
      </div>
    </div>
  );
}

function OverlayArrow({
  side,
  enabled,
  onClick,
  label,
}: {
  side: "left" | "right";
  enabled: boolean;
  onClick: () => void;
  label: string;
}) {
  const Icon = side === "left" ? ArrowLeft : ArrowRight;
  return (
    <button
      type="button"
      aria-label={label}
      disabled={!enabled}
      onClick={onClick}
      className={`absolute top-[244px] z-10 hidden h-11 w-11 place-items-center rounded-full text-[#111] transition md:grid ${
        side === "left" ? "left-2" : "right-2"
      } ${enabled ? "bg-[#eaf1fb] hover:bg-white" : "cursor-default"}`}
    >
      <Icon className="h-6 w-6" strokeWidth={1.75} />
    </button>
  );
}
