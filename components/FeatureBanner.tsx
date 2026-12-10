import type { CSSProperties } from "react";
import CountUp from "./CountUp";
import SplitWords from "./SplitWords";

const stats = [
  { prefix: "+", value: 10000, label: "فروش موفق" },
  { prefix: "+", value: 500, label: "تنوع محصولات" },
  { prefix: "+", value: 20000, label: "مشتریان وفادار" },
  { prefix: "+", value: 10, label: "سال تجربه در صنعت کفش" },
  { value: 98, suffix: "٪", label: "رضایت مشتریان" },
];

export default function FeatureBanner() {
  return (
    <section className="relative isolate h-[235px] overflow-hidden bg-[#184177] px-6 py-10 text-white md:h-auto md:px-5 md:pb-[70px] md:pt-[72px] lg:h-[352px] lg:pb-0">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <span className="glow -right-[10%] -top-[40%] size-[420px] bg-[#3d77c2]/50" />
        <span className="glow -bottom-[50%] left-[5%] size-[480px] bg-[#97c9db]/25" style={{ animationDelay: "-6s" }} />
        <span className="glow left-[40%] top-[10%] size-[260px] bg-[#1c5df7]/30" style={{ animationDelay: "-3s", animationDuration: "18s" }} />
      </div>
      <div className="mx-auto max-w-[1296px] text-center">
        <p
          data-reveal="words"
          className="mx-auto max-w-[341px] text-[18px] font-medium leading-8 tracking-[0.15px] md:max-w-[840px] md:text-[24px] md:font-normal md:leading-[44.6px] md:tracking-normal lg:text-[32.5px]"
        >
          <SplitWords text="ترکیبی عالی از ظرافت و راحتی که گامی مطمئن در مسیر موفقیت ایجاد می کند." />
        </p>
        <div className="mt-10 flex justify-center md:mt-0 md:block">
        <ul className="flex w-max shrink-0 flex-nowrap items-center justify-center gap-5 whitespace-nowrap text-[14px] leading-6 tracking-[0.15px] [mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.2)_8%,rgba(0,0,0,0.5)_30%,#000_42%,#000_58%,rgba(0,0,0,0.5)_70%,rgba(0,0,0,0.2)_92%,transparent_100%)] md:mt-[76px] md:w-auto md:flex-wrap md:gap-x-[62px] md:gap-y-4 md:text-[21px] md:font-light md:leading-[30px] md:tracking-normal md:[mask-image:none] lg:flex-nowrap lg:[mask-image:linear-gradient(90deg,rgba(0,0,0,0.25)_0%,rgba(0,0,0,0.55)_25%,#000_45%,#000_55%,rgba(0,0,0,0.55)_75%,rgba(0,0,0,0.25)_100%)]">
          {stats.map((stat, i) => (
            <li key={stat.label} data-reveal="up" style={{ "--i": i, "--d": "300ms" } as CSSProperties}>
              {stat.prefix}
              <CountUp value={stat.value} />
              {stat.suffix} {stat.label}
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}
