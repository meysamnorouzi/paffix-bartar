import Image from "next/image";
import Link from "next/link";
import { PHONE, PHONE_FA, external, iconRow } from "@/lib/contact";


const links = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "ارتباط با ما" },
];


export default function Footer() {
  return (
    <footer className="relative bg-[#0c1826] text-white lg:h-[402px]">
      <div className="mx-auto max-w-[1296px] px-4 pb-8 pt-7 md:px-6 md:pb-20 md:pt-14 lg:px-0 lg:pb-0 lg:pt-[61px]">
        <div
          dir="ltr"
          className="flex flex-col items-center gap-[38px] md:grid md:grid-cols-2 md:items-stretch md:gap-12 lg:grid-cols-[300px_387px_262px_159px] lg:justify-between lg:gap-0"
        >
          <div data-reveal="zoom" className="order-first -mb-5 flex justify-center md:order-none md:mb-0 lg:pt-[62px]">
            <Link href="/" aria-label="پافیکس برتر" className="block transition duration-500 hover:scale-105 hover:drop-shadow-[0_0_24px_rgba(151,201,219,0.35)]">
              <Image
                src="/footer-logo.png"
                alt="پافیکس برتر"
                width={225}
                height={83}
                className="h-[91px] w-[246px] md:h-[83px] md:w-[225px]"
              />
            </Link>
          </div>

          <section dir="rtl" data-reveal="up" style={{ "--i": 3 } as React.CSSProperties} className="order-last w-[349px] max-w-full text-center md:order-none md:w-auto">
            <FooterHeading>آدرس کارخانه</FooterHeading>
            <p className="mt-[18px] text-[14px] font-light leading-7 tracking-[0.15px] text-[#E9EBF8] md:mt-[14px] md:text-[16.5px] md:leading-[35px] md:tracking-normal md:text-white/85">
              تهران، شهرستان بهارستان، شهر گلستان
              <br />
              فلکه دوم خیابان داریوش سلمانی بهارستان ۴ پلاک ۱۰۰
            </p>
          </section>

          <section dir="rtl" data-reveal="up" style={{ "--i": 2 } as React.CSSProperties} className="w-[262px] md:w-auto">
            <FooterHeading>راه های ارتباطی</FooterHeading>
            <div className="mt-[18px] text-[14px] font-light leading-6 text-[#E9EBF8] md:mt-[14px] md:text-[16.5px] md:leading-[35px] md:text-white/85">
              <div className="flex items-center justify-between px-[19px] md:pl-[22px]">
                <span>تماس</span>
                <a href={`tel:${PHONE}`} className="transition hover:text-white md:text-[17px]">
                  {PHONE_FA}
                </a>
              </div>
              <div className="mt-[14px] flex items-center justify-between px-[19px] md:mt-[7.5px] md:pl-[18px]">
                <span>فضای مجازی</span>
                <div className="flex items-center gap-[14px]">
                  {iconRow.map((icon) => (
                    <a
                      key={icon.name}
                      href={icon.href}
                      {...external}
                      aria-label={icon.name}
                      className="transition duration-300 hover:-translate-y-1 hover:scale-110"
                    >
                      <Image src={icon.iconTransparent} alt="" width={24} height={24} className="h-6 w-6" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <nav dir="rtl" aria-label="دسترسی ها" data-reveal="up" style={{ "--i": 1 } as React.CSSProperties} className="order-first w-[160px] md:order-none md:w-auto">
            <FooterHeading>دسترسی ها</FooterHeading>
            <ul className="mx-auto mt-[18px] flex w-[77px] flex-col gap-2 text-[14px] font-light leading-5 tracking-[0.15px] text-[#E9EBF8] md:mx-0 md:mt-[17px] md:block md:w-auto md:pr-[41px] md:text-[16.5px] md:leading-[40px] md:tracking-normal md:text-white/85">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    className="inline-block transition duration-300 hover:-translate-x-1.5 hover:text-white"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-white/20 py-2 text-center text-[12px] font-extralight leading-5 text-[#E9EBF8] md:py-[10px] md:text-[14px] md:font-light md:text-white/70 lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[41px]">
        تمامی حقوق مادی و معنوی برای مجموعه پافیکس برتر محفوظ است.
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <>
      <h2 className="text-center text-[16px] font-medium leading-5 tracking-[0.15px] md:text-[18.5px] md:leading-[28px] md:tracking-normal">{children}</h2>
      <div data-reveal="line" className="mt-2 h-px w-full origin-center bg-white/40 md:mt-[10px]" />
    </>
  );
}
