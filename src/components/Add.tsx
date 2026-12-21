"use client";
import { useState } from "react";
import { useCartStore } from "@/hooks/useCartStore";
import { useWishlistStore } from "@/hooks/useWishlistStore";
import { CartIcon, HeartIcon } from "./Icons";

export default function Add({
  productId,
  maxQuantity,
  confirmOnOrder,
}: {
  productId: string;
  maxQuantity: number;
  /** True when Arngren confirms price and availability after the order is placed. */
  confirmOnOrder: boolean;
}) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const hydrated = useCartStore((s) => s.hydrated);
  const liked = useWishlistStore((s) => s.ids.includes(productId));
  const wishlistHydrated = useWishlistStore((s) => s.hydrated);
  const toggle = useWishlistStore((s) => s.toggle);
  const unavailable = maxQuantity < 1;
  const isLiked = wishlistHydrated && liked;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-3">
        <div className="flex items-center rounded-xl border border-line bg-white">
          <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity((q) => q - 1)} className="px-4 py-3 disabled:opacity-30">−</button>
          <span className="min-w-8 text-center text-sm font-semibold">{quantity}</span>
          <button type="button" aria-label="Increase quantity" disabled={quantity >= maxQuantity} onClick={() => setQuantity((q) => q + 1)} className="px-4 py-3 disabled:opacity-30">+</button>
        </div>
        <button
          type="button"
          disabled={unavailable || !hydrated}
          onClick={() => {
            addItem(productId, quantity);
            setAdded(true);
          }}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-white shadow-card transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-stone-300 disabled:shadow-none"
        >
          <CartIcon className="h-5 w-5" />
          {unavailable ? "Unavailable" : !hydrated ? "Loading cart…" : added ? "Added to cart ✓" : "Add to cart"}
        </button>
      </div>
      <button
        type="button"
        aria-pressed={isLiked}
        onClick={() => toggle(productId)}
        className="flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-6 py-3 font-semibold hover:border-brand"
      >
        <HeartIcon className="h-5 w-5" fill={isLiked ? "#ea6a1a" : "none"} stroke={isLiked ? "#ea6a1a" : "currentColor"} />
        {isLiked ? "In your wishlist" : "Add to wishlist"}
      </button>
      {confirmOnOrder && (
        <p className="text-xs text-ink/60">Arngren confirms price and availability when your order is processed. Nothing is charged online.</p>
      )}
    </div>
  );
}
