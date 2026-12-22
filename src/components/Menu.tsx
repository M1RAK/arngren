"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Logo from "./Logo";
import { ChevronRightIcon, CloseIcon, MenuIcon } from "./Icons";
import { useT } from "@/i18n/LocaleProvider";

type Cat = { slug: string; name: string };

/**
 * Mobile drawer. It is rendered in a portal on <body>: the sticky header uses
 * backdrop-blur, which turns the header into the containing block for any
 * `position: fixed` child and would clip a drawer rendered inside it.
 */
export default function Menu({ categories }: { categories: Cat[] }) {
  const [open, setOpen] = useState(false);
  const t = useT();
  const [mounted, setMounted] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkCls = "flex items-center justify-between rounded-xl px-3 py-3.5 text-base hover:bg-sand";

  return (
    <>
      <button
        type="button"
        aria-label={t("openMenu")}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full hover:bg-sand"
      >
        <MenuIcon className="h-6 w-6" />
      </button>
      {mounted && open &&
        createPortal(
          <div className="fixed inset-0 z-50">
            <button type="button" aria-label={t("closeMenu")} onClick={close} className="absolute inset-0 bg-ink/40" />
            <nav id="mobile-menu" aria-label="Main menu" className="absolute left-0 top-0 flex h-full w-[min(86vw,340px)] flex-col overflow-y-auto bg-cream p-4 shadow-2xl">
              <div className="mb-4 flex items-center justify-between">
                <Logo />
                <button type="button" aria-label={t("closeMenu")} onClick={close} className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-sand">
                  <CloseIcon className="h-6 w-6" />
                </button>
              </div>
              <Link onClick={close} href="/list" className={`${linkCls} font-semibold`}>
                {t("allProducts")} <ChevronRightIcon className="h-4 w-4 text-ink/40" />
              </Link>
              {categories.map((c) => (
                <Link key={c.slug} onClick={close} href={`/list?cat=${c.slug}`} className={linkCls}>
                  {c.name} <ChevronRightIcon className="h-4 w-4 text-ink/40" />
                </Link>
              ))}
              <div className="mt-auto border-t border-line pt-4 text-sm text-ink/70">
                <Link onClick={close} href="/help" className="block py-2">{t("helpSupport")}</Link>
                <Link onClick={close} href="/profile" className="block py-2">{t("myAccount")}</Link>
              </div>
            </nav>
          </div>,
          document.body,
        )}
    </>
  );
}
