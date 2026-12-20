import Image from "next/image";
import Link from "next/link";
import { getCategories } from "@/lib/catalog";
import { ChevronRightIcon } from "./Icons";

export default function CategoryList() {
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-8">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {getCategories().map((category) => (
          <Link
            key={category.id}
            href={`/list?cat=${category.slug}`}
            className="group relative flex h-36 flex-col justify-between overflow-hidden rounded-2xl border border-line bg-sand p-3 shadow-card"
          >
            <div className="relative h-20">
              <Image src={category.image} alt="" fill sizes="200px" className="object-contain transition-transform group-hover:scale-105" />
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold leading-tight">{category.name}</span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                <ChevronRightIcon className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
