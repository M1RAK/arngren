import CategoryList from "@/components/CategoryList";
import ProductList from "@/components/ProductList";
import Slider from "@/components/Slider";
import { getFeaturedProducts, queryProducts } from "@/lib/catalog";

export default function HomePage() {
  return (
    <main>
      <Slider />
      <section className="mx-auto mt-20 max-w-7xl px-4 md:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div><p className="text-sm font-semibold uppercase tracking-[.2em] text-orange-600">Worth a closer look</p><h1 className="mt-2 text-3xl font-bold">Featured finds</h1></div>
          <a href="/list" className="text-sm font-semibold underline underline-offset-4">Explore everything</a>
        </div>
        <ProductList products={getFeaturedProducts(4)} />
      </section>
      <section className="mt-24">
        <div className="mx-auto mb-8 max-w-7xl px-4 md:px-8"><p className="text-sm font-semibold uppercase tracking-[.2em] text-orange-600">Browse the collection</p><h2 className="mt-2 text-3xl font-bold">A category for every curiosity</h2></div>
        <CategoryList />
      </section>
      <section className="mx-auto mt-24 max-w-7xl px-4 md:px-8">
        <div className="mb-8"><p className="text-sm font-semibold uppercase tracking-[.2em] text-orange-600">Curious finds</p><h2 className="mt-2 text-3xl font-bold">A few more discoveries</h2></div>
        <ProductList products={queryProducts({ sort: "price-asc", pageSize: 4 }).items} />
      </section>
    </main>
  );
}
