import Add from "@/components/Add";
import ProductImages from "@/components/ProductImages";
import ProductList from "@/components/ProductList";
import { getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { notFound } from "next/navigation";

export default function SinglePage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();
  const related = getRelatedProducts(product, 4);
  return <main className="mx-auto max-w-7xl px-4 py-12 md:px-8">
    <div className="grid gap-12 lg:grid-cols-2">
      <ProductImages items={product.images} />
      <div className="flex flex-col gap-6">
        <div><p className="text-sm font-semibold uppercase tracking-[.18em] text-orange-600">{product.brand || "Arngren selection"}</p><h1 className="mt-2 text-3xl font-bold md:text-4xl">{product.name}</h1>{product.subtitle && <p className="mt-2 text-gray-500">{product.subtitle}</p>}</div>
        <p className="leading-7 text-gray-600">{product.description}</p>
        <div className="border-y py-5"><p className="text-3xl font-bold">{formatMoney(product.priceMinor, product.currency)}</p>{product.compareAtPriceMinor && <p className="mt-1 text-sm text-gray-400 line-through">{formatMoney(product.compareAtPriceMinor, product.currency)}</p>}<p className="mt-3 text-sm">{product.availability === "in_stock" ? "In stock" : product.availability === "low_stock" ? `Only ${product.stockQuantity} left` : product.availability === "preorder" ? "Available for preorder" : product.availability === "unverified" ? "Availability not confirmed. Contact the seller." : "Currently unavailable"}</p></div>
        <Add productId={product.id} stockNumber={product.stockQuantity ?? (product.availability === "in_stock" ? 99 : 0)} availabilityVerified={product.availability !== "unverified"} />
        <div className="border-t pt-5"><h2 className="font-semibold">Product details</h2><dl className="mt-3 divide-y text-sm">{Object.entries(product.specifications).map(([key,value])=><div className="flex justify-between gap-4 py-3" key={key}><dt className="text-gray-500">{key}</dt><dd className="text-right font-medium">{value}</dd></div>)}</dl><p className="mt-4 text-xs text-gray-400">SKU: {product.sku}</p></div>
      </div>
    </div>
    {related.length > 0 && <section className="mt-24"><h2 className="mb-8 text-2xl font-bold">You might also like</h2><ProductList products={related}/></section>}
  </main>;
}
