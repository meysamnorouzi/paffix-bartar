"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "ارتباط با ما" },
];

const productCategories = [
  { href: "/products/?category=women", label: "زنانه" },
  { href: "/products/?category=men", label: "مردانه" },
  { href: "/products/?category=sport", label: "ست مردانه و زنانه" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Product detail pages sit the bar slightly lower, per the PDP design.
  const isProductPage = pathname.startsWith("/products/");
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  // Close the drawer whenever the route changes (links, back/forward).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // While the drawer is open: lock page scroll and close on Escape.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Hide while scrolling down, reveal on the way up; track page progress.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progressRef.current?.style.setProperty("--progress", String(max > 0 ? y / max : 0));
        if (Math.abs(y - lastY) > 6) {
          setHidden(y > lastY && y > 160);
          lastY = y;
        }
        setScrolled(y > 24);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
    <div
      ref={progressRef}
      aria-hidden="true"
      className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-gradient-to-l from-[#1c5df7] via-[#3d77c2] to-[#97c9db]"
    />
    <header
      className={`header-in fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:px-5 lg:px-0 ${
        isProductPage ? "md:top-[36px]" : "md:top-[22px]"
      } ${hidden && !open ? "-translate-y-[calc(100%+40px)]" : "translate-y-0"}`}
    >
      <div className={`relative mx-auto transition-[box-shadow,background-color] duration-500 ${scrolled ? "md:bg-white/85! md:backdrop-blur-xl md:shadow-[0_10px_40px_-12px_rgba(24,65,119,0.25)]!" : ""} flex h-[49px] w-full max-w-[1296px] items-center justify-between bg-white px-4 shadow-[0px_1px_2.5px_rgba(240,241,242,0.7)] md:h-[62px] md:rounded-[14px] md:px-6 md:shadow-[0_4px_16px_rgba(0,0,0,0.10)] lg:px-[54px]`}>
        <button
          type="button"
          className="grid size-6 place-items-center text-[#30333A] md:hidden"
          aria-label={open ? "بستن منو" : "باز کردن منو"}
          onClick={() => setOpen((value) => !value)}
        >
          <span key={String(open)} className="grid animate-[pop_0.35s_var(--ease-spring)_both] place-items-center">
            {open ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
          </span>
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className="nav-link text-[16px] leading-none text-[#000] transition hover:text-[#1c5df7]"
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link href="/" aria-label="پافیکس برتر" className="mr-auto transition-transform duration-500 hover:scale-105 md:mr-0">
          <Image
            src="/eye/logo.png"
            alt="پافیکس برتر"
            width={83}
            height={50}
            loading="eager"
            className="h-[42px] w-[69px] object-contain md:h-[50px] md:w-[83px]"
          />
        </Link>

      </div>
    </header>
    <MobileDrawer open={open} pathname={pathname} onClose={() => setOpen(false)} />
    </>
  );
}

function MobileDrawer({
  open,
  pathname,
  onClose,
}: {
  open: boolean;
  pathname: string;
  onClose: () => void;
}) {
  const [productsOpen, setProductsOpen] = useState(true);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const rowClass = "flex h-[38px] items-center text-[16px] leading-6 text-black transition-colors hover:text-[#1c5df7]";

  // FAQ lives on most pages: scroll to it in place, otherwise go to the home page's.
  const goToFaq = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const faq = document.getElementById("faq");
    onClose();
    if (!faq) return;
    event.preventDefault();
    requestAnimationFrame(() => faq.scrollIntoView({ behavior: "smooth" }));
  };

  // The fixed, viewport-sized clip box keeps the off-screen panel from
  // widening the page (mobile browsers let you pan to fixed overflow).
  return (
    <div className={`fixed inset-0 z-[70] overflow-hidden md:hidden ${open ? "" : "pointer-events-none"}`}>
      <div
        aria-hidden="true"
        data-open={open}
        onClick={onClose}
        className={`drawer-backdrop absolute inset-0 bg-black/30 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="منوی اصلی"
        inert={!open}
        data-open={open}
        className={`drawer-panel absolute inset-y-0 right-0 flex w-[65%] min-w-[248px] max-w-[320px] flex-col overflow-y-auto overscroll-contain bg-white pb-8 pl-[31px] pr-[22px] pt-[26px] shadow-[-12px_0_40px_rgba(0,0,0,0.12)] ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <Link href="/" aria-label="پافیکس برتر" onClick={onClose} className="mx-auto" style={{ "--i": 0 } as CSSProperties}>
          <Image src="/eye/logo.png" alt="پافیکس برتر" width={83} height={50} className="h-[42px] w-[69px] object-contain" />
        </Link>

        <nav className="mt-[18px] flex flex-col" style={{ "--i": 1 } as CSSProperties}>
          <Link href="/" onClick={onClose} aria-current={isActive("/") ? "page" : undefined} className={rowClass}>
            خانه
          </Link>

          <div className={`flex h-[38px] items-center justify-between transition-colors duration-300 ${productsOpen ? "border-b border-[#E9EBEF]" : ""}`}>
            <Link
              href="/products/"
              onClick={onClose}
              aria-current={isActive("/products") ? "page" : undefined}
              className={rowClass}
            >
              محصولات
            </Link>
            <button
              type="button"
              aria-label={productsOpen ? "بستن دسته‌بندی‌ها" : "نمایش دسته‌بندی‌ها"}
              aria-expanded={productsOpen}
              aria-controls="drawer-categories"
              onClick={() => setProductsOpen((value) => !value)}
              className="-ml-2 grid size-9 place-items-center text-black"
            >
              <ChevronDown
                className={`size-[18px] transition-transform duration-300 ${productsOpen ? "rotate-180" : ""}`}
                strokeWidth={1.75}
              />
            </button>
          </div>
          <div id="drawer-categories" data-open={productsOpen} className="drawer-collapse">
            <ul className="flex flex-col overflow-hidden">
              {productCategories.map((category, i) => (
                <li key={category.href} className={i === 0 ? "pt-[10px]" : i === productCategories.length - 1 ? "pb-[7px]" : ""}>
                  <Link
                    href={category.href}
                    onClick={onClose}
                    tabIndex={productsOpen ? undefined : -1}
                    className="flex h-[26px] items-center text-[14px] leading-6 text-[#4D4D4D] transition-colors hover:text-[#1c5df7]"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {links.slice(2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={rowClass}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-[6px] mt-[14px] border-t border-[#E9EBEF] pt-[7px]" style={{ "--i": 2 } as CSSProperties}>
          <Link href="/#faq" onClick={goToFaq} className={rowClass}>
            سوالات متداول
          </Link>
        </div>
      </aside>
    </div>
  );
}
