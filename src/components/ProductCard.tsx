"use client";
import SafeImage from "@/components/SafeImage";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/types/catalog";
import { formatMoney } from "@/lib/money";
import { useCartStore } from "@/hooks/useCartStore";
import { useWishlistStore } from "@/hooks/useWishlistStore";
import { CartIcon, HeartIcon } from "./Icons";
import AvailabilityBadge from "./AvailabilityBadge";
import { useT, useLocale } from "@/i18n/LocaleProvider";
import { localizeProduct } from "@/i18n/catalog";

export default function ProductCard({
  product,
  layout = "grid",
}: {
  product: Product;
  layout?: "grid" | "list";
}) {
  const locale = useLocale();
  const t = useT();
  product = localizeProduct(product, locale);
  const addItem = useCartStore((s) => s.addItem);
  const cartHydrated = useCartStore((s) => s.hydrated);
  const liked = useWishlistStore((s) => s.ids.includes(product.id));
  const wishlistHydrated = useWishlistStore((s) => s.hydrated);
  const toggle = useWishlistStore((s) => s.toggle);
  const [added, setAdded] = useState(false);

  const purchasable = product.availability !== "out_of_stock" && product.availability !== "discontinued";
  const isList = layout === "list";
  const buttonCls =
    "flex w-full items-center justify-center gap-2 rounded-xl bg-brand whitespace-nowrap px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <article
      className={`group flex min-w-0 rounded-2xl border border-line bg-white p-2.5 shadow-card sm:p-3 ${
        isList ? "flex-col gap-4 sm:flex-row sm:items-center" : "flex-col"
      }`}
    >
      <Link
        href={`/${product.slug}`}
        className={`relative block aspect-square overflow-hidden rounded-xl bg-sand ${isList ? "sm:w-44 sm:shrink-0" : ""}`}
      >
        <SafeImage
          src={product.images[0]?.src || "/product.png"}
          alt={product.images[0]?.alt || product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-4 transition-transform duration-300 group-hover:scale-105 sm:p-5" fallbackLabel={product.productType}
        />
        <AvailabilityBadge availability={product.availability} className="absolute left-2 top-2" />
      </Link>
      <div className={`mt-3 flex flex-1 flex-col ${isList ? "sm:mt-0" : ""}`}>
        <div className="flex items-start justify-between gap-2">
          <Link href={`/${product.slug}`} className="line-clamp-2 min-h-[2.6rem] text-sm font-medium leading-snug hover:text-brand sm:text-base">
            {product.name}
          </Link>
          <button
            type="button"
            aria-label={liked ? t("removeWishlist") : t("addWishlist")}
            aria-pressed={wishlistHydrated && liked}
            onClick={() => toggle(product.id)}
            className="shrink-0 text-ink/70 hover:text-brand"
          >
            <HeartIcon className="h-5 w-5" fill={wishlistHydrated && liked ? "#ea6a1a" : "none"} stroke={wishlistHydrated && liked ? "#ea6a1a" : "currentColor"} />
          </button>
        </div>
        <p className="mt-1 whitespace-nowrap text-lg font-extrabold">{product.priceFrom && <span className="mr-1 text-xs font-medium text-ink/60">{t("from")}</span>}{formatMoney(product.priceMinor, product.currency, locale)}</p>
        <div className="mt-3 pt-1 sm:mt-auto">
          {purchasable ? (
            <button
              type="button"
              disabled={!cartHydrated}
              onClick={() => {
                addItem(product.id, 1);
                setAdded(true);
              }}
              className={buttonCls}
            >
              <CartIcon className="h-4 w-4" /> {added ? t("added") : t("addToCart")}
            </button>
          ) : (
            <Link href={`/${product.slug}`} className={buttonCls}>
              {t("viewDetails")}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
