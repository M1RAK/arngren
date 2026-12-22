"use client";
import Link from "next/link";
import { useState } from "react";
import SafeImage from "./SafeImage";
import { ArrowRightIcon } from "./Icons";
import { useT } from "@/i18n/LocaleProvider";

export type HeroSlide = {
  title: string;
  copy: string;
  cta: string;
  href: string;
  images: { src: string; alt: string }[];
};

export default function Slider({ slides }: { slides: HeroSlide[] }) {
  const t = useT();
  const [current, setCurrent] = useState(0);
  const slide = slides[current];
  const title = current === 0 ? t("popularTitle") : current === 1 ? t("electricFreedom") : t("kidsCars");
  const copy = current === 0 ? t("popularCopy") : current === 1 ? t("electricCopy") : t("kidsCopy");
  const cta = current === 0 ? t("explore") : current === 1 ? t("shopElectric") : t("shopKids");
  return (
    <section aria-roledescription="carousel" className="relative overflow-hidden bg-gradient-to-br from-[#f6eee5] via-[#efe4d7] to-[#e2d5c5]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-14 pt-8 md:px-8 lg:min-h-[430px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12 lg:py-12">
        <div className="relative z-10">
          <h1 className="text-balance text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-4 max-w-md text-base text-ink/75 sm:text-lg">{copy}</p>
          <Link href={slide.href} className="mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-brand-dark">
            {cta} <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid h-[250px] grid-cols-3 grid-rows-2 gap-3 sm:h-[330px] lg:h-[350px]">
          {slide.images.slice(0, 3).map((img, i) => (
            <div key={img.src} className={`relative overflow-hidden rounded-2xl bg-white shadow-card ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
              <SafeImage
                src={img.src}
                alt={img.alt}
                fill
                priority={current === 0}
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-contain p-3"
                fallbackLabel={img.alt}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-3 left-4 flex md:left-[max(2rem,calc((100%-80rem)/2+2rem))]" role="tablist" aria-label={t("chooseSlide")}>
        {slides.map((item, index) => (
          <button
            key={item.title}
            role="tab"
            aria-selected={current === index}
            aria-label={`${t("showSlide")} ${index + 1}`}
            onClick={() => setCurrent(index)}
            className="p-2"
          >
            <span className={`block h-2.5 rounded-full transition-all ${current === index ? "w-6 bg-ink" : "w-2.5 bg-ink/30"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
