"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon } from "./Icons";

const slides = [
  { title: "Discover something different.", copy: "Electronics, vehicles, tools and more – all in one place.", cta: "Explore products", href: "/list", image: "/product.png" },
  { title: "Electric freedom.", copy: "Scooters, bikes and clever ways to get around.", cta: "Shop electric vehicles", href: "/list?cat=electric-vehicles", image: "/product.png" },
  { title: "Tools for the job.", copy: "Workshop essentials and equipment worth discovering.", cta: "Shop tools", href: "/list?cat=tools-workshop", image: "/product.png" },
];

export default function Slider() {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#f1e9df] via-[#e4dbd0] to-[#cfc6bb]">
      <div className="mx-auto grid min-h-[340px] max-w-7xl items-center gap-4 px-4 py-10 md:min-h-[420px] md:grid-cols-2 md:px-8">
        <div className="relative z-10">
          <h1 className="max-w-xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">{slide.title}</h1>
          <p className="mt-5 max-w-sm text-lg leading-snug text-ink/80">{slide.copy}</p>
          <Link href={slide.href} className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-brand-dark">
            {slide.cta} <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="relative mx-auto hidden aspect-[4/3] w-full max-w-xl md:block">
          <Image src={slide.image} alt="" fill priority className="object-contain" />
        </div>
      </div>
      <div className="absolute bottom-4 left-4 flex gap-2 md:left-[max(2rem,calc((100%-80rem)/2+2rem))]">
        {slides.map((item, index) => (
          <button
            key={item.title}
            aria-label={`Show slide ${index + 1}`}
            onClick={() => setCurrent(index)}
            className={`h-2.5 w-2.5 rounded-full ${current === index ? "bg-ink" : "bg-white/80"}`}
          />
        ))}
      </div>
    </section>
  );
}
