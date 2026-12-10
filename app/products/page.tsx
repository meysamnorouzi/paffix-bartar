import type { Metadata } from "next";
import { Suspense, type CSSProperties } from "react";
import SplitWords from "@/components/SplitWords";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChevronLeft } from "lucide-react";
import ManufacturingSection from "@/components/ManufacturingSection";
import { ContactInfo, FaqSection } from "@/components/ContactSection";
import SocialFollow from "@/components/SocialFollow";
import ProductCatalog, { CatalogFromUrl } from "@/components/ProductCatalog";

export const metadata: Metadata = {
  title: "محصولات",
  description:
    "مشاهده و خرید عمده انواع کتانی مردانه، زنانه و ست از تولیدی پافیکس برتر؛ اصالت کالای تضمین‌شده از انتخاب تا تحویل.",
  alternates: { canonical: "/products/" },
  openGraph: { title: "محصولات | پافیکس برتر", url: "/products/" },
};

export default function ProductsPage() {
  return (
    <>
      <section className="mx-auto max-w-[1296px] px-5 pb-[63px] pt-[70px] md:pt-[106px] lg:px-0">
        <nav aria-label="مسیر صفحه" data-reveal="fade" className="lg:pr-[47px]">
          <ol className="flex items-center gap-[9px] text-[14.5px] font-light leading-[24px] text-[#6a727f]">
            <li>
              <Link href="/" className="transition hover:text-[#184177]">
                خانه
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronLeft className="h-4 w-4 text-[#333]" strokeWidth={2} />
            </li>
            <li>
              <span
                aria-current="page"
                className="font-medium text-[#184177] underline decoration-1 underline-offset-[7px]"
              >
                محصولات
              </span>
            </li>
          </ol>
        </nav>

        <div data-reveal="clip" className="relative mt-[14px] h-[182px] overflow-hidden rounded-[8px] bg-[#16337a] md:mt-[22px] md:h-auto md:aspect-[1296/357] md:rounded-[16px]">
          <Image
            src="/plp-banner.webp"
            alt="اصالت کالای تضمین‌شده"
            fill
            sizes="(min-width: 1296px) 1296px, 100vw"
            quality={90}
            loading="eager"
            fetchPriority="high"
            className="object-cover object-[78%_center] md:object-center"
          />
          <div className="absolute left-[21px] top-[30px] flex flex-col items-center gap-[30px] text-white md:inset-y-0 md:left-[52px] md:top-0 md:w-[464px] md:gap-0 md:pt-[110px]">
            <h1 className="text-[18px] font-medium leading-6 tracking-[0.1px] md:text-[33px] md:font-bold md:leading-[50px]" data-reveal="words" style={{ "--d": "500ms" } as CSSProperties}>
              <SplitWords text="اصالت کالا، تضمین‌شده" />
            </h1>
            <Link
              href="#catalog"
              data-reveal="up"
              style={{ "--d": "850ms" } as CSSProperties}
              className="group flex items-center gap-1.5 text-[14px] font-light leading-6 md:mt-[33px] md:gap-[10px] md:text-[24px] md:leading-[38px]"
            >
              از انتخاب تا تحویل!
              <span className="grid size-5 place-items-center rounded-full bg-white text-[#16337a] shadow-[0_0_0_0_rgba(255,255,255,0.6)] animate-[ping-ring_2.4s_ease-out_infinite] transition-transform motion-reduce:animate-none duration-300 group-hover:-translate-x-1 group-hover:scale-110 md:size-[26px]">
                <ArrowLeft className="size-3.5 md:size-4" strokeWidth={2.25} />
              </span>
            </Link>
          </div>
        </div>

        <Suspense fallback={<ProductCatalog />}>
          <CatalogFromUrl />
        </Suspense>
      </section>
      <ManufacturingSection />
      <ContactInfo className="pb-[57px] pt-[55px] md:pb-[80px] md:pt-[93px]" />
      <SocialFollow />
      <FaqSection className="py-[57px] md:pb-[69px] md:pt-[58px]" />
    </>
  );
}
