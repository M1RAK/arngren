import Image from "next/image";
import Link from "next/link";
import { getCategories } from "@/lib/catalog";
export default function CategoryList() {
  return <div className="overflow-x-auto px-4 pb-3 scrollbar-hide"><div className="mx-auto flex max-w-7xl gap-4 md:px-4">{getCategories().map((category) => <Link href={`/list?cat=${category.slug}`} key={category.id} className="group w-48 shrink-0"><div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#f3f1ed]"><Image src={category.image} alt="" fill className="object-cover transition-transform group-hover:scale-105"/></div><h3 className="mt-3 font-semibold">{category.name}</h3><p className="text-xs text-gray-500">{category.productCount} items</p></Link>)}</div></div>;
}
