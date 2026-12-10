const benefits = [
  "بیش از ۱۰ سال اعتبار",
  "ارسال به سراسر ایران",
  "ضمانت ۶ ماهه",
  "رضایت هزاران مشتری",
  "تضمین اصالت کالا",
  "پشتیبانی سریع",
  "تضمین کیفیت ساخت",
];

/** Endless right-to-left ticker of store guarantees. */
export default function BenefitsMarquee() {
  return (
    <section aria-label="مزایای خرید" data-reveal="fade" className="overflow-hidden bg-white pb-[48px] pt-[31px] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] md:py-0">
      <div className="flex h-5 w-max md:h-[88px] animate-[marquee_40s_linear_infinite] items-center hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center gap-[18px] pl-[18px] text-[14px] font-medium leading-5 tracking-[0.1px] text-black md:gap-[97px] md:pl-[97px] md:text-[16px] md:leading-[24px] md:tracking-normal md:text-[#40444d]"
          >
            {benefits.map((item) => (
              <li key={item} className="flex items-center gap-[18px] whitespace-nowrap before:size-1.5 before:rounded-full before:bg-[#3d77c2]/60 before:content-[''] md:gap-[97px]">
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
