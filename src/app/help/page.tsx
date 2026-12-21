import Link from "next/link";
import { company, policies } from "@/data/site";

const rows: [string, string][] = [
  ["Delivery", policies.delivery],
  ["Shipping cost", "NOK 199 standard, or the price shown on the product. Large items are quoted individually."],
  ["Warranty", policies.warranty],
  ["Returns", policies.returns],
  ["Old electronics", policies.takeBack],
  ["RC & hobby", policies.ageNotice],
];

export default function HelpPage() {
  return (
    <main className="mx-auto min-h-[50vh] max-w-3xl px-4 py-14">
      <h1 className="text-3xl font-extrabold">Help &amp; support</h1>
      <dl className="mt-8 divide-y divide-line rounded-2xl border border-line bg-white">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 p-4 sm:grid-cols-[160px_1fr]">
            <dt className="font-semibold">{k}</dt>
            <dd className="text-sm text-ink/80">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 text-sm text-ink/80">
        {company.name}, {company.address}. Phone {company.phone} ({company.phoneHours}), mobile/SMS {company.mobile},{" "}
        <a className="text-brand underline" href={`mailto:${company.email}`}>{company.email}</a>. Org. no. {company.orgNo}.
      </p>
      <Link href="/list" className="mt-8 inline-block rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white">Browse products</Link>
    </main>
  );
}
