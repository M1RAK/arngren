"use client";
import { trustItems } from "@/data/site";
import { trustIcons } from "./Icons";
import { useT } from "@/i18n/LocaleProvider";

export default function TrustBar() {
  const t = useT();
  return (
    <section className="mt-16 border-t border-line bg-sand/60">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 md:grid-cols-3 md:px-8">
        {trustItems.map((item) => {
          const Icon = trustIcons[item.icon];
          return (
            <div key={(item.icon === "truck" ? t("trustDelivery") : item.icon === "shield" ? t("trustWarranty") : item.title)} className="flex items-center gap-4 md:justify-center">
              <Icon className="h-8 w-8" />
              <div>
                <p className="font-bold">{item.icon === "truck" ? t("trustDelivery") : item.icon === "shield" ? t("trustWarranty") : t("realPeople")}</p>
                <p className="text-sm text-ink/70">{(item.icon === "truck" ? t("afterPaymentShort") : item.icon === "shield" ? t("onAllGoods") : t("callHours"))}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
