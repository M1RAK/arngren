import Link from "next/link";
import { notFound } from "next/navigation";
import Add from "@/components/Add";
import AvailabilityBadge from "@/components/AvailabilityBadge";
import ProductImages from "@/components/ProductImages";
import ProductList from "@/components/ProductList";
import ProductTabs from "@/components/ProductTabs";
import { trustIcons } from "@/components/Icons";
import { assurances, company } from "@/data/site";
import { getCategories, getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { shippingLabel } from "@/lib/shipping";
import { headers } from "next/headers";
import { localizeProduct, localizeCategories } from "@/i18n/catalog";
import { translate } from "@/i18n/messages";

export default function SinglePage({ params }: { params: { slug: string } }) {
  const locale = headers().get("x-arngren-locale") === "en" ? "en" : "nb";
  const originalProduct = getProductBySlug(params.slug);
  if (!originalProduct) notFound();
  const product = localizeProduct(originalProduct, locale);
  const category = localizeCategories(getCategories(), locale).find((c) => c.id === product.categoryId);
  const related = getRelatedProducts(product, 4);
  const discontinued = product.availability === "discontinued";
  const shippingText = product.shippingOnRequest ? (locale === "nb" ? "Pris oppgis separat" : "Quoted individually") : product.shippingPriceMinor ? `${formatMoney(product.shippingPriceMinor, product.currency, locale)} ${locale === "nb" ? "hjemlevering" : "home delivery"}` : `${formatMoney(19900, "NOK", locale)} ${locale === "nb" ? "standardfrakt" : "standard shipping"}`;
  const facts: [string, string][] = [
    ...(product.itemNo ? ([[translate(locale, "itemNo"), product.itemNo]] as [string, string][]) : []),
    ...(product.ageRange ? ([[translate(locale, "age"), product.ageRange]] as [string, string][]) : []),
    ...(product.roadLegal ? ([[translate(locale, "roadUse"), translate(locale, "roadUse")]] as [string, string][]) : []),
    ...(product.licence ? ([[translate(locale, "licence"), product.licence]] as [string, string][]) : []),
    [translate(locale, "shipping"), shippingLabel(product)],
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 md:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-ink/70">
        <Link href="/" className="hover:text-brand">{translate(locale, "home")}</Link> <span className="mx-1">›</span>
        {category && (<><Link href={`/list?cat=${category.slug}`} className="hover:text-brand">{category.name}</Link> <span className="mx-1">›</span></>)}
        <span>{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductImages items={product.images} />
        <div className="flex flex-col gap-5">
          <div>
            <h1 className="text-3xl font-extrabold md:text-4xl">{product.name}</h1>
            {product.subtitle && <p className="mt-2 text-ink/70">{product.subtitle}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <p className="text-3xl font-extrabold">
              {product.priceFrom && <span className="mr-2 text-base font-medium text-ink/60">{translate(locale, "from")}</span>}
              {formatMoney(product.priceMinor, product.currency, locale)}
            </p>
            <AvailabilityBadge availability={product.availability} />
            {product.compareAtPriceMinor && (
              <p className="text-sm text-ink/50">
                {translate(locale, "guidePrice")} <span className="line-through">{formatMoney(product.compareAtPriceMinor, product.currency, locale)}</span>
              </p>
            )}
          </div>

          {discontinued ? (
            <div className="rounded-2xl border border-line bg-white p-5 text-sm">
              <p className="font-semibold">{translate(locale, "discontinuedCopy")}</p>
              <p className="mt-1 text-ink/70">{translate(locale, "discontinuedHelp")}</p>
              <a href={`mailto:${company.email}?subject=${encodeURIComponent(`Replacement for ${product.name}`)}`} className="mt-3 inline-block rounded-xl bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark">
                {translate(locale, "askReplacement")}
              </a>
            </div>
          ) : (
            <Add
              productId={product.id}
              maxQuantity={product.stockQuantity ?? (product.availability === "out_of_stock" ? 0 : 99)}
              confirmOnOrder={product.availability === "unverified"}
            />
          )}

          <dl className="grid gap-x-6 gap-y-2 rounded-2xl border border-line bg-white p-4 text-sm sm:grid-cols-2">
            {facts.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 sm:block">
                <dt className="text-ink/60">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="grid grid-cols-3 gap-3 rounded-2xl border border-line bg-white p-4 text-xs">
            {assurances.map((a) => {
              const Icon = trustIcons[a.icon];
              return (
                <div key={a.title} className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-left">
                  <Icon className="h-6 w-6 shrink-0" />
                  <div>
                    <p className="font-semibold">{a.icon === "truck" ? translate(locale, "trustDelivery") : a.icon === "shield" ? translate(locale, "trustWarranty") : (locale === "nb" ? "14 dagers returrett" : "14-day return right")}</p>
                    <p className="text-ink/60">{a.icon === "truck" ? translate(locale, "afterPaymentShort") : a.icon === "shield" ? translate(locale, "onAllGoods") : (locale === "nb" ? "Original stand" : "Original condition")}</p>
                  </div>
                </div>
              );
            })}
          </div>
          {product.sourceUrl && (
            <a href={product.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-ink/50 underline underline-offset-4 hover:text-brand">
              {translate(locale, "originalListing")}
            </a>
          )}
        </div>
      </div>

      <ProductTabs description={product.description} specifications={product.specifications} sku={product.sku} />
      <p className="mt-2 text-xs text-ink/50">{translate(locale, "stockNotice")}</p>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-extrabold">{translate(locale, "youMayLike")}</h2>
          <ProductList products={related} />
        </section>
      )}
    </main>
  );
}
