import type { Product } from "@/types/catalog";
import { policies } from "@/data/site";
import { formatMoney } from "./money";

export type ShippingEstimate = { kind: "fixed"; amountMinor: number } | { kind: "quote" };

/**
 * arngren.net/kjop.html: "Frakt & pakking kr. 199,- (eller se ved Produktet). Ved større varer, be om Frakt-pris."
 * Assumption: one flat fee per order; the highest product-specific fee wins; any "ask for price" item makes the whole order a quote.
 * Confirm this rule with Arngren.
 */
export function estimateShipping(lines: { product: Product; quantity: number }[]): ShippingEstimate {
  if (!lines.length) return { kind: "fixed", amountMinor: 0 };
  if (lines.some((l) => l.product.shippingOnRequest)) return { kind: "quote" };
  const highest = Math.max(policies.shippingDefaultMinor, ...lines.map((l) => l.product.shippingPriceMinor ?? 0));
  return { kind: "fixed", amountMinor: highest };
}

export function shippingLabel(product: Product, locale: "nb" | "en" = "nb"): string {
  if (product.shippingOnRequest) return locale === "nb" ? "Pris oppgis separat" : "Quoted individually";
  if (product.shippingPriceMinor) return `${formatMoney(product.shippingPriceMinor, "NOK", locale)} ${locale === "nb" ? "hjemlevering" : "home delivery"}`;
  return `${formatMoney(policies.shippingDefaultMinor, "NOK", locale)} ${locale === "nb" ? "standardfrakt" : "standard shipping"}`;
}
