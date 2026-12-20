import type { CurrencyCode } from "@/types/catalog";

export function formatMoney(amountMinor: number, currency: CurrencyCode = "NOK"): string {
  return new Intl.NumberFormat("nb-NO", {
    style: "currency",
    currency,
    currencyDisplay: "code",
    maximumFractionDigits: 0,
  }).format(amountMinor / 100);
}
