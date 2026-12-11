"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getCardImage, type Product } from "@/lib/data";

const tabs = [
  { id: "m-intro", label: "معرفی محصول" },
  { id: "m-specs", label: "مشخصات" },
  { id: "m-related", label: "محصولات مشابه" },
] as const;

const CARD_WIDTH = 191;
const CARD_GAP = 12;

/** Mobile (< md) layout of the product details, per the mobile PDP design. */
export default function ProductMobileDetails({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const [active, setActive] = useState<string>(tabs[0].id);

  // Highlight the tab whose section is currently in view.
  useEffect(() => {
    const sections = tabs
      .map((t) => document.getElementById(t.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-140px 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="-mx-5 mt-10 text-[#000] md:hidden">
      <nav aria-label="اطلاعات محصول" className="border-b border-[#E9EAEC]">
        <ul className="flex justify-center gap-6 px-4 min-[375px]:gap-11">
          {tabs.map((tab) => (
            <li key={tab.id}>
              <a
                href={`#${tab.id}`}
                aria-current={active === tab.id ? "true" : undefined}
                className={`relative block whitespace-nowrap pb-[5px] text-[16px] font-light leading-6 tracking-tight ${
                  active === tab.id
                    ? "text-black after:absolute after:-bottom-px after:left-1/2 after:h-1 after:w-28 after:-translate-x-1/2 after:rounded-t-full after:bg-[#1A5CF5]"
                    : "text-[#505660]"
                }`}
              >
                {tab.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="m-intro" className="scroll-mt-[120px] px-4 pb-[30px] pt-4">
        <h2 className="text-[14px] font-extralight leading-4 tracking-tight">معرفی محصول</h2>
        <p className="mt-2.5 text-justify text-[14px] font-extralight leading-5 tracking-tight">
          {product.description}
        </p>
      </section>

      <div aria-hidden="true" className="h-1.5 bg-[#F0F1F2]" />

      <section id="m-specs" className="scroll-mt-[120px] px-4 pb-[30px] pt-4">
        <h2 className="text-[16px] font-normal leading-6 tracking-tight">مشخصات</h2>
        <dl className="relative mt-2.5 grid grid-cols-[76px_1fr] gap-x-4 text-[14px] font-light leading-6 tracking-tight">
          <span aria-hidden="true" className="absolute inset-y-0 right-0 w-[76px] bg-[#D9D9D9]" />
          {product.specs.map((spec, i) => (
            <div key={spec.label} className="contents">
              <dt className="relative py-2.5 pr-1">{spec.label}</dt>
              <dd
                className={`py-2.5 ${
                  i < product.specs.length - 1 ? "border-b border-[#F0F1F2]" : ""
                }`}
              >
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div aria-hidden="true" className="h-1.5 bg-[#F0F1F2]" />

      <section id="m-related" className="scroll-mt-[120px] pt-4">
        <h2 className="px-4 text-[16px] font-normal leading-6 tracking-tight">محصولات مشابه</h2>
        <RelatedRow products={related} />
      </section>
    </div>
  );
}

function RelatedRow({ products }: { products: Product[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  // RTL: scrollLeft starts at 0 and goes negative.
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

  const scroll = (dir: 1 | -1) =>
    trackRef.current?.scrollBy({ left: -dir * (CARD_WIDTH + CARD_GAP), behavior: "smooth" });

  return (
    <div className="relative mt-2">
      <div
        ref={trackRef}
        onScroll={update}
        style={{ gap: CARD_GAP }}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-px-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((item) => (
          <Link
            key={item.slug}
            href={`/products/${item.slug}`}
            style={{ width: CARD_WIDTH }}
            className="shrink-0 snap-start rounded-2xl bg-white"
          >
            <div className="relative aspect-[191/345] overflow-hidden rounded-t-2xl bg-[#E4E4E4] shadow-[0px_2px_10px_-8px_rgba(12,12,13,0.40)]">
              <Image
                src={getCardImage(item)}
                alt={item.shortName}
                fill
                sizes="191px"
                quality={85}
                className="object-cover"
              />
              <span className="absolute left-0 top-0 px-4 pb-1.5 pt-2 text-[14px] font-normal leading-5 tracking-tight text-[#1A5CF5]">
                {item.tag}
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between px-2 pb-4 text-[16px] font-normal leading-5 tracking-tight text-black">
              <span>{item.shortName}</span>
              <ChevronLeft className="size-6" strokeWidth={1.5} />
            </div>
          </Link>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-[23px] top-[160px] flex justify-between">
        <MiniArrow side="right" label="قبلی" enabled={canPrev} onClick={() => scroll(-1)} />
        <MiniArrow side="left" label="بعدی" enabled={canNext} onClick={() => scroll(1)} />
      </div>
    </div>
  );
}

function MiniArrow({
  side,
  label,
  enabled,
  onClick,
}: {
  side: "left" | "right";
  label: string;
  enabled: boolean;
  onClick: () => void;
}) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={label}
      disabled={!enabled}
      onClick={onClick}
      className={`pointer-events-auto grid size-6 place-items-center rounded-full transition ${
        enabled ? "bg-[#F0F1F2] text-black" : "bg-[#F4F4F5]/20 text-black/80 opacity-0"
      }`}
    >
      <Icon className="size-4" strokeWidth={1.5} />
    </button>
  );
}

/** Sales CTA pinned to the bottom of the viewport on mobile. */
export function MobileSalesBar({ phone }: { phone: string }) {
  return (
    <a
      id="mobile-sales-bar"
      href={`tel:${phone}`}
      className="fixed inset-x-0 bottom-0 z-40 flex h-14 items-center justify-center gap-2 rounded-t-2xl bg-[#315F9B] pb-[env(safe-area-inset-bottom)] text-[16px] font-normal leading-4 tracking-tight text-[#EAF1FA] md:hidden"
    >
      ارتباط با فروش
      <PhoneIcon />
    </a>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
      <path
        d="M20.97 18.33c0 .36-.08.73-.25 1.09-.17.36-.39.7-.68 1.02-.49.54-1.03.93-1.64 1.18-.6.25-1.25.38-1.95.38-1.02 0-2.11-.24-3.26-.73a17.6 17.6 0 0 1-3.44-1.98 28.75 28.75 0 0 1-3.28-2.8 28.42 28.42 0 0 1-2.79-3.27c-.82-1.14-1.48-2.28-1.96-3.41C3.24 8.67 3 7.58 3 6.54c0-.68.12-1.33.36-1.93.24-.61.62-1.17 1.15-1.67C5.15 2.31 5.85 2 6.59 2c.28 0 .56.06.81.18.26.12.49.3.67.56l2.32 3.27c.18.25.31.48.4.7.09.21.14.42.14.61 0 .24-.07.48-.21.71-.13.23-.32.47-.56.71l-.76.79c-.11.11-.16.24-.16.4 0 .08.01.15.03.23.03.08.06.14.08.2.18.33.49.76.93 1.28.45.52.93 1.05 1.45 1.58.54.53 1.06 1.02 1.59 1.47.52.44.95.74 1.29.92.05.02.11.05.18.08.08.03.16.04.25.04.17 0 .3-.06.41-.17l.76-.75c.25-.25.49-.44.72-.56.23-.14.46-.21.71-.21.19 0 .39.04.61.13.22.09.45.22.7.39l3.31 2.35c.26.18.44.39.55.64.1.25.16.5.16.78Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeMiterlimit="10"
      />
    </svg>
  );
}
