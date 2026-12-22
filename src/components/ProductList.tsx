"use client";
import type { Product } from "@/types/catalog";
import ProductCard from "./ProductCard";
import { useT } from "@/i18n/LocaleProvider";

export default function ProductList({
  products,
  layout = "grid",
}: {
  products: Product[];
  layout?: "grid" | "list";
}) {
  const t = useT();
  if (!products.length)
    return (
      <div className="rounded-2xl border border-dashed border-line p-12 text-center text-ink/60">
        {t("noProducts")}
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
