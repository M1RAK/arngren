"use client";
import Image from "next/image";
import { useState } from "react";
import type { ProductImage as ProductImageType } from "@/types/catalog";
export default function ProductImages({ items }: { items: ProductImageType[] }) {
  const [index,setIndex]=useState(0);
  const selected=items[index] || items[0];
  return <div>{selected && <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#f3f1ed]"><Image src={selected.src} alt={selected.alt} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-8"/></div>}
    {items.length>1 && <div className="mt-4 flex gap-3">{items.map((item,i)=><button type="button" key={item.src+i} onClick={()=>setIndex(i)} className={`relative h-20 w-20 overflow-hidden rounded-lg bg-[#f3f1ed] ${index===i?"ring-2 ring-orange-600":""}`}><Image src={item.src} alt={item.alt} fill className="object-contain p-2"/></button>)}</div>}
  </div>;
}
