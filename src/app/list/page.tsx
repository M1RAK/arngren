import Filter from "@/components/Filter";
import ProductList from "@/components/ProductList";
import { getCategories, queryProducts } from "@/lib/catalog";

type Search = { cat?: string; name?: string; min?: string; max?: string; sort?: string; page?: string };
export default function ListPage({ searchParams }: { searchParams: Search }) {
  const categories = getCategories();
  const category = categories.find((item) => item.slug === searchParams.cat);
  const page = queryProducts({
    category: category?.id,
    search: searchParams.name,
    minPrice: searchParams.min && Number.isFinite(Number(searchParams.min)) ? Number(searchParams.min) * 100 : undefined,
    maxPrice: searchParams.max && Number.isFinite(Number(searchParams.max)) ? Number(searchParams.max) * 100 : undefined,
    sort: searchParams.sort === "price-asc" || searchParams.sort === "price-desc" || searchParams.sort === "newest" || searchParams.sort === "name-asc" ? searchParams.sort : "featured",
    page: Number(searchParams.page || 1),
    pageSize: 12,
  });
  const pageHref = (nextPage: number) => { const params = new URLSearchParams(); Object.entries(searchParams).forEach(([key, value]) => { if (value) params.set(key, value); }); params.set("page", String(nextPage)); return `/list?${params.toString()}`; };
  return <main className="mx-auto min-h-[60vh] max-w-7xl px-4 py-12 md:px-8">
    <p className="text-sm font-semibold uppercase tracking-[.2em] text-orange-600">The Arngren catalogue</p>
    <h1 className="mt-2 text-3xl font-bold">{category?.name || (searchParams.name ? `Search: “${searchParams.name}”` : "Explore all products")}</h1>
    <p className="mt-2 text-gray-500">{page.total} products to explore</p>
    <Filter />
    <ProductList products={page.items} />
    {page.totalPages > 1 && <div className="mt-10 flex items-center justify-center gap-4"><a aria-disabled={page.page <= 1} className="rounded-full border px-4 py-2 text-sm" href={pageHref(page.page - 1)}>Previous</a><span className="text-sm text-gray-500">Page {page.page} of {page.totalPages}</span><a aria-disabled={page.page >= page.totalPages} className="rounded-full border px-4 py-2 text-sm" href={pageHref(page.page + 1)}>Next</a></div>}
  </main>;
}
