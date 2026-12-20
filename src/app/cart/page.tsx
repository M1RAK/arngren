"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CartIcon, ArrowRightIcon, LockIcon, TrashIcon } from "@/components/Icons";
import { useCartStore } from "@/hooks/useCartStore";
import { getProductById } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const hydrated = useCartStore((s) => s.hydrated);
  const remove = useCartStore((s) => s.removeItem);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const [code, setCode] = useState("");
  const [codeMessage, setCodeMessage] = useState("");

  const lines = items.flatMap((line) => {
    const product = getProductById(line.productId);
    return product ? [{ product, quantity: line.quantity }] : [];
  });
  const total = lines.reduce((sum, l) => sum + l.product.priceMinor * l.quantity, 0);
  const count = lines.reduce((sum, l) => sum + l.quantity, 0);

  if (!hydrated) return <main className="mx-auto min-h-[55vh] max-w-6xl px-4 py-10 md:px-8" />;

  return (
    <main className="mx-auto min-h-[55vh] max-w-6xl px-4 py-8 md:px-8">
      <div className="flex items-center justify-between">
        <h1 className="flex items-center gap-3 text-2xl font-extrabold">
          <CartIcon className="h-8 w-8" /> Your cart ({count} {count === 1 ? "item" : "items"})
        </h1>
        <Link href="/list" className="flex items-center gap-1 text-sm font-medium text-brand underline underline-offset-4">
          Continue shopping <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>

      {!lines.length ? (
        <div className="mt-10 rounded-2xl border border-line bg-white p-12 text-center">
          <p>Your cart is empty.</p>
          <Link href="/list" className="mt-5 inline-block rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white">Explore products</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-4">
            {lines.map(({ product, quantity }) => (
              <div key={product.id} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-card">
                <div className="relative h-20 w-20 shrink-0 rounded-xl bg-sand">
                  <Image src={product.images[0]?.src || "/product.png"} alt={product.name} fill className="object-contain p-2" />
                </div>
                <div className="min-w-0 flex-1">
                  <Link href={`/${product.slug}`} className="font-semibold hover:text-brand">{product.name}</Link>
                  <p className="mt-1 text-sm text-ink/60">{formatMoney(product.priceMinor, product.currency)}</p>
                </div>
                <div className="flex items-center rounded-lg border border-line">
                  <button aria-label={`Decrease quantity of ${product.name}`} disabled={quantity <= 1} onClick={() => setQuantity(product.id, quantity - 1)} className="px-3 py-2 disabled:opacity-30">−</button>
                  <span className="min-w-6 text-center text-sm">{quantity}</span>
                  <button aria-label={`Increase quantity of ${product.name}`} disabled={quantity >= (product.stockQuantity ?? 99)} onClick={() => setQuantity(product.id, quantity + 1)} className="px-3 py-2 disabled:opacity-30">+</button>
                </div>
                <strong className="hidden w-28 text-right text-sm sm:block">{formatMoney(product.priceMinor * quantity, product.currency)}</strong>
                <button aria-label={`Remove ${product.name}`} onClick={() => remove(product.id)} className="text-ink/50 hover:text-red-600">
                  <TrashIcon className="h-5 w-5" />
                </button>
              </div>
            ))}

            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white p-4">
              <span className="font-semibold">Have a promo code?</span>
              <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Enter code" aria-label="Promo code" className="min-w-0 flex-1 rounded-lg border border-line bg-cream px-3 py-2 text-sm" />
              <button
                onClick={() => setCodeMessage(code.trim() ? "That code isn’t valid." : "")}
                className="rounded-lg bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
              >
                Apply
              </button>
              {codeMessage && <p className="w-full text-sm text-red-600">{codeMessage}</p>}
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-line bg-white p-6 shadow-card">
            <h2 className="text-lg font-extrabold">Order summary</h2>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatMoney(total)}</dd></div>
              <div className="flex justify-between"><dt>Shipping</dt><dd className="text-ink/60">Chosen at checkout</dd></div>
              <div className="flex justify-between border-t border-line pt-4 text-lg font-extrabold"><dt>Total</dt><dd>{formatMoney(total)}</dd></div>
            </dl>
            <Link href="/checkout" className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-brand py-3 font-semibold text-white shadow-card hover:bg-brand-dark">
              Proceed to checkout <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-ink/60">
              <LockIcon className="h-4 w-4" /> Secure and encrypted checkout
            </p>
          </aside>
        </div>
      )}
    </main>
  );
}
