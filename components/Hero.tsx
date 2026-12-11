"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type CSSProperties } from "react";
import SplitWords from "./SplitWords";

type Slide = {
  image: string;
  /** Portrait art-directed crop (680x882) served below md: the whole shoe, centered. */
  mobileImage: string;
  /** Tablet (md) object-position keeping the whole shoe in frame. */
  mdPosition: string;
  alt: string;
  title: string;
  /** Lines of the subtitle; each entry renders on its own line on desktop. */
  subtitle?: string[];
  variant: "feature" | "centerLeft" | "centerRight";
  /** Desktop (lg) overrides for centered variants: content box position and button gap. */
  lg?: { box: string; button: string };
};

const slides: Slide[] = [
  {
    image: "/hero/ecco.webp",
    mobileImage: "/hero/ecco-mobile.webp",
    mdPosition: "75% center",
    alt: "کفش چرمی مشکی پافیکس برتر",
    title: "برای سال ها، نه برای یک فصل",
    variant: "feature",
  },
  {
    image: "/hero/nike-sb.webp",
    mobileImage: "/hero/nike-sb-mobile.webp",
    mdPosition: "85% center",
    alt: "کفش نایک اس بی پافیکس برتر",
    title: "اصالت، امضای ما",
    subtitle: ["هر محصول، بازتاب تعهد ما به کیفیت است."],
    variant: "centerLeft",
  },
  {
    image: "/hero/alo.webp",
    mobileImage: "/hero/alo-mobile.webp",
    mdPosition: "20% center",
    alt: "کفش لژدار alo پافیکس برتر",
    title: "کیفیت، اتفاقی نیست",
    subtitle: ["هر انتخاب، نتیجه‌ی دقت در جزئیاتی‌ست که", "برای ما اهمیت دارند."],
    variant: "centerRight",
  },
  {
    image: "/hero/nike-v2k.webp",
    mobileImage: "/hero/nike-v2k-mobile.webp",
    mdPosition: "80% center",
    alt: "کفش اسپرت نقره‌ای پافیکس برتر",
    title: "زیبایی در جزئیات",
    subtitle: ["ترکیبی از طراحی دقیق و جزئیاتی که تفاوت را", "رقم می‌زنند."],
    variant: "centerLeft",
    lg: { box: "lg:left-[120px] lg:top-[212px]", button: "md:mt-[48px]" },
  },
];

const INTERVAL = 6000;

