"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getCardImage, getProductBySlug, type Product } from "@/lib/data";
import { toPersianDigits } from "@/lib/utils";

const PAGE_SIZE = 12;

/** Catalog order as presented in the design. */
const catalogOrder = [
  "nike-moto",
  "hermes",
  "polo",
  "nike-v2k",
  "nike-v5k",
  "nike-sb",
  "alo",
  "adidas",
  "jordan-halloween",
  "fashion-n8",
  "eco",
  "nike-dragon-high",
  "nike-vans",
  "nike-dragon",
  "calvin-klein",
  "nike-sb-high",
];

const catalog = catalogOrder
  .map((slug) => getProductBySlug(slug))
  .filter((p): p is Product => Boolean(p));

const filters = [
  { label: "همه", category: undefined },
  { label: "زنانه", category: "women" },
  { label: "مردانه", category: "men" },
  { label: "ست مردانه و زنانه", category: "sport" },
] as const;

type Sort = "newest" | "oldest";

export function buildHref(category?: string, page?: number, sort?: Sort) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (sort === "oldest") params.set("sort", "oldest");
  if (page && page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/products/?${query}` : "/products/";
}

/** Reads filters from the URL; the static HTML is prerendered with the defaults. */
export function CatalogFromUrl() {
  const params = useSearchParams();
  return (
    <ProductCatalog
      category={params.get("category") ?? undefined}
      page={params.get("page") ?? undefined}
      sort={params.get("sort") === "oldest" ? "oldest" : "newest"}
    />
  );
}

export default function ProductCatalog({
  category,
  page,
  sort = "newest",
}: {
  category?: string;
  page?: string;
  sort?: Sort;
}) {
  const ordered = sort === "oldest" ? [...catalog].reverse() : catalog;
  const filtered = category ? ordered.filter((item) => item.category === category) : ordered;
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(pageCount, Math.max(1, Number(page) || 1));
  const items = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <>
      <div
        id="catalog"
        className="mt-5 flex scroll-mt-[110px] items-center gap-2 md:mt-[42px] md:justify-between md:gap-4"
      >
        <SortControl category={category} sort={sort} />
        <div className="-ml-4 flex min-w-0 flex-1 items-center gap-2 overflow-x-auto pl-4 [scrollbar-width:none] md:order-first md:ml-0 md:flex-none md:gap-[14px] md:overflow-visible md:pl-0 [&::-webkit-scrollbar]:hidden">
          {filters.map((filter) => {
            const active = filter.category === category || (!filter.category && !category);
            return (
              <Link
                key={filter.label}
                href={buildHref(filter.category, 1, sort)}
                aria-current={active ? "page" : undefined}
                className={`flex h-9 shrink-0 items-center whitespace-nowrap rounded-[54px] border px-[14px] text-[14px] font-extralight leading-5 tracking-[0.1px] transition md:h-[48px] md:px-5 md:text-[18px] md:leading-7 ${
                  active
                    ? "border-[#3D77C2] bg-[#EAF1FA] text-[#25282D]"
                    : "border-[#F0F1F2] bg-white text-[#6B7280] hover:border-[#3D77C2]"
                }`}
              >
                {filter.label}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-6 md:mt-6 md:grid-cols-3 md:gap-x-6 md:gap-y-[50px] lg:grid-cols-4">
        {items.map((product, i) => (
          <div
            key={product.slug}
            data-reveal="up"
            style={{ "--i": i % 4 } as React.CSSProperties}
            className="min-w-0"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {pageCount > 1 ? (
        <Pagination current={current} pageCount={pageCount} category={category} sort={sort} />
      ) : null}
    </>
  );
}

const sortOptions: { value: Sort; label: string }[] = [
  { value: "newest", label: "جدیدترین" },
  { value: "oldest", label: "قدیمی ترین" },
];

function SortIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M5 7H19M5 12H15M5 17H11" stroke="#30333A" strokeLinecap="round" />
    </svg>
  );
}

function SortControl({ category, sort }: { category?: string; sort: Sort }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);

  // Close the desktop dropdown on outside click / Escape; lock scroll for the mobile sheet.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (window.innerWidth >= 768 && !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mobile = window.innerWidth < 768;
    if (mobile) document.body.style.overflow = "hidden";
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (value: Sort) => {
    setOpen(false);
    router.push(buildHref(category, 1, value), { scroll: false });
  };

  return (
    <div ref={ref} className="relative shrink-0 md:order-last">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="مرتب سازی"
        onClick={() => setOpen((v) => !v)}
        className={`flex h-9 w-10 items-center justify-center rounded-[54px] border transition md:h-[48px] md:w-auto md:gap-2 md:px-5 ${
          open
            ? "border-[#3D77C2] bg-[#EAF1FA]"
            : "border-[#3D77C2] bg-[#EAF1FA] md:border-[#F0F1F2] md:bg-white md:hover:border-[#3D77C2]"
        }`}
      >
        <span className="hidden text-[18px] font-extralight leading-7 tracking-[0.1px] text-[#30333A] md:inline">
          مرتب سازی
        </span>
        <SortIcon className="size-5 shrink-0 md:size-6" />
      </button>

      {open ? (
        <>
          {/* Desktop dropdown */}
          <ul
            role="menu"
            className="absolute left-0 top-[calc(100%+8px)] z-30 hidden w-[170px] flex-col items-start gap-3 rounded-[8px] border border-[#F0F1F2] bg-white px-6 pb-3 pt-4 text-[16px] font-light leading-6 text-black shadow-[0_4px_16px_rgba(0,0,0,0.06)] md:flex"
          >
            {sortOptions.map((o) => (
              <li key={o.value}>
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={sort === o.value}
                  onClick={() => choose(o.value)}
                  className={`transition hover:text-[#1B5DF6] ${sort === o.value ? "text-[#1B5DF6]" : ""}`}
                >
                  {o.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile bottom sheet */}
          <div className="fixed inset-0 z-[60] md:hidden">
            <button
              type="button"
              aria-label="بستن"
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-black/50"
            />
            <div
              role="dialog"
              aria-label="مرتب سازی براساس"
              className="absolute inset-x-0 bottom-0 flex flex-col items-center rounded-t-[40px] bg-white px-6 pb-[38px] pt-2"
            >
              <span aria-hidden="true" className="h-0.5 w-12 rounded-full bg-[#E9EAEC]" />
              <div className="mt-[14px] flex w-full flex-col items-start gap-3">
                <p className="text-[16px] font-normal leading-6 text-black">مرتب سازی براساس</p>
                <div role="radiogroup" className="flex flex-col items-start gap-2">
                  {sortOptions.map((o) => {
                    const checked = sort === o.value;
                    return (
                      <button
                        key={o.value}
                        type="button"
                        role="radio"
                        aria-checked={checked}
                        onClick={() => choose(o.value)}
                        className="flex items-center gap-2 text-[14px] font-light leading-5 text-[#30333A]"
                      >
                        <span
                          aria-hidden="true"
                          className={`grid size-[18px] place-items-center rounded-full border-[1.5px] bg-white ${
                            checked ? "border-[#1B5DF6]" : "border-[#E9EBF8]"
                          }`}
                        >
                          {checked ? <span className="size-3 rounded-full bg-[#1B5DF6]" /> : null}
                        </span>
                        {o.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}

function Pagination({
  current,
  pageCount,
  category,
  sort,
}: {
  current: number;
  pageCount: number;
  category?: string;
  sort?: Sort;
}) {
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1);
  const arrow = "grid size-[18px] place-items-center text-[#6B7280] transition hover:text-[#3d77c2] md:size-6";
  return (
    <nav aria-label="صفحه‌بندی" className="mt-[43px] flex items-center justify-center gap-1.5 md:mt-[66px] md:gap-[17px] lg:pr-4">
      {current > 1 ? (
        <Link href={buildHref(category, current - 1, sort)} aria-label="صفحه قبل" className={arrow}>
          <ChevronRight className="h-4 w-4" strokeWidth={2} />
        </Link>
      ) : (
        <span aria-hidden="true" className={`${arrow} opacity-40`}>
          <ChevronRight className="h-4 w-4" strokeWidth={2} />
        </span>
      )}
      {pages.map((page) => (
        <Link
          key={page}
          href={buildHref(category, page, sort)}
          aria-current={page === current ? "page" : undefined}
          className={`grid size-[18px] place-items-center rounded-full text-[12px] font-light transition md:size-6 ${
            page === current ? "bg-[#3d77c2] text-white" : "text-[#6a727f] hover:text-[#3d77c2]"
          }`}
        >
          {toPersianDigits(page)}
        </Link>
      ))}
      {current < pageCount ? (
        <Link href={buildHref(category, current + 1, sort)} aria-label="صفحه بعد" className={arrow}>
          <ChevronLeft className="h-4 w-4" strokeWidth={2} />
        </Link>
      ) : (
        <span aria-hidden="true" className={`${arrow} opacity-40`}>
          <ChevronLeft className="h-4 w-4" strokeWidth={2} />
        </span>
      )}
    </nav>
  );
}

function ProductCard({ product }: { product: Product }) {
  const href = `/products/${product.slug}`;
  return (
    <article className="group flex h-full min-w-0 flex-col items-center gap-2 rounded-[14px] bg-white pb-1.5 text-right shadow-[0px_1px_1px_rgba(135,135,135,0.16)] transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-20px_rgba(24,65,119,0.35)] md:gap-[13px] md:rounded-[16px] md:pb-2">
      <Link
        href={href}
        className="relative block h-[213px] w-full overflow-hidden rounded-t-[14px] bg-[#ececec] md:h-[335px] md:rounded-t-[16px]"
      >
        <Image
          src={getCardImage(product)}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 307px, (min-width: 768px) 33vw, 50vw"
          quality={90}
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
        />
      </Link>
      <div className="flex w-full flex-col gap-[14px] px-2 md:gap-4 md:px-[10px]">
        <div className="flex flex-col gap-[14px]">
          <h2 className="truncate text-[18px] font-medium leading-[22px] tracking-[0.1px] text-[#25282D] md:font-normal md:leading-6 md:text-black">
            <Link href={href}>{product.shortName}</Link>
          </h2>
          <div className="flex items-center justify-between gap-1">
            <span className="flex h-6 items-center truncate rounded-full bg-[#EAF1FA] px-2 text-[14px] font-extralight leading-[18px] tracking-[0.1px] text-[#25282D] md:h-8 md:px-[14px] md:leading-5">
              {product.tag}
            </span>
            <div dir="ltr" className="flex shrink-0 items-center gap-1">
              <span className="text-[14px] font-extralight leading-[18px] tracking-[0.1px] text-black">
                {product.extraColors}
              </span>
              <div className="flex items-center">
                {product.colors.map((c) => (
                  <i
                    key={c}
                    style={{ backgroundColor: c }}
                    className="-ml-2 size-4 rounded-full border border-white first:ml-0 md:-ml-3 md:size-6 md:border-2"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        <Link
          href={href}
          className="flex h-8 w-full items-center justify-center gap-2 rounded-full border border-[#F0F1F2] bg-white text-[14px] font-extralight leading-5 tracking-[0.1px] text-[#505660] transition hover:border-[#3D77C2] hover:bg-[#3D77C2] hover:text-white md:h-[41px]"
        >
          <span className="md:hidden">جزئیات</span>
          <span className="hidden md:inline">اطلاعات بیشتر</span>
          <ChevronLeft className="size-4" strokeWidth={2} />
        </Link>
      </div>
    </article>
  );
}
