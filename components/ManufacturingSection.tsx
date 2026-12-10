import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SplitWords from "./SplitWords";

export default function ManufacturingSection() {
  return (
    <section className="relative h-[277px] overflow-hidden md:h-[443px]">
      <Image src="/factory-banner.webp" alt="کارخانه پافیکس برتر" fill className="parallax object-cover" sizes="100vw" />
      <div className="relative mx-auto flex h-full max-w-[729px] flex-col items-center justify-center gap-[26px] px-6 text-center text-white md:gap-[68px] md:px-0">
        <h2 data-reveal="words" className="text-[16px] font-normal leading-6 tracking-[0.15px] md:text-[32px] md:font-medium md:leading-[48px]">
          <SplitWords
            text={["پافیکس برتر با بیش از ۱۰ سال تجربه در صنعت کفش،", "تولیدکننده محصولات باکیفیت و ماندگار است."]}
          />
        </h2>
        <div data-reveal="up" style={{ "--d": "500ms" } as React.CSSProperties} className="flex flex-col-reverse items-center gap-2 md:flex-row md:gap-[28px]">
          <Link
            href="/products"
            className="btn-shine group flex h-9 items-center gap-1 rounded-full bg-[#315F9B] px-3 text-[14px] font-light transition duration-300 hover:-translate-y-0.5 hover:bg-[#2a5288] hover:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.6)] md:h-14 md:gap-2 md:px-6 md:text-[16px] md:font-normal"
          >
            مشاهده محصولات
            <ArrowLeft className="size-5 transition-transform duration-300 group-hover:-translate-x-1 md:size-6" strokeWidth={1.75} />
          </Link>
          <Link
            href="/about"
            className="group flex h-9 items-center gap-1 rounded-full border border-[#EAF1FA] px-3 text-[14px] font-light text-[#EAF1FA] backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white/15 md:h-14 md:gap-2 md:px-6 md:text-[16px] md:font-normal"
          >
            درباره ما
            <ArrowLeft className="size-5 transition-transform duration-300 group-hover:-translate-x-1 md:size-6" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </section>
  );
}
