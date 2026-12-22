import Link from "next/link";
import { Suspense } from "react";
import FilterSidebar from "@/components/FilterSidebar";
import ProductList from "@/components/ProductList";
import SortBar from "@/components/SortBar";
import { getCategories, getProductTypes, queryProducts } from "@/lib/catalog";
import { headers } from "next/headers";
import { localizeCategories, localizeProductType } from "@/i18n/catalog";
import { translate } from "@/i18n/messages";

type Search = { cat?: string; type?: string; name?: string; min?: string; max?: string; sort?: string; page?: string; view?: string };

export default function ListPage({ searchParams }: { searchParams: Search }) {
  const locale = headers().get("x-arngren-locale") === "en" ? "en" : "nb";
  const categories = localizeCategories(getCategories(), locale);
  const category = categories.find((item) => item.slug === searchParams.cat);
  const types = getProductTypes(category?.id).map((item) => ({ ...item, label: localizeProductType(item.name, locale) }));
  const sort =
    searchParams.sort === "price-asc" || searchParams.sort === "price-desc" || searchParams.sort === "newest" || searchParams.sort === "name-asc"
      ? searchParams.sort
      : "featured";
  const page = queryProducts({
    category: category?.id,
    type: searchParams.type,
    search: searchParams.name,
    minPrice: searchParams.min && Number.isFinite(Number(searchParams.min)) ? Number(searchParams.min) * 100 : undefined,
    maxPrice: searchParams.max && Number.isFinite(Number(searchParams.max)) ? Number(searchParams.max) * 100 : undefined,
    sort,
    page: Number(searchParams.page || 1),
    pageSize: 12,
  });
  const layout = searchParams.view === "list" ? "list" : "grid";
  const pageHref = (nextPage: number) => {
    const params = new URLSearchParams();
    Object.entries(searchParams).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    params.set("page", String(nextPage));
    return `/list?${params.toString()}`;
  };
  const title = category?.name || (searchParams.name ? `${locale === "nb" ? "Søk" : "Search"}: “${searchParams.name}”` : translate(locale, "allProductsTitle"));
  const pill = "rounded-full border border-line bg-white px-4 py-2 text-sm aria-disabled:pointer-events-none aria-disabled:opacity-40";

  return (
    <main className="mx-auto min-h-[60vh] max-w-7xl px-4 py-6 md:px-8">
      <nav aria-label="Breadcrumb" className="mb-4 text-xs text-ink/70">
        <Link href="/" className="hover:text-brand">{translate(locale, "home")}</Link> <span className="mx-1">›</span>
        <span>{title}</span>
      </nav>

      <section className="relative overflow-hidden rounded-3xl bg-ink px-8 py-10 text-white md:px-12 md:py-14">
        <div className="absolute inset-y-0 right-0 w-2/5 skew-x-[-14deg] bg-gradient-to-l from-brand to-brand/0 opacity-90" />
        <div className="relative">
          <h1 className="text-3xl font-extrabold md:text-5xl">{title}</h1>
          <p className="mt-3 max-w-md text-white/80">{category?.description || translate(locale, "smartChoices")}</p>
        </div>
      </section>

      <details className="mt-6 rounded-2xl border border-line bg-white p-4 lg:hidden">
        <summary className="cursor-pointer font-semibold">{translate(locale, "filters")}</summary>
        <div className="mt-4">
          <Suspense fallback={null}>
            <FilterSidebar categories={categories} types={types} />
          </Suspense>
        </div>
      </details>

      <div className="mt-8 grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
        <div className="hidden lg:sticky lg:top-36 lg:block lg:self-start">
          <Suspense fallback={null}>
            <FilterSidebar categories={categories} types={getProductTypes(category?.id)} />
          </Suspense>
        </div>
        <div className="min-w-0">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink/70">{page.total} {translate(locale, "products")}</p>
            <Suspense fallback={null}>
              <SortBar />
            </Suspense>
          </div>
          <ProductList products={page.items} layout={layout} />
          {page.totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <a aria-disabled={page.page <= 1} className={pill} href={pageHref(page.page - 1)}>{translate(locale, "previous")}</a>
              <span className="text-sm text-ink/60">{translate(locale, "page")} {page.page} {translate(locale, "of")} {page.totalPages}</span>
              <a aria-disabled={page.page >= page.totalPages} className={pill} href={pageHref(page.page + 1)}>{translate(locale, "next")}</a>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
