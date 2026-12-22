"use client";
import { useState } from "react";
import { useT } from "@/i18n/LocaleProvider";

const tabs = ["Description", "Specifications", "Reviews"] as const;

export default function ProductTabs({
  description,
  specifications,
  sku,
}: {
  description: string;
  specifications: Record<string, string>;
  sku: string;
}) {
  const tr = useT();
  const [tab, setTab] = useState<(typeof tabs)[number]>("Description");
  return (
    <div className="mt-10">
      <div role="tablist" className="flex gap-2 border-b border-line">
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`rounded-t-lg px-5 py-3 text-sm font-semibold ${tab === t ? "border-b-2 border-brand bg-white text-ink" : "text-ink/60"}`}
          >
            {t === "Description" ? tr("description") : t === "Specifications" ? tr("specifications") : tr("reviews")}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="py-6 text-sm leading-7">
        {tab === "Description" && <p className="max-w-3xl text-ink/80">{description}</p>}
        {tab === "Specifications" && (
          <>
            <dl className="max-w-xl divide-y divide-line">
              {Object.entries(specifications).map(([key, value]) => (
                <div className="flex justify-between gap-4 py-3" key={key}>
                  <dt className="text-ink/60">{key}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-ink/50">SKU: {sku}</p>
          </>
        )}
        {tab === "Reviews" && <p className="text-ink/60">{tr("noReviews")}</p>}
      </div>
    </div>
  );
}
