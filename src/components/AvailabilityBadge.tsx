"use client";
import type { ProductAvailability } from "@/types/catalog";
import { useT } from "@/i18n/LocaleProvider";

const map: Record<ProductAvailability, { label: string; cls: string }> = {
  in_stock: { label: "In stock", cls: "bg-green-100 text-green-800" },
  low_stock: { label: "Low stock", cls: "bg-amber-100 text-amber-800" },
  preorder: { label: "Preorder", cls: "bg-blue-100 text-blue-800" },
  out_of_stock: { label: "Sold out", cls: "bg-red-100 text-red-700" },
  unverified: { label: "Confirmed on order", cls: "bg-stone-200 text-stone-700" },
  discontinued: { label: "Discontinued", cls: "bg-red-100 text-red-700" },
};

export default function AvailabilityBadge({
  availability,
  className = "",
}: {
  availability: ProductAvailability;
  className?: string;
}) {
  const t = useT();
  const keys: Record<ProductAvailability,string> = {in_stock:"inStock",low_stock:"lowStock",preorder:"preorder",out_of_stock:"soldOut",unverified:"confirmedOnOrder",discontinued:"discontinued"};
  const { cls } = map[availability];
  const label = t(keys[availability]);
  return (
    <span className={`inline-block rounded-md px-2.5 py-1 text-xs font-semibold ${cls} ${className}`}>
      {label}
    </span>
  );
}
