import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Clock3, Headphones, MapPin, Phone } from "lucide-react";
import SocialFollow from "@/components/SocialFollow";
import SplitWords from "@/components/SplitWords";
import type { CSSProperties } from "react";
import FactoryMap from "@/components/FactoryMap";
import { PHONE, PHONE_FA, external, social } from "@/lib/contact";

const description =
  "راه‌های ارتباط با کارخانه پافیکس برتر: شماره تماس، ساعت پاسخگویی (همه روزه ۱۰ الی ۲۱)، پشتیبانی آنلاین در روبیکا و آدرس کارخانه در شهر گلستان، بهارستان تهران.";

export const metadata: Metadata = {
  title: "ارتباط با ما",
  description,
  alternates: { canonical: "/contact/" },
  openGraph: { title: "ارتباط با کارخانه پافیکس برتر", description, url: "/contact/" },
};


const items = [
  {
    title: "شماره تماس",
    icon: Phone,
    body: (
      <>
        <a href={`tel:${PHONE}`} className="block transition hover:text-[#1c5df7]">{PHONE_FA}</a>
      </>
    ),
    bodyClass: "md:text-[19px] md:leading-[33px]",
  },
  { title: "ساعت پاسخگویی", icon: Clock3, body: "همه روزه ۱۰ الی ۲۱", bodyClass: "md:text-[18.5px] md:leading-[33px]" },
  { title: "پشتیبانی آنلاین", icon: Headphones, body: (
      <a href={social.rubika.href} {...external} className="transition hover:text-[#1c5df7]">
        ارتباط مستقیم در روبیکا{" "}
        <span dir="ltr" className="text-[#184177]">{social.rubika.handle}</span>
      </a>
    ), bodyClass: "md:text-[18.5px] md:leading-[33px]" },
  {
    title: "آدرس کارخانه",
    icon: MapPin,
    body: (
      <>
        تهران، شهرستان بهارستان، شهر گلستان
        <br />
        فلکه دوم خیابان داریوش سلمانی بهارستان ۴ پلاک ۱۰۰
      </>
    ),
    bodyClass: "md:text-[18px] md:leading-[35px]",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="mx-auto max-w-[1076px] px-4 pb-[47px] pt-[77px] md:px-5 md:pb-[149px] md:pt-[123px] lg:px-0">
        <nav aria-label="مسیر صفحه" data-reveal="fade" className="lg:pr-[3px]">
          <ol className="flex items-center gap-1.5 text-[14px] font-light leading-5 text-[#6a727f] md:gap-[9px] md:text-[16.5px] md:leading-[24px]">
            <li>
              <Link href="/" className="transition hover:text-[#184177]">خانه</Link>
            </li>
            <li aria-hidden="true">
              <ChevronLeft className="h-4 w-4 text-[#333]" strokeWidth={2} />
            </li>
            <li>
              <span aria-current="page" className="font-medium text-[#184177] underline decoration-1 underline-offset-[7px]">
                ارتباط با ما
              </span>
            </li>
          </ol>
        </nav>

        <div className="mt-[23px] grid items-start gap-[34px] md:mt-[55.5px] md:gap-12 lg:grid-cols-[1fr_526px] lg:gap-[133px]">
          <div className="min-w-0 text-right">
            <h1 className="text-[24px] font-medium leading-8 tracking-[0.15px] text-black md:-mt-[8px] md:text-[33px] md:leading-[50px] md:tracking-normal md:text-[#111]" data-reveal="words">
              <SplitWords text="ارتباط با کارخانه" />
            </h1>
            <dl className="mt-[14px] divide-y divide-[#e9ebf0] md:mt-[32px]">
              {items.map(({ title, icon: Icon, body, bodyClass }, i) => (
                <div
                  key={title}
                  data-reveal="right"
                  style={{ "--i": i + 1 } as CSSProperties}
                  className={`group mx-auto w-[338px] max-w-full md:w-auto ${i === 0 ? "pb-2 md:pb-[9.5px]" : "pb-2 pt-3 md:pb-[9.5px] md:pt-[10.5px]"}`}>
                  <dt className="-mr-2.5 flex items-center gap-2 text-[18px] leading-[33px] text-black md:mr-0 md:gap-[10px] md:text-[24px] md:leading-[38px] md:text-[#111]">
                    <Icon className="h-[22px] w-[22px] shrink-0 transition duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-12 group-hover:scale-125 group-hover:text-[#1c5df7]" strokeWidth={1.5} />
                    {title}
                  </dt>
                  <dd className={`mt-1.5 pr-[8px] text-[16px] font-light leading-6 text-[#40444D] md:text-[#3d3d3d] ${bodyClass}`}>{body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-reveal="left" style={{ "--d": "200ms" } as CSSProperties} className="relative isolate z-0 h-[296px] overflow-hidden rounded-[4px] bg-[#eceef1] md:h-auto md:aspect-[523/526] md:rounded-[16px]">
            <FactoryMap zoom={17} />
          </div>
        </div>
      </section>
      <SocialFollow />
      <div aria-hidden="true" className="h-[59px] md:h-[163px]" />
    </>
  );
}
