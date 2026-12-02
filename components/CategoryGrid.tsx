import Image from "next/image";
import Link from "next/link";

const categories = [
  { title: "کالکشن زنانه", image: "/categories/women.webp", href: "/products?category=women" },
  { title: "کالکشن مردانه", image: "/categories/men.webp", href: "/products?category=men" },
];

const labelClass =
  "absolute rounded-[8px] bg-[rgba(234,241,250,0.5)] px-[14px] py-1.5 text-[16px] font-light leading-5 tracking-[0.1px] text-[#184177] backdrop-blur-[2px] md:bg-white/60 md:px-[15px] md:py-0 md:text-[28px] md:font-normal md:leading-[61px] md:tracking-normal";

export default function CategoryGrid() {
  return (
    <section className="bg-white md:pt-[47px]">
      <div className="mx-auto max-w-[1296px] px-4 md:px-5 lg:px-0">
        <div className="grid gap-[13px] md:grid-cols-2 md:gap-6">
          {categories.map((c) => (
            <Link
              key={c.title}
              href={c.href}
              className="group relative h-[124px] overflow-hidden rounded-[8px] md:h-[328px] md:rounded-[16px]"
            >
              <Image
                src={c.image}
                alt={c.title}
                fill
                sizes="(min-width: 768px) 636px, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <span className={`${labelClass} left-2 top-2 md:left-[22px] md:top-[24px]`}>{c.title}</span>
            </Link>
          ))}
        </div>
        <Link
          href="/products"
          className="group relative mt-[19px] block h-[124px] overflow-hidden rounded-[8px] md:mt-6 md:h-[325px] md:rounded-[16px]"
        >
          <Image
            src="/categories/unisex.webp"
            alt="کالکشن مردانه و زنانه"
            fill
            sizes="(min-width: 1296px) 1296px, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <span className={`${labelClass} right-2 top-2 md:bottom-[25px] md:right-[26px] md:top-auto`}>کالکشن مردانه و زنانه</span>
        </Link>
      </div>
    </section>
  );
}
