import type { ProductAvailability } from "@/types/catalog";

const map: Record<ProductAvailability, { label: string; cls: string }> = {
  in_stock: { label: "In stock", cls: "bg-green-100 text-green-800" },
  low_stock: { label: "Low stock", cls: "bg-amber-100 text-amber-800" },
  preorder: { label: "Preorder", cls: "bg-blue-100 text-blue-800" },
  out_of_stock: { label: "Sold out", cls: "bg-red-100 text-red-700" },
  unverified: { label: "Check availability", cls: "bg-stone-200 text-stone-700" },
};

export default function AvailabilityBadge({
  availability,
  className = "",
}: {
  availability: ProductAvailability;
  className?: string;
}) {
  const { label, cls } = map[availability];
  return (
    <span className={`inline-block rounded-md px-2.5 py-1 text-xs font-semibold ${cls} ${className}`}>
      {label}
    </span>
  );
}
