import Link from "next/link";
import { Suspense } from "react";
import CategoryList from "@/components/CategoryList";
import FilterSidebar from "@/components/FilterSidebar";
import ProductList from "@/components/ProductList";
import Slider from "@/components/Slider";
import TrustBar from "@/components/TrustBar";
import { ArrowRightIcon } from "@/components/Icons";
import { getCategories, getFeaturedProducts } from "@/lib/catalog";

export default function HomePage() {
  const categories = getCategories();
  return (
    <main>
      <Slider />
      <div className="mt-4">
        <CategoryList />
      </div>
      <section className="mx-auto mt-10 grid max-w-7xl gap-8 px-4 md:px-8 lg:grid-cols-[220px_1fr]">
        <div className="hidden lg:block">
          <Suspense fallback={null}>
            <FilterSidebar categories={categories} />
          </Suspense>
        </div>
        <div>
          <div className="mb-5 flex items-end justify-between">
            <h2 className="text-2xl font-extrabold">Popular right now</h2>
            <Link href="/list" className="flex items-center gap-1 text-sm font-medium text-brand underline underline-offset-4">
              See all products <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <ProductList products={getFeaturedProducts(4)} />
        </div>
      </section>
      <TrustBar />
    </main>
  );
}
