import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getProductBySlug, type Product } from "@/lib/data";
import ProductCarousel from "./ProductCarousel";

const showcaseSlugs = [
  "nike-moto",
  "hermes",
  "polo",
  "adidas",
  "nike-dragon",
  "nike-v2k",
  "nike-v5k",
  "nike-sb",
  "jordan-halloween",
  "eco",
  "nike-vans",
];

const showcase = showcaseSlugs
  .map((slug) => getProductBySlug(slug))
  .filter((p): p is Product => Boolean(p));

export default function ProductShowcase() {
  return (
    <section className="bg-white pb-[52px] pt-[53px] md:pb-[61px] md:pt-[74px]">
      <div className="mx-auto max-w-[1296px] px-4 md:px-5 lg:px-0">
        <ProductCarousel title="محصولات" products={showcase} gap={24.5} />
        <div data-reveal="up" className="mt-3 flex justify-center md:mt-[60px]">
          <Link
            href="/products"
            className="group flex h-10 w-[167px] items-center justify-center gap-2 rounded-full border border-[#eaf1fa] text-[16px] font-light tracking-[0.1px] text-[#3d77c2] transition duration-300 hover:border-[#3d77c2] hover:bg-[#3d77c2] hover:text-white hover:shadow-[0_12px_30px_-12px_rgba(61,119,194,0.9)] md:h-[52px] md:w-[244px] md:gap-4 md:text-[17.5px] md:tracking-normal"
          >
            مشاهده همه
            <ArrowLeft className="size-[18px] transition-transform duration-300 group-hover:-translate-x-1 md:size-5" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </section>
  );
}
