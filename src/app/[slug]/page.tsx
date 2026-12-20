import Link from "next/link";
import { notFound } from "next/navigation";
import Add from "@/components/Add";
import AvailabilityBadge from "@/components/AvailabilityBadge";
import ProductImages from "@/components/ProductImages";
import ProductList from "@/components/ProductList";
import ProductTabs from "@/components/ProductTabs";
import { trustIcons } from "@/components/Icons";
import { assurances } from "@/data/site";
import { getCategories, getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";

export default function SinglePage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();
  const category = getCategories().find((c) => c.id === product.categoryId);
  const related = getRelatedProducts(product, 4);

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 md:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-ink/70">
        <Link href="/" className="hover:text-brand">Home</Link> <span className="mx-1">›</span>
        {category && (<><Link href={`/list?cat=${category.slug}`} className="hover:text-brand">{category.name}</Link> <span className="mx-1">›</span></>)}
        <span>{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductImages items={product.images} />
        <div className="flex flex-col gap-5">
          <div>
            <h1 className="text-3xl font-extrabold md:text-4xl">{product.name}</h1>
            {product.subtitle && <p className="mt-2 text-ink/70">{product.subtitle}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <p className="text-3xl font-extrabold">{formatMoney(product.priceMinor, product.currency)}</p>
            <AvailabilityBadge availability={product.availability} />
            {product.compareAtPriceMinor && (
              <p className="text-sm text-ink/40 line-through">{formatMoney(product.compareAtPriceMinor, product.currency)}</p>
            )}
          </div>
          <Add
            productId={product.id}
            stockNumber={product.stockQuantity ?? (product.availability === "in_stock" ? 99 : 0)}
            availabilityVerified={product.availability !== "unverified"}
          />
          <div className="grid grid-cols-3 gap-3 rounded-2xl border border-line bg-white p-4 text-xs">
            {assurances.map((a) => {
              const Icon = trustIcons[a.icon];
              return (
                <div key={a.title} className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-left">
                  <Icon className="h-6 w-6 shrink-0" />
                  <div>
                    <p className="font-semibold">{a.title}</p>
                    <p className="text-ink/60">{a.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <ProductTabs description={product.description} specifications={product.specifications} sku={product.sku} />

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-extrabold">You might also like</h2>
          <ProductList products={related} />
        </section>
      )}
    </main>
  );
}
