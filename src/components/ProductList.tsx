import type { Product } from "@/types/catalog";
import ProductCard from "./ProductCard";

export default function ProductList({
  products,
  layout = "grid",
}: {
  products: Product[];
  layout?: "grid" | "list";
}) {
  if (!products.length)
    return (
      <div className="rounded-2xl border border-dashed border-line p-12 text-center text-ink/60">
        No products match those filters. Try widening your search.
      </div>
    );
  return (
    <div className={layout === "list" ? "flex flex-col gap-4" : "grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4"}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} layout={layout} />
      ))}
    </div>
  );
}
