import type { CurrencyCode } from "@/types/catalog";

export function formatMoney(amountMinor: number, currency: CurrencyCode = "NOK", locale: "nb" | "en" = "nb"): string {
  return new Intl.NumberFormat(locale === "nb" ? "nb-NO" : "en-NO", {
    style: "currency",
    currency,
    currencyDisplay: "code",
    maximumFractionDigits: 0,
  }).format(amountMinor / 100);
}
