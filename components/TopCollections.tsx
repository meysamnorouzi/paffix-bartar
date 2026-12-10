import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import SplitWords from "./SplitWords";

const items = [
  { src: "/collections/adidas.webp", name: "آدیداس", href: "/products/adidas" },
  { src: "/collections/nike-v5k.webp", name: "نایک V5K", href: "/products/nike-v5k" },
];

export default function TopCollections() {
  return (
    <section className="bg-white pb-[85px] pt-[76px] md:pb-[112px] md:pt-[71px]">
      <div className="mx-auto max-w-[1296px] px-4 md:px-5 lg:px-0">
        <div className="mb-[14px] flex items-center justify-between md:mb-[17px]">
          <h2 data-reveal="words" className="text-[24px] font-normal leading-8 tracking-[0.15px] text-black md:text-[32px] md:font-medium md:leading-[48px] md:tracking-normal md:text-[#111]">
            <SplitWords text="کالکشن های برتر" />
          </h2>
          <div data-reveal="fade" className="flex items-center gap-2 text-[#111] md:gap-[28px] md:pl-3">
            <ArrowRight aria-hidden="true" className="m-2 size-[18px] md:m-0 md:size-6" strokeWidth={1.75} />
            <ArrowLeft aria-hidden="true" className="m-2 size-[18px] md:m-0 md:size-6" strokeWidth={1.75} />
          </div>
        </div>
        <div className="-mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-px-4 px-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
          {items.map((item, i) => (
            <Link
              key={item.name}
              href={item.href}
              data-reveal="clip"
              style={{ "--i": i * 2 } as CSSProperties}
              className="group relative h-[343px] w-[262px] shrink-0 snap-start overflow-hidden rounded-[8px] md:h-[598px] md:w-auto md:rounded-[16px]"
            >
              <Image
                src={item.src}
                alt={item.name}
                fill
                sizes="(min-width: 768px) 636px, 100vw"
                className="object-cover transition duration-700 ease-out group-hover:scale-110"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute bottom-0 right-0 flex items-center gap-2 py-2 pl-2 pr-[14px] text-[16px] font-medium leading-6 tracking-[0.1px] text-white md:bottom-[18px] md:right-[28px] md:p-0 md:text-[20px] md:font-normal md:leading-[32px] md:tracking-normal">
                {item.name}
                <ArrowLeft aria-hidden="true" className="size-5 -translate-x-2 opacity-0 transition duration-500 group-hover:translate-x-0 group-hover:opacity-100" strokeWidth={1.75} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
