"use client";
import SafeImage from "@/components/SafeImage";
import { useState } from "react";
import type { ProductImage as ProductImageType } from "@/types/catalog";

export default function ProductImages({ items }: { items: ProductImageType[] }) {
  const [index, setIndex] = useState(0);
  const selected = items[index] || items[0];
  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      {items.length > 1 && (
        <div className="flex gap-3 md:flex-col">
          {items.map((item, i) => (
            <button
              type="button"
              key={item.src + i}
              aria-label={`Show image ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`relative h-16 w-16 overflow-hidden rounded-xl border bg-white ${index === i ? "border-brand ring-2 ring-brand/30" : "border-line"}`}
            >
              <SafeImage src={item.src} alt={item.alt} fill className="object-contain p-2" />
            </button>
          ))}
        </div>
      )}
      {selected && (
        <div className="relative aspect-square flex-1 overflow-hidden rounded-3xl bg-sand">
          <SafeImage src={selected.src} alt={selected.alt} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-8" />
        </div>
      )}
    </div>
  );
}
