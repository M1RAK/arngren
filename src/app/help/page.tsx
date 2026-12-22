import Link from "next/link";
import { company, policies } from "@/data/site";
import { headers } from "next/headers";
import { translate } from "@/i18n/messages";

export default function HelpPage() {
  const locale = headers().get("x-arngren-locale") === "en" ? "en" : "nb";
  const rows: [string,string][] = locale === "nb" ? [["Levering",translate(locale,"deliveryPolicy")],["Fraktkostnad",translate(locale,"shippingCostPolicy")],["Garanti",translate(locale,"warrantyPolicy")],["Retur",translate(locale,"returnsPolicy")],["Gamle elektriske produkter",translate(locale,"takeBackPolicy")],["RC og hobby",translate(locale,"agePolicy")]] : [["Delivery",policies.delivery],["Shipping cost",translate(locale,"shippingCostPolicy")],["Warranty",policies.warranty],["Returns",policies.returns],["Old electronics",policies.takeBack],["RC & hobby",policies.ageNotice]];
  return (
    <main className="mx-auto min-h-[50vh] max-w-3xl px-4 py-14">
      <h1 className="text-3xl font-extrabold">{translate(locale, "helpTitle")}</h1>
      <dl className="mt-8 divide-y divide-line rounded-2xl border border-line bg-white">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 p-4 sm:grid-cols-[160px_1fr]">
            <dt className="font-semibold">{k}</dt>
            <dd className="text-sm text-ink/80">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 text-sm text-ink/80">
        {company.name}, {company.address}. {locale === "nb" ? "Telefon" : "Phone"} {company.phone} ({locale === "nb" ? "Man–fre" : "Mon–Fri"} 09–17), {locale === "nb" ? "mobil/SMS" : "mobile/SMS"} {company.mobile},{" "}
        <a className="text-brand underline" href={`mailto:${company.email}`}>{company.email}</a>. {locale === "nb" ? "Org.nr." : "Org. no."} {company.orgNo}.
      </p>
      <Link href="/list" className="mt-8 inline-block rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white">{translate(locale, "browseProducts")}</Link>
    </main>
  );
}
