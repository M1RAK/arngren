"use client";
import SafeImage from "@/components/SafeImage";
import Link from "next/link";
import { CartIcon, ArrowRightIcon, TrashIcon } from "@/components/Icons";
import { useCartStore } from "@/hooks/useCartStore";
import { getProductById } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { estimateShipping } from "@/lib/shipping";
import { useLocale, useT } from "@/i18n/LocaleProvider";
import { localizeProduct } from "@/i18n/catalog";

export default function CartPage() {
  const locale = useLocale();
  const t = useT();
  const items = useCartStore((s) => s.items);
  const hydrated = useCartStore((s) => s.hydrated);
  const remove = useCartStore((s) => s.removeItem);
  const setQuantity = useCartStore((s) => s.setQuantity);

  const lines = items.flatMap((line) => {
    const raw = getProductById(line.productId);
    return raw ? [{ product: localizeProduct(raw, locale), quantity: line.quantity }] : [];
  });
  const subtotal = lines.reduce((sum, l) => sum + l.product.priceMinor * l.quantity, 0);
  const count = lines.reduce((sum, l) => sum + l.quantity, 0);
  const shipping = estimateShipping(lines);
  const hasFrom = lines.some((l) => l.product.priceFrom);

  if (!hydrated) return <main className="mx-auto min-h-[55vh] max-w-6xl px-4 py-10 md:px-8" />;

  return (
    <main className="mx-auto min-h-[55vh] max-w-6xl px-4 py-8 md:px-8">
      <div className="flex items-center justify-between">
        <h1 className="flex items-center gap-3 text-2xl font-extrabold">
          <CartIcon className="h-8 w-8" /> {t("yourCart")} ({count} {t("products")})
        </h1>
        <Link href="/list" className="flex items-center gap-1 text-sm font-medium text-brand underline underline-offset-4">
          {t("continueShopping")} <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>

      {!lines.length ? (
        <div className="mt-10 rounded-2xl border border-line bg-white p-12 text-center">
          <p>{t("emptyCart")}</p>
          <Link href="/list" className="mt-5 inline-block rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white">{t("explore")}</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-4">
            {lines.map(({ product, quantity }) => (
              <div key={product.id} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-card">
                <div className="relative h-20 w-20 shrink-0 rounded-xl bg-sand">
                  <SafeImage src={product.images[0]?.src || "/product.png"} alt={product.name} fill className="object-contain p-2" />
                </div>
                <div className="min-w-0 flex-1">
                  <Link href={`/${product.slug}`} className="font-semibold hover:text-brand">{product.name}</Link>
                  <p className="mt-1 text-sm text-ink/60">{product.priceFrom ? `${t("from")} ` : ""}{formatMoney(product.priceMinor, product.currency, locale)}{product.itemNo ? ` · ${t("itemNo")} ${product.itemNo}` : ""}</p>
                  {product.licence && <p className="mt-1 text-xs text-amber-700">{t("licence")}: {product.licence}</p>}
                </div>
                <div className="flex items-center rounded-lg border border-line">
                  <button aria-label={`${locale === "nb" ? "Reduser antall" : "Decrease quantity of"} ${product.name}`} disabled={quantity <= 1} onClick={() => setQuantity(product.id, quantity - 1)} className="px-3 py-2 disabled:opacity-30">−</button>
                  <span className="min-w-6 text-center text-sm">{quantity}</span>
                  <button aria-label={`${locale === "nb" ? "Øk antall" : "Increase quantity of"} ${product.name}`} disabled={quantity >= (product.stockQuantity ?? 99)} onClick={() => setQuantity(product.id, quantity + 1)} className="px-3 py-2 disabled:opacity-30">+</button>
                </div>
                <strong className="hidden w-28 text-right text-sm sm:block">{formatMoney(product.priceMinor * quantity, product.currency, locale)}</strong>
                <button aria-label={`${t("remove")} ${product.name}`} onClick={() => remove(product.id)} className="text-ink/50 hover:text-red-600">
                  <TrashIcon className="h-5 w-5" />
                </button>
              </div>
            ))}
            <p className="rounded-2xl border border-line bg-white p-4 text-sm text-ink/70">{t("stockNotice")}</p>
          </div>

          <aside className="h-fit rounded-2xl border border-line bg-white p-6 shadow-card">
            <h2 className="text-lg font-extrabold">{t("orderSummary")}</h2>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between"><dt>{t("subtotal")}{hasFrom ? " (from prices)" : ""}</dt><dd>{formatMoney(subtotal,"NOK",locale)}</dd></div>
              <div className="flex justify-between gap-4">
                <dt>{t("shipping")}</dt>
                <dd className="text-right">{shipping.kind === "fixed" ? formatMoney(shipping.amountMinor,"NOK",locale) : <span className="text-ink/60">{t("quotedByArngren")}</span>}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-4 text-lg font-extrabold">
                <dt>{t("total")}</dt>
                <dd>{shipping.kind === "fixed" ? formatMoney(subtotal + shipping.amountMinor,"NOK",locale) : `${formatMoney(subtotal,"NOK",locale)} + ${t("shipping")}`}</dd>
              </div>
            </dl>
            {shipping.kind === "quote" && <p className="mt-3 text-xs text-ink/60">{t("largeItems")}</p>}
            <Link href="/checkout" className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-brand py-3 font-semibold text-white shadow-card hover:bg-brand-dark">
              {t("continueOrder")} <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <p className="mt-4 text-center text-xs text-ink/60">{t("paymentNote")}</p>
          </aside>
        </div>
      )}
    </main>
  );
}
