import Image from "next/image";
import FAQ from "./FAQ";
import { PHONE, PHONE_FA, external, iconRow } from "@/lib/contact";
import FactoryMap from "./FactoryMap";
import SplitWords from "./SplitWords";


const faq = [
  {
    id: "1",
    question: "چگونه سفارش خود را ثبت کنم؟",
    answer:
      "محصول موردنظر را انتخاب کنید و پس از تعیین سایز، سفارش خود را از طریق پیام‌رسان‌ها یا تماس با واحد فروش ثبت کنید.",
  },
  {
    id: "2",
    question: "آیا امکان خرید حضوری وجود دارد؟",
    answer: "برای هماهنگی خرید حضوری با واحد پشتیبانی تماس بگیرید.",
  },
  {
    id: "3",
    question: "آیا امکان مرجوعی یا تعویض کالا وجود دارد؟",
    answer: "بله؛ کالای استفاده‌نشده مطابق شرایط فروشگاه قابل تعویض یا مرجوعی است.",
  },
];

export function MapArtwork({ large = false }: { large?: boolean }) {
  return (
    <div
      className={`relative isolate z-0 w-full overflow-hidden rounded-[12px] bg-[#dfdfdf] ${
        large ? "h-[390px] md:h-[505px]" : "h-[296px] rounded-[4px] md:h-auto md:aspect-[636/361] md:rounded-[12px]"
      }`}
    >
      <FactoryMap />
    </div>
  );
}

export function ContactInfo({ className = "" }: { className?: string }) {
  return (
    <section className={`bg-white px-4 md:px-5 lg:px-0 ${className}`}>
      <div
        dir="ltr"
        className="mx-auto grid max-w-[1296px] items-center gap-[60px] lg:grid-cols-[636px_1fr] lg:gap-[101px]"
      >
        <div data-reveal="left" className="order-last lg:order-none">
          <MapArtwork />
        </div>
        <div dir="rtl" className="text-right lg:pr-[11px]">
          <h2 data-reveal="words" className="text-[24px] font-medium leading-8 tracking-[0.15px] text-black md:text-[32px] md:leading-[48px]">
            <SplitWords text="ارتباط با ما" />
          </h2>
          <dl className="mt-[18px] text-[16px] tracking-[0.15px] text-black md:mt-6 md:text-[18px]">
            <InfoRow label="آدرس کارخانه:" className="pb-[14px]" index={0}>
              <span className="flex flex-col gap-2">
                <span>تهران، شهرستان بهارستان، شهر گلستان</span>
                <span>فلکه دوم خیابان داریوش سلمانی بهارستان ۴ پلاک ۱۰۰</span>
              </span>
            </InfoRow>
            <InfoRow label="تماس:" className="pb-[14px] pt-[18px]" index={1}>
              <a href={`tel:${PHONE}`} className="block transition hover:text-[#1c5df7]">
                {PHONE_FA}
              </a>
            </InfoRow>
            <InfoRow label="فضای مجازی:" className="pt-[18px]" last index={2}>
              <span className="flex items-center gap-[18px]">
                {iconRow.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    {...external}
                    aria-label={social.name}
                    className="transition duration-300 hover:-translate-y-1 hover:scale-110 hover:drop-shadow-[0_8px_12px_rgba(28,93,247,0.3)]"
                  >
                    <Image src={social.icon} alt="" width={32} height={32} className="h-8 w-8" />
                  </a>
                ))}
              </span>
            </InfoRow>
          </dl>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  label,
  className = "",
  labelClassName = "",
  last = false,
  index = 0,
  children,
}: {
  label: string;
  className?: string;
  labelClassName?: string;
  last?: boolean;
  index?: number;
  children: React.ReactNode;
}) {
  return (
    <div
      data-reveal="right"
      style={{ "--i": index + 1 } as React.CSSProperties}
      className={`grid grid-cols-[103px_1fr] items-start font-light leading-6 md:grid-cols-[143px_1fr] md:leading-[28px] ${
        last ? "" : "border-b border-[#E9EAEC]"
      } ${className}`}
    >
      <dt className={labelClassName}>{label}</dt>
      <dd className="text-[#40444D]">{children}</dd>
    </div>
  );
}

export function FaqSection({ className = "" }: { className?: string }) {
  return (
    <section id="faq" className={`scroll-mt-[72px] bg-white px-4 md:scroll-mt-[100px] md:px-5 lg:px-0 ${className}`}>
      <div className="mx-auto max-w-[1296px]">
        <FAQ items={faq} title="سوالات متداول" />
      </div>
    </section>
  );
}

export default function ContactSection() {
  return (
    <>
      <ContactInfo className="pt-[118px]" />
      <FaqSection className="pb-[105px] pt-[125px]" />
    </>
  );
}
