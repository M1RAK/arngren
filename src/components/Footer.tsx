"use client";
import Link from "next/link";
import { useT } from "@/i18n/LocaleProvider";

export default function Footer() {
  const t = useT();
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3 md:px-8">
        <div>
          <Link href="/" className="text-2xl font-extrabold tracking-wide">ARNGREN<span className="text-brand">.</span></Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/60">{t("footerCopy")}</p>
        </div>
        <div>
          <h2 className="font-semibold">{t("allProducts")}</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
            <Link href="/list">{t("allProducts")}</Link>
            <Link href="/list?cat=electric-vehicles">{t("electricVehicles")}</Link>
            <Link href="/list?cat=electronics">{t("electronics")}</Link>
            <Link href="/list?cat=outdoor-leisure">{t("outdoorLeisure")}</Link>
          </div>
        </div>
        <div>
          <h2 className="font-semibold">{t("prototypeNotice")}</h2>
          <p className="mt-4 text-sm leading-6 text-white/60">
            {t("footerNotice")}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Arngren redesign concept. Independent prototype.
      </div>
    </footer>
  );
}
