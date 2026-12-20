"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";
import { deliveryMethods } from "@/data/site";
import { useCartStore } from "@/hooks/useCartStore";
import { getProductById } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";

const steps = ["Delivery", "Payment", "Confirm"];
const inputCls = "w-full rounded-lg border border-line bg-cream px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand/40";

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items);
  const hydrated = useCartStore((s) => s.hydrated);
  const [step, setStep] = useState(0);
  const [method, setMethod] = useState<string>("standard");

  const lines = items.flatMap((l) => {
    const product = getProductById(l.productId);
    return product ? [{ product, quantity: l.quantity }] : [];
  });
  const subtotal = lines.reduce((s, l) => s + l.product.priceMinor * l.quantity, 0);
  const shipping = deliveryMethods.find((m) => m.id === method)?.priceMinor ?? 0;

  if (!hydrated) return <main className="min-h-[55vh]" />;
  if (!lines.length)
    return (
      <main className="mx-auto min-h-[55vh] max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-extrabold">Nothing to check out yet</h1>
        <Link href="/list" className="mt-6 inline-block rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white">Explore products</Link>
      </main>
    );

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 md:px-8">
      <ol className="mx-auto mb-10 flex max-w-xl items-center justify-between">
        {steps.map((label, i) => (
          <li key={label} className="flex flex-1 flex-col items-center gap-2 text-sm">
            <span className={`flex h-8 w-8 items-center justify-center rounded-full border-2 font-bold ${i <= step ? "border-brand bg-brand text-white" : "border-line bg-white"}`}>
              {i < step ? <CheckIcon className="h-4 w-4" /> : i + 1}
            </span>
            <span className={i === step ? "font-semibold" : "text-ink/60"}>{label}</span>
          </li>
        ))}
      </ol>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        {step === 0 ? (
          <form onSubmit={(e) => { e.preventDefault(); setStep(1); }} className="space-y-6">
            <section className="rounded-2xl border border-line bg-white p-6 shadow-card">
              <h2 className="text-lg font-extrabold">Delivery details</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium sm:col-span-2">Full name *<input required autoComplete="name" className={`${inputCls} mt-1`} /></label>
                <label className="text-sm font-medium">Email address *<input required type="email" autoComplete="email" className={`${inputCls} mt-1`} /></label>
                <label className="text-sm font-medium">Phone number *<input required type="tel" autoComplete="tel" className={`${inputCls} mt-1`} /></label>
                <label className="text-sm font-medium sm:col-span-2">Address *<input required autoComplete="street-address" className={`${inputCls} mt-1`} /></label>
                <label className="text-sm font-medium">Postal code *<input required inputMode="numeric" autoComplete="postal-code" className={`${inputCls} mt-1`} /></label>
                <label className="text-sm font-medium">City *<input required autoComplete="address-level2" className={`${inputCls} mt-1`} /></label>
              </div>
            </section>
            <section className="rounded-2xl border border-line bg-white p-6 shadow-card">
              <h2 className="text-lg font-extrabold">Delivery method</h2>
              <div className="mt-4 space-y-3">
                {deliveryMethods.map((m) => (
                  <label key={m.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${method === m.id ? "border-brand bg-brand-soft/40" : "border-line"}`}>
                    <input type="radio" name="delivery" checked={method === m.id} onChange={() => setMethod(m.id)} className="h-4 w-4 accent-brand" />
                    <span className="flex-1"><span className="block font-medium">{m.name}</span><span className="text-sm text-ink/60">{m.detail}</span></span>
                    <span className="text-sm font-semibold">{m.priceMinor ? formatMoney(m.priceMinor) : "Free"}</span>
                  </label>
                ))}
              </div>
            </section>
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3.5 font-semibold text-white shadow-card hover:bg-brand-dark">
              Continue to payment <ArrowRightIcon className="h-4 w-4" />
            </button>
          </form>
        ) : (
          <section className="h-fit rounded-2xl border border-line bg-white p-8 shadow-card">
            <h2 className="text-lg font-extrabold">Payment</h2>
            <p className="mt-3 text-sm leading-6 text-ink/70">
              This is a frontend prototype. Payment, order placement and confirmation are not connected to a commerce backend yet.
            </p>
            <div className="mt-6 flex gap-3">
              <button onClick={() => setStep(0)} className="rounded-xl border border-line px-6 py-3 text-sm font-semibold">Back</button>
              <button disabled className="flex-1 cursor-not-allowed rounded-xl bg-stone-300 py-3 text-sm font-semibold text-white">Payment unavailable</button>
            </div>
          </section>
        )}

        <aside className="h-fit rounded-2xl border border-line bg-white p-6 shadow-card">
          <h2 className="text-lg font-extrabold">Order summary</h2>
          <ul className="mt-4 space-y-4">
            {lines.map(({ product, quantity }) => (
              <li key={product.id} className="flex items-center gap-3 text-sm">
                <div className="relative h-12 w-12 shrink-0 rounded-lg bg-sand"><Image src={product.images[0]?.src || "/product.png"} alt="" fill className="object-contain p-1" /></div>
                <div className="min-w-0 flex-1"><p className="truncate font-medium">{product.name}</p><p className="text-ink/60">{quantity} × {formatMoney(product.priceMinor)}</p></div>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatMoney(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping ? formatMoney(shipping) : "Free"}</dd></div>
            <div className="flex justify-between pt-2 text-lg font-extrabold"><dt>Total</dt><dd>{formatMoney(subtotal + shipping)}</dd></div>
          </dl>
        </aside>
      </div>
    </main>
  );
}
