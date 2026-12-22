"use client";
import SafeImage from "@/components/SafeImage";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";
import { company, payment, policies } from "@/data/site";
import { useCartStore } from "@/hooks/useCartStore";
import { getProductById } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { estimateShipping } from "@/lib/shipping";

const steps = ["Your details", "Review & pay", "Send order"];
const inputCls = "w-full rounded-lg border border-line bg-cream px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand/40";
const empty = { name: "", email: "", phone: "", address: "", postal: "", city: "", note: "" };

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items);
  const hydrated = useCartStore((s) => s.hydrated);
  const clearCart = useCartStore((s) => s.clearCart);
  const [step, setStep] = useState(0);
  const [d, setD] = useState(empty);
  const [terms, setTerms] = useState(false);
  const [ageOk, setAgeOk] = useState(false);
  const [reference, setReference] = useState("");
  const [copied, setCopied] = useState(false);

  const lines = useMemo(
    () => items.flatMap((l) => { const product = getProductById(l.productId); return product ? [{ product, quantity: l.quantity }] : []; }),
    [items],
  );
  const subtotal = lines.reduce((s, l) => s + l.product.priceMinor * l.quantity, 0);
  const shipping = estimateShipping(lines);
  const needsAgeAck = lines.some((l) => l.product.licence || l.product.ageRange);
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setD((v) => ({ ...v, [k]: e.target.value }));

  const totalText = shipping.kind === "fixed" ? formatMoney(subtotal + shipping.amountMinor) : `${formatMoney(subtotal)} + shipping (to be quoted)`;
  const orderText = [
    `Order reference: ${reference}`,
    "",
    ...lines.map((l) => `${l.quantity} × ${l.product.name}${l.product.itemNo ? ` (item ${l.product.itemNo})` : ""} – ${formatMoney(l.product.priceMinor)}`),
    "",
    `Subtotal: ${formatMoney(subtotal)}`,
    `Shipping: ${shipping.kind === "fixed" ? formatMoney(shipping.amountMinor) : "Please quote"}`,
    `Total: ${totalText}`,
    "",
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone}`,
    `Address: ${d.address}, ${d.postal} ${d.city}`,
    d.note ? `Note: ${d.note}` : "",
  ].filter((x, i, a) => !(x === "" && a[i - 1] === "")).join("\n");
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent(`Order ${reference}`)}&body=${encodeURIComponent(orderText)}`;

  if (!hydrated) return <main className="min-h-[55vh]" />;
  if (!lines.length)
    return (
      <main className="mx-auto min-h-[55vh] max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-extrabold">Nothing to order yet</h1>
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
        {step === 0 && (
          <form onSubmit={(e) => { e.preventDefault(); setStep(1); }} className="space-y-6">
            <section className="rounded-2xl border border-line bg-white p-6 shadow-card">
              <h2 className="text-lg font-extrabold">Delivery details</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium sm:col-span-2">Full name *<input required value={d.name} onChange={set("name")} autoComplete="name" className={`${inputCls} mt-1`} /></label>
                <label className="text-sm font-medium">Email address *<input required type="email" value={d.email} onChange={set("email")} autoComplete="email" className={`${inputCls} mt-1`} /></label>
                <label className="text-sm font-medium">Phone number *<input required type="tel" value={d.phone} onChange={set("phone")} autoComplete="tel" className={`${inputCls} mt-1`} /></label>
                <label className="text-sm font-medium sm:col-span-2">Address *<input required value={d.address} onChange={set("address")} autoComplete="street-address" className={`${inputCls} mt-1`} /></label>
                <label className="text-sm font-medium">Postal code *<input required inputMode="numeric" value={d.postal} onChange={set("postal")} autoComplete="postal-code" className={`${inputCls} mt-1`} /></label>
                <label className="text-sm font-medium">City *<input required value={d.city} onChange={set("city")} autoComplete="address-level2" className={`${inputCls} mt-1`} /></label>
                <label className="text-sm font-medium sm:col-span-2">Note (colour, questions…)<textarea rows={3} value={d.note} onChange={set("note")} className={`${inputCls} mt-1`} /></label>
              </div>
            </section>
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3.5 font-semibold text-white shadow-card hover:bg-brand-dark">
              Continue <ArrowRightIcon className="h-4 w-4" />
            </button>
          </form>
        )}

        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const t = new Date();
              const ref = `AR-${String(t.getFullYear()).slice(2)}${String(t.getMonth() + 1).padStart(2, "0")}${String(t.getDate()).padStart(2, "0")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
              setReference(ref);
              setStep(2);
            }}
            className="space-y-6"
          >
            <section className="rounded-2xl border border-line bg-white p-6 shadow-card">
              <h2 className="text-lg font-extrabold">How ordering works</h2>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-ink/80">
                <li>
                  {shipping.kind === "fixed"
                    ? <>Your total is <strong>{totalText}</strong> including shipping.</>
                    : <>Your cart has large items, so shipping is quoted. <strong>Send the order first</strong>; Arngren replies with the final total.</>}
                </li>
                <li>
                  Pay by bank transfer{payment.bankAccount ? <> to <strong>{payment.bankAccount}</strong></> : ""}
                  {" "}or Vipps{payment.vippsNumber ? <> to <strong>{payment.vippsNumber}</strong></> : ""}
                  {!payment.bankAccount && !payment.vippsNumber ? " (payment details are sent when your order is confirmed)" : ""}.
                </li>
                <li>Send your order by email (next step). Delivery: {policies.delivery.toLowerCase()}.</li>
              </ol>
              <p className="mt-4 text-sm text-ink/70">{policies.stockNotice}</p>
            </section>
            <section className="space-y-3 rounded-2xl border border-line bg-white p-6 text-sm shadow-card">
              <label className="flex gap-3"><input required type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} className="mt-1 h-4 w-4 accent-brand" /><span>I have read the return and warranty terms: {policies.returns}</span></label>
              {needsAgeAck && (
                <label className="flex gap-3"><input required type="checkbox" checked={ageOk} onChange={(e) => setAgeOk(e.target.checked)} className="mt-1 h-4 w-4 accent-brand" /><span>I understand that some items in my order have minimum ages or licence requirements, and that RC & hobby products are not intended for children under 12 without an adult present.</span></label>
              )}
            </section>
            <div className="flex gap-3">
              <button type="button" onClick={() => setStep(0)} className="rounded-xl border border-line px-6 py-3 text-sm font-semibold">Back</button>
              <button type="submit" className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand py-3 font-semibold text-white shadow-card hover:bg-brand-dark">Prepare my order <ArrowRightIcon className="h-4 w-4" /></button>
            </div>
          </form>
        )}

        {step === 2 && (
          <section className="h-fit space-y-5 rounded-2xl border border-line bg-white p-6 shadow-card">
            <h2 className="text-lg font-extrabold">Send your order to Arngren</h2>
            <p className="text-sm text-ink/70">Your order reference is <strong>{reference}</strong>. This prototype does not submit orders itself: open the email below and send it, or copy the text.</p>
            <pre className="max-h-64 overflow-auto whitespace-pre-wrap rounded-xl bg-cream p-4 text-xs">{orderText}</pre>
            <div className="flex flex-wrap gap-3">
              <a href={mailto} className="rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark">Open email</a>
              <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(orderText); setCopied(true); } catch { setCopied(false); } }} className="rounded-xl border border-line px-6 py-3 text-sm font-semibold">{copied ? "Copied ✓" : "Copy order text"}</button>
              <button type="button" onClick={() => { clearCart(); setStep(0); setD(empty); setTerms(false); setAgeOk(false); }} className="rounded-xl border border-line px-6 py-3 text-sm font-semibold">I sent it: clear cart</button>
            </div>
            <p className="text-xs text-ink/60">Questions? {company.name}, {company.phone} ({company.phoneHours}), {company.email}.</p>
          </section>
        )}

        <aside className="h-fit rounded-2xl border border-line bg-white p-6 shadow-card">
          <h2 className="text-lg font-extrabold">Order summary</h2>
          <ul className="mt-4 space-y-4">
            {lines.map(({ product, quantity }) => (
              <li key={product.id} className="flex items-center gap-3 text-sm">
                <div className="relative h-12 w-12 shrink-0 rounded-lg bg-sand"><SafeImage src={product.images[0]?.src || "/product.png"} alt="" fill className="object-contain p-1" /></div>
                <div className="min-w-0 flex-1"><p className="truncate font-medium">{product.name}</p><p className="text-ink/60">{quantity} × {formatMoney(product.priceMinor)}</p></div>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatMoney(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping.kind === "fixed" ? formatMoney(shipping.amountMinor) : "To be quoted"}</dd></div>
            <div className="flex justify-between pt-2 text-lg font-extrabold"><dt>Total</dt><dd>{shipping.kind === "fixed" ? formatMoney(subtotal + shipping.amountMinor) : "TBC"}</dd></div>
          </dl>
        </aside>
      </div>
    </main>
  );
}
