import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { external, social } from "@/lib/contact";
import type { CSSProperties } from "react";
import SplitWords from "./SplitWords";

const channels = [
  { ...social.rubika, text: "اخبار برند پیشنهادهای ویژه" },
  { ...social.telegram, text: "اطلاع‌رسانی موجودی جدید" },
  { ...social.whatsapp, text: "ارتباط نزدیک تر با پشتیبانی" },
  { ...social.instagram, text: "معرفی دقیق تری از مدل‌ها" },
];

export default function SocialFollow() {
  return (
    <section className="bg-[#d6e3f4] px-4 pb-[18px] pt-[42px] md:px-5 md:pb-[100px] md:pt-[78px] lg:px-0">
      <div className="mx-auto max-w-[1075px] text-center">
        <h2 data-reveal="words" className="text-[18px] font-medium leading-5 tracking-[0.1px] text-black md:text-[24px] md:leading-[38px] md:tracking-normal md:text-[#111]">
          <SplitWords text="همیشه یک قدم جلوتر باشید" />
        </h2>
        <p data-reveal="up" style={{ "--d": "250ms" } as CSSProperties} className="mt-[14px] text-[14px] font-light leading-[22px] tracking-[0.1px] text-black md:mt-[8px] md:text-[18px] md:leading-[28px] md:tracking-normal md:text-[#111]">
          جدیدترین محصولات، پیشنهادهای استایل و تخفیف‌های ویژه را از طریق شبکه‌های اجتماعی دنبال کنید.
        </p>
        <ul className="mt-6 flex flex-col-reverse items-center gap-4 md:mt-[45px] md:grid md:items-stretch md:grid-cols-2 md:justify-normal md:gap-[28.6px] lg:grid-cols-4">
          {channels.map((channel, i) => (
            <li
              key={channel.name}
              data-reveal="zoom"
              style={{ "--i": i, "--d": "200ms" } as CSSProperties}
              className="w-[262px] md:w-auto"
            >
              <a
                href={channel.href}
                {...external}
                aria-label={`${channel.name} پافیکس برتر`}
                className="group flex h-[119px] flex-col justify-center gap-2 rounded-[14px] bg-white pl-[18px] pr-[22px] text-right shadow-[0px_1px_3px_rgba(135,135,135,0.16)] transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:gap-[6px] md:rounded-[16px] md:pl-[24px] md:pr-[25px] md:shadow-none hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-16px_rgba(23,70,126,0.35)]"
              >
                <span className="flex items-center gap-2 text-[16px] leading-5 tracking-[0.1px] text-black md:gap-[9px] md:text-[18px] md:font-medium md:leading-[30px] md:tracking-normal md:text-[#111]">
                  <Image src={channel.icon} alt="" width={32} height={32} className="h-8 w-8 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-12 group-hover:scale-115" />
                  {channel.name}
                </span>
                <span className="flex items-center justify-between text-[16px] font-light leading-6 tracking-[0.1px] text-[#30333A] md:font-normal md:leading-[26px] md:tracking-normal md:text-[#555]">
                  {channel.text}
                  <ArrowLeft className="size-6 shrink-0 text-[#111] transition duration-300 group-hover:-translate-x-1.5 group-hover:text-[#1c5df7] md:size-[18px]" strokeWidth={1.5} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
