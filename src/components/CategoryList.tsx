import Link from "next/link";
import { getCategories } from "@/lib/catalog";
import SafeImage from "./SafeImage";
import { ChevronRightIcon } from "./Icons";
import { headers } from "next/headers";
import { localizeCategories } from "@/i18n/catalog";

export default function CategoryList() {
  const locale = headers().get("x-arngren-locale") === "en" ? "en" : "nb";
  const categories = localizeCategories(getCategories(), locale);
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-8">
      {/* swipeable row on small screens, even grid on large ones */}
      <div className="scrollbar-hide -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0 lg:grid lg:grid-cols-7 lg:overflow-visible lg:pb-0">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/list?cat=${category.slug}`}
            className="group relative flex h-36 w-40 shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-line bg-sand p-3 shadow-card sm:w-44 lg:w-auto"
          >
            <div className="relative h-20">
              <SafeImage src={category.image} alt="" fill sizes="200px" className="object-contain transition-transform group-hover:scale-105" fallbackLabel={category.name} />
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