export default function Hero() {
  const [active, setSlide] = useState(0);
  // Only the very first slide waits for the intro splash.
  const [booted, setBooted] = useState(false);
  const setActive: typeof setSlide = (value) => {
    setBooted(true);
    setSlide(value);
  };
  // Autoplay is driven by the progress bar's CSS animation (paused on hover),
  // so the bar and the slide change can never drift apart.
  const next = () => setActive((c) => (c + 1) % slides.length);

  return (
    <section
      className={`hero ${booted ? "[--intro:0ms]" : ""} relative mx-4 mt-[78px] h-[441px] overflow-hidden rounded-[14px] bg-[#2d2c2b] md:mx-0 md:mt-0 md:h-[560px] md:rounded-none lg:h-[754px]`}
      style={{ "--interval": `${INTERVAL}ms` } as CSSProperties}
      aria-roledescription="carousel"
      aria-label="بنر اصلی"
    >
      {slides.map((slide, index) => (
        <div
          key={slide.image}
          className={`hero-slide absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === active ? "is-active opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-hidden={index !== active}
        >
          <picture className="absolute inset-0">
            <source media="(max-width: 767px)" srcSet={slide.mobileImage} />
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              sizes="100vw"
              quality={90}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              style={{ "--md-pos": slide.mdPosition } as CSSProperties}
              className="hero-image object-cover object-bottom md:object-[var(--md-pos)] lg:object-center"
            />
          </picture>

          <div className="relative mx-auto h-full max-w-[1440px]">
            {slide.variant === "feature" ? <Callouts /> : null}
            <SlideContent slide={slide} isFirst={index === 0} focusable={index === active} />
          </div>
        </div>
      ))}

      <div className="hero-controls absolute bottom-3 left-2 z-10 flex items-center gap-2 md:bottom-[34px] md:left-[72px] md:gap-[26px] min-[1440px]:left-[calc(50%-648px)]">
        <button
          type="button"
          aria-label="اسلاید قبلی"
          onClick={() => setActive((c) => (c - 1 + slides.length) % slides.length)}
          className="grid size-7 place-items-center rounded-full border border-[rgba(10,112,247,0.09)] bg-[rgba(151,201,219,0.45)] text-white backdrop-blur-sm transition duration-300 hover:scale-110 hover:bg-[rgba(151,201,219,0.65)] active:scale-95 md:size-12"
        >
          <ChevronRight className="size-4 md:size-6" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          aria-label="اسلاید بعدی"
          onClick={next}
          className="grid size-7 place-items-center text-[#C5BFBF] transition duration-300 hover:-translate-x-1 hover:text-white active:scale-95 md:size-12"
        >
          <ChevronLeft className="size-4 md:size-6" strokeWidth={1.5} />
        </button>
        <div dir="rtl" className="flex items-center gap-1.5 md:gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              aria-label={`اسلاید ${index + 1}`}
              aria-current={index === active}
              onClick={() => setActive(index)}
              className={`relative h-[3px] overflow-hidden rounded-full bg-white/30 transition-[width] duration-500 ease-out md:h-1 ${
                index === active ? "w-8 md:w-14" : "w-3 hover:bg-white/60 md:w-5"
              }`}
            >
              {index === active ? (
                <span
                  key={active}
                  onAnimationEnd={next}
                  className="hero-progress absolute inset-0 origin-right rounded-full bg-white"
                />
              ) : null}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function SlideContent({
  slide,
  isFirst,
  focusable,
}: {
  slide: Slide;
  isFirst: boolean;
  focusable: boolean;
}) {
  const Heading = isFirst ? "h1" : "h2";
  const button = (
    <Link
      href="/products"
      tabIndex={focusable ? 0 : -1}
      className="btn-shine group flex h-[37px] w-[141px] items-center justify-center gap-2 rounded-full bg-[#315f9b] text-[14px] font-light text-white shadow-[0_10px_30px_-10px_rgba(49,95,155,0.8)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#2a5288] hover:shadow-[0_16px_40px_-12px_rgba(49,95,155,0.9)] active:translate-y-0 md:h-[56px] md:w-[188px] md:gap-[16px] md:text-[16px]"
    >
      مشاهده محصول
      <ArrowLeft className="size-[18px] transition-transform duration-300 group-hover:-translate-x-1" strokeWidth={1.75} />
    </Link>
  );

  if (slide.variant === "feature") {
    return (
      <div className="absolute left-2 top-[49px] text-right text-[#F0F1F2] md:inset-x-5 md:left-auto md:top-[170px] md:text-white lg:inset-x-auto lg:left-[179px] lg:top-[246px] lg:w-[514px]">
        <Heading className="text-[18px] font-semibold leading-[26px] tracking-[0.1px] md:text-[30px] md:font-medium md:leading-[56px] lg:text-[42.5px]">
          <SplitWords text={slide.title} wordClassName="hero-word" />
        </Heading>
        <div className="hero-rise mt-[23px] flex justify-end md:mt-[76px]" style={{ "--d": "750ms" } as CSSProperties}>
          {button}
        </div>
      </div>
    );
  }

  const left = slide.variant === "centerLeft";
  return (
    <div
      className={`absolute inset-x-3 top-[40px] flex flex-col items-center text-center md:inset-x-5 md:top-[150px] lg:inset-x-auto lg:w-[600px] ${
        left ? "text-white" : "text-[#111]"
      } ${slide.lg?.box ?? (left ? "lg:left-[100px] lg:top-[219px]" : "lg:left-[787px] lg:top-[205px]")}`}
    >
      <Heading className="text-[22px] font-bold leading-[34px] md:text-[34px] md:leading-[70px] lg:text-[50px]">
        <SplitWords text={slide.title} wordClassName="hero-word" />
      </Heading>
      <p
        style={{ "--d": "650ms" } as CSSProperties}
        className={`hero-rise mt-2 text-[14px] font-light leading-6 md:text-[20px] md:leading-[41px] lg:text-[32px] ${
          left ? "md:mt-[18px]" : "md:mt-[24.5px]"
        }`}
      >
        {slide.subtitle?.map((line, i) => (
          <span key={line}>
            {i > 0 ? <br className="hidden lg:block" /> : null}
            {i > 0 ? " " : null}
            {line}
          </span>
        ))}
      </p>
      <div
        style={{ "--d": "850ms" } as CSSProperties}
        className={`hero-rise mt-5 ${slide.lg?.button ?? (left ? "md:mt-[44px]" : "md:mt-[46.5px]")}`}
      >
        {button}
      </div>
    </div>
  );
}

/** Feature annotations pointing at the shoe on the first slide. */
function Callouts() {
  return (
    <>
      <MobileCallouts />
      <DesktopCallouts />
    </>
  );
}

function MobileCallouts() {
  // Positions are in % of the 340x441 mobile crop; this layer mirrors that crop's
  // object-cover / bottom box so the lines stay on the shoe at any phone width.
  return (
    <div
      aria-hidden="true"
      className="absolute bottom-0 left-1/2 aspect-[340/441] w-full min-w-[340px] -translate-x-1/2 text-[14px] font-light leading-[18px] tracking-[0.1px] text-[#F0F1F2] md:hidden"
    >
      <span className="hero-rise absolute right-[11.8%] top-[38.1%]" style={d(1000)}>رویه تمام چرم صادراتی</span>
      <span className="hero-draw-y absolute left-[85.3%] top-[42.6%] h-[25.4%] w-px origin-top bg-[#C5BFBF]" style={d(700)} />
      <span className="hero-draw-x absolute left-[73.5%] top-[68%] h-px w-[11.8%] origin-right bg-[#C5BFBF]" style={d(950)} />
      <span className="hero-pop absolute left-[calc(73.5%-2.5px)] top-[calc(68%-2px)] size-[5px] rounded-full bg-[#C5BFBF]" style={d(1200)} />

      <span className="hero-pop absolute left-[calc(82.6%-2.5px)] top-[calc(84.4%-2.5px)] size-[5px] rounded-full bg-[#C5BFBF]" style={d(1000)} />
      <span className="hero-draw-y absolute left-[82.6%] top-[84.4%] h-[7.3%] w-px origin-top bg-[#C5BFBF]" style={d(1150)} />
      <span className="hero-rise absolute right-[11.8%] top-[92%]" style={d(1300)}>زیره پیو پی وی سی</span>
    </div>
  );
}

function DesktopCallouts() {
  return (
    <div aria-hidden="true" className="hidden text-[18px] font-light leading-[28px] text-white lg:block">
      <span className="hero-rise absolute right-[149px] top-[254px]" style={d(1500)}>رویه تمام چرم صادراتی</span>
      <span className="hero-pop absolute left-[1286px] top-[285px] h-[6px] w-[6px] rounded-full bg-[#7d7c7a]" style={d(700)} />
      <span className="hero-draw-y absolute left-[1288px] top-[289px] h-[36px] w-[2px] origin-top bg-[#7d7c7a]" style={d(900)} />
      <span className="hero-draw-x absolute left-[1008px] top-[323px] h-[2px] w-[282px] origin-right bg-[#7d7c7a]" style={d(1250)} />

      <span className="hero-rise absolute left-[297px] top-[622px]" style={d(1800)}>زیره پیو پی وی سی</span>
      <span className="hero-pop absolute left-[446px] top-[633px] h-[6px] w-[6px] rounded-full bg-[#7d7c7a]" style={d(1000)} />
      <span className="hero-draw-y absolute left-[448px] top-[637px] h-[37px] w-[2px] origin-top bg-[#7d7c7a]" style={d(1200)} />
      <span className="hero-draw-x absolute left-[448px] top-[672px] h-[2px] w-[328px] origin-left bg-[#7d7c7a]" style={d(1550)} />
    </div>
  );
}

/** Animation delay for a hero element, in ms. */
function d(ms: number) {
  return { "--d": `${ms}ms` } as CSSProperties;
}
