import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, SquareCheck } from "lucide-react";
import { ContactInfo, FaqSection } from "@/components/ContactSection";
import SocialFollow from "@/components/SocialFollow";
import SplitWords from "@/components/SplitWords";
import type { CSSProperties } from "react";

const description =
  "پافیکس برتر با نزدیک به یک دهه تجربه و تکیه بر دانش فنی و استانداردهای دقیق تولید، کفش‌هایی بادوام، راحت و خوش‌طراحی تولید می‌کند. با ارزش‌ها و تعهد ما به کیفیت آشنا شوید.";

export const metadata: Metadata = {
  title: "درباره ما",
  description,
  alternates: { canonical: "/about/" },
  openGraph: { title: "درباره پافیکس برتر", description, url: "/about/" },
};

const reasons = [
  { title: "کیفیت ماندگار", text: ["دوام و راحتی با استانداردهای", "دقیق تولید."], image: "/about/production-line.webp", mobileOrder: "order-3" },
  { title: "اصالت در هر قدم", text: ["سال‌ها تجربه و تعهد در هر", "محصول."], image: "/about/factory.webp", mobileOrder: "order-4" },
  { title: "طراحی با هدف", text: ["ترکیب زیبایی، راحتی و", "عملکرد در کنار هم."], image: "/about/delivery.webp", mobileOrder: "order-1" },
  { title: "اعتماد ساخته‌شده", text: ["اعتماد مشتریان، سرمایه", "ارزشمند پافیکس برتر."], image: "/categories/women.webp", mobileOrder: "order-2" },
];

const guarantees = ["ارسال به سراسر ایران", "رضایت هزاران مشتری", "ضمانت ۶ ماهه", "پشتیبانی سریع"];

