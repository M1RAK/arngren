"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useT } from "@/i18n/LocaleProvider";

type Cat = { slug: string; name: string; productCount?: number };

type TypeOpt = { name: string; count: number; label?: string };

export default function FilterSidebar({ categories, types = [] }: { categories: Cat[]; types?: TypeOpt[] }) {
  const router = useRouter();
  const t = useT();
  const search = useSearchParams();
  const active = search.get("cat");
  const activeType = search.get("type");

  const update = (mutate: (p: URLSearchParams) => void) => {
    const params = new URLSearchParams(search.toString());
    mutate(params);
    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `/list?${qs}` : "/list");
  };

  const setPrice = (key: "min" | "max", value: string) =>
    update((p) => (value ? p.set(key, value) : p.delete(key)));

  const input =
    "w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand/40";

  return (
    <aside className="space-y-8 text-sm">
      <div>
        <h2 className="mb-4 font-bold">{t("filterCategory")}</h2>
        <ul className="space-y-3">
          {categories.map((c) => (
            <li key={c.slug}>
              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded accent-brand"
                  checked={active === c.slug}
                  onChange={(e) => update((p) => (e.target.checked ? p.set("cat", c.slug) : p.delete("cat")))}
                />
                <span>
                  {c.name} <span className="text-ink/50">({c.productCount ?? 0})</span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </div>
      {types.length > 0 && (
        <div>
          <h2 className="mb-4 font-bold">{t("productType")}</h2>
          <ul className="space-y-3">
            {types.map((t) => (
              <li key={t.name}>
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded accent-brand"
                    checked={activeType === t.name}
                    onChange={(e) => update((p) => (e.target.checked ? p.set("type", t.name) : p.delete("type")))}
                  />
                  <span>
                    {t.label ?? t.name} <span className="text-ink/50">({t.count})</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div>
        <h2 className="mb-4 font-bold">{t("priceRange")}</h2>
        <div className="grid grid-cols-2 gap-3">
          <input aria-label="Minimum price in NOK" type="number" min="0" placeholder="0" defaultValue={search.get("min") || ""} onBlur={(e) => setPrice("min", e.target.value)} className={input} />
          <input aria-label="Maximum price in NOK" type="number" min="0" placeholder="Any" defaultValue={search.get("max") || ""} onBlur={(e) => setPrice("max", e.target.value)} className={input} />
        </div>
        {(search.has("min") || search.has("max") || active || activeType) && (
          <button onClick={() => router.push("/list")} className="mt-4 text-brand underline underline-offset-4">
            {t("clearFilters")}
          </button>
        )}
      </div>
    </aside>
  );
}
