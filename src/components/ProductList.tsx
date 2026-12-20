import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/catalog";
import { formatMoney } from "@/lib/money";

export default function ProductList({ products }: { products: Product[] }) {
  if (!products.length) return <div className="rounded-xl border border-dashed p-12 text-center text-gray-500">No products match those filters. Try widening your search.</div>;
  return <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
    {products.map((product) => <article key={product.id} className="group min-w-0">
      <Link href={`/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-[#f3f1ed]">
          <Image src={product.images[0]?.src || "/product.png"} alt={product.images[0]?.alt || product.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-contain p-5 transition-transform duration-300 group-hover:scale-105"/>
          {product.newArrival && <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider">New</span>}
        </div>
        <div className="mt-3 flex items-start justify-between gap-2"><h2 className="font-semibold leading-snug group-hover:text-orange-700">{product.name}</h2><span className="shrink-0 text-sm font-bold">{formatMoney(product.priceMinor, product.currency)}</span></div>
        <p className="mt-1 text-xs text-gray-500">{product.availability === "in_stock" ? "In stock" : product.availability === "low_stock" ? "Low stock" : product.availability === "preorder" ? "Preorder" : product.availability === "unverified" ? "Check availability" : "Sold out"}</p>
      </Link>
    </article>)}
  </div>;
}