function OutlineButton() {
  return (
    <div data-reveal="up" style={{ "--d": "300ms" } as CSSProperties}>
    <Link
      href="/products"
      className="group mt-[14px] flex h-8 w-fit items-center justify-center gap-2 rounded-full border border-[#e9ebf0] px-3 text-[14px] font-medium text-[#184177] transition duration-300 hover:border-[#184177] hover:bg-[#184177] hover:text-white md:mr-auto md:mt-[54px] md:h-[40px] md:w-[171px] md:gap-[14px] md:px-0 md:text-[14.5px]"
    >
      مشاهده محصولات
      <ChevronLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" strokeWidth={2} />
    </Link>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-[1060px] px-4 pb-[42px] pt-[63px] md:px-5 md:pb-[138px] md:pt-[122px] lg:px-0">
        <nav aria-label="مسیر صفحه" data-reveal="fade">
          <ol className="flex items-center gap-1.5 text-[14px] font-light leading-[24px] text-[#6a727f] md:gap-[9px] md:text-[16.5px]">
            <li>
              <Link href="/" className="transition hover:text-[#184177]">خانه</Link>
            </li>
            <li aria-hidden="true">
              <ChevronLeft className="h-4 w-4 text-[#333]" strokeWidth={2} />
            </li>
            <li>
              <span aria-current="page" className="font-medium text-[#184177] underline decoration-1 underline-offset-[7px]">
                درباره ما
              </span>
            </li>
          </ol>
        </nav>

        <div className="mt-[18px] grid items-start gap-4 md:mt-[33px] md:gap-10 lg:grid-cols-[498px_1fr] lg:gap-[50px]">
          <div className="text-right">
            <h1 className="text-[24px] font-semibold leading-8 tracking-[0.1px] text-black md:pt-[9px] md:text-[31.5px] md:font-bold md:leading-[46px] md:tracking-normal md:text-[#111]" data-reveal="words">
              <SplitWords text="درباره پافیکس برتر" />
            </h1>
            <p data-reveal="up" style={{ "--d": "250ms" } as CSSProperties} className="mt-2 max-w-[485px] text-justify text-[18px] font-light leading-8 tracking-[0.1px] text-[#25282D] md:mt-[19px] md:text-[24px] md:leading-[46px] md:tracking-normal md:text-[#111]">
              پافیکس برتر بر پایه این باور شکل گرفته است که یک کفش باکیفیت، حاصل تجربه، دقت و تعهد است. نزدیک به یک دهه است که با تکیه بر دانش فنی و استانداردهای دقیق تولید، محصولاتی با دوام، راحت و خوش‌طراحی ارائه می‌کنیم. با حفظ اصالت، کیفیت و اعتماد مشتریان، تجربه‌ای مطمئن از خرید کفش را رقم می‌زنیم.
            </p>
            <div data-reveal="up" style={{ "--d": "450ms" } as CSSProperties}>
            <Link
              href="/products"
              className="btn-shine group mt-[14px] flex h-8 w-fit items-center justify-center gap-2 rounded-full bg-[#315f9b] px-3 text-[14px] font-light text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#2a5288] hover:shadow-[0_12px_28px_-12px_rgba(49,95,155,0.9)] md:mr-auto md:mt-[22px] md:h-[40px] md:w-[166px] md:gap-[14px] md:px-0 md:font-normal"
            >
              مشاهده محصولات
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" strokeWidth={1.75} />
            </Link>
            </div>
          </div>
          <div data-reveal="clip" style={{ "--d": "150ms" } as CSSProperties} className="relative h-[280px] overflow-hidden rounded-[8px] md:h-auto md:aspect-[511/477] md:rounded-[16px]">
            <Image
              src="/about/hero.webp"
              alt="کنترل کیفیت کفش در کارخانه پافیکس برتر"
              fill
              sizes="(min-width: 1024px) 511px, 100vw"
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#eaf1fa] px-4 pb-8 pt-[26px] md:px-5 md:pb-[45px] md:pt-[33px] lg:h-[400px] lg:px-0">
        <div className="mx-auto max-w-[1076px] text-center">
          <h2 data-reveal="words" className="text-[24px] font-bold leading-8 text-black md:text-[30.5px] md:leading-[46px] md:text-[#111]">
            <SplitWords text="چرا ما؟" />
          </h2>
          <p data-reveal="up" style={{ "--d": "200ms" } as CSSProperties} className="mt-2 text-[16px] leading-6 text-black md:mt-[7px] md:text-[17.5px] md:leading-[28px] md:text-[#111]">همراه قدم‌های مطمئن شما هستیم.</p>
          <ul className="mx-auto mt-[18px] grid w-full max-w-[358px] grid-cols-[repeat(2,minmax(0,167px))] justify-center gap-x-6 gap-y-[18px] md:mt-[34px] md:w-auto md:max-w-none md:grid-cols-2 md:gap-5 lg:grid-cols-4 lg:gap-[66px]">
            {reasons.map((item, i) => (
              <li
                key={item.title}
                data-reveal="zoom"
                style={{ "--i": i, "--d": "250ms" } as CSSProperties}
                className={`group relative h-[140px] overflow-hidden rounded-[8px] bg-[#1a1410] text-white md:order-none md:h-[199px] md:rounded-[16px] ${item.mobileOrder}`}>
                <Image src={item.image} alt="" fill sizes="220px" className="object-cover transition duration-700 ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/50 transition-colors duration-500 group-hover:bg-[#184177]/70 md:bg-black/60" />
                <div className="absolute inset-x-3.5 top-1/2 -translate-y-1/2 text-center md:inset-x-2 md:top-[52px] md:translate-y-0">
                  <h3 className="text-[18px] font-medium leading-6 md:text-[25px] md:leading-[36px]">{item.title}</h3>
                  <p className="mt-1.5 text-[14px] font-light leading-6 text-white md:mt-[3px] md:text-[16px] md:font-normal md:leading-[24.5px] md:text-white/90">
                    {item.text[0]}
                    <br className="hidden md:block" />{" "}
                    {item.text[1]}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[1076px] px-4 pb-[42px] pt-[42px] md:px-5 md:pb-[73px] md:pt-[118px] lg:px-0">
        <div className="grid items-start gap-4 md:gap-10 lg:grid-cols-[1fr_526px] lg:gap-[97px]">
          <div className="text-right md:pt-[45px]">
            <h2 data-reveal="words" className="text-[24px] font-medium leading-8 text-black md:text-[28.5px] md:leading-[44px] md:text-[#111]">
              <SplitWords text="تعهد به مشتریان" />
            </h2>
            <p data-reveal="up" style={{ "--d": "200ms" } as CSSProperties} className="mt-[14px] max-w-[446.25px] text-justify text-[18px] font-light leading-8 text-black md:mt-[34px] md:font-normal md:leading-[31.7px] md:text-[#111]">
              رضایت مشتری برای ما تنها یک هدف نیست، بلکه اصلی است که در تمام مراحل فعالیت به آن پایبند هستیم. از انتخاب محصول تا پشتیبانی، تلاش می‌کنیم تجربه‌ای مطمئن، شفاف و رضایت‌بخش برای شما فراهم کنیم.
            </p>
            <OutlineButton />
          </div>
          <div data-reveal="clip" className="relative h-[294px] overflow-hidden rounded-[8px] md:h-auto md:aspect-[526/381] md:rounded-[16px]">
            <Image src="/about/delivery.webp" alt="ارسال محصولات پافیکس برتر" fill sizes="526px" className="object-cover" />
          </div>
        </div>

        <div className="mt-[42px] grid items-start gap-4 md:mt-[61px] md:gap-10 lg:grid-cols-[526px_1fr] lg:gap-[92px]">
          <div data-reveal="clip" className="relative order-last h-[294px] overflow-hidden rounded-[8px] md:aspect-[526/341] md:h-auto md:rounded-[16px] lg:order-none">
            <Image src="/about/production-line.webp" alt="خط تولید کفش پافیکس برتر" fill sizes="526px" className="object-cover" />
          </div>
          <div className="text-right md:pt-[23px]">
            <h2 data-reveal="words" className="text-[24px] font-medium leading-8 text-black md:text-[28.5px] md:leading-[44px] md:text-[#111]">
              <SplitWords text="تضمین کیفیت" />
            </h2>
            <p data-reveal="up" style={{ "--d": "200ms" } as CSSProperties} className="mt-[14px] text-justify text-[18px] font-light leading-8 text-black md:mt-[34px] md:font-normal md:leading-[31.9px] md:text-[#111]">
              تمام محصولات پافیکس برتر با دقت در انتخاب متریال و رعایت استانداردهای تولید ساخته می‌شوند. با تمرکز بر دوام، راحتی و کیفیت، تلاش می‌کنیم محصولی ارائه دهیم که با اطمینان انتخاب شود و رضایت شما را در هر قدم همراه داشته باشد.
            </p>
            <OutlineButton />
          </div>
        </div>
      </section>

      <div className="flex justify-center overflow-hidden bg-[#182f4e] text-[#F0F1F2] lg:block">
        <ul className="flex h-[53px] w-max shrink-0 items-center gap-7 text-[12px] font-medium lg:mx-auto lg:w-auto lg:max-w-[1094px] lg:justify-between lg:font-normal">
          {guarantees.map((item, i) => (
            <li
              key={item}
              data-reveal="up"
              style={{ "--i": i } as CSSProperties}
              className="flex items-center gap-[8px] whitespace-nowrap"
            >
              <SquareCheck className="h-[14px] w-[14px]" strokeWidth={1.75} />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <ContactInfo className="pb-[79px] pt-[76px] md:pb-[95px] md:pt-[104px]" />
      <SocialFollow />
      <FaqSection className="pb-[55px] pt-[106px] md:pb-[69px] md:pt-[58px]" />
    </>
  );
}
