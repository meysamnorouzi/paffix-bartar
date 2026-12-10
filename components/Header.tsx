"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "ارتباط با ما" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Product detail pages sit the bar slightly lower, per the PDP design.
  const isProductPage = pathname.startsWith("/products/");
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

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

        {open ? (
          <nav className="menu-in absolute inset-x-0 top-[49px] flex flex-col gap-1 border-t border-[#F0F1F2] bg-white px-4 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.08)] md:hidden">
            {links.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{ "--i": i } as CSSProperties}
                className="rounded-lg px-3 py-2.5 text-[14px] text-[#222] transition-colors hover:bg-[#f4f7fb]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
    </>
  );
}
