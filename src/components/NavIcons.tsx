"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import CartModal from "./CartModal";
import { CartIcon, HelpIcon, UserIcon } from "./Icons";
import { useCartStore } from "@/hooks/useCartStore";
import { useWishlistStore } from "@/hooks/useWishlistStore";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useT } from "@/i18n/LocaleProvider";

export default function NavIcons() {
  const [open, setOpen] = useState(false);
  const t = useT();
  const items = useCartStore((s) => s.items);
  const hydrated = useCartStore((s) => s.hydrated);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    useCartStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
  }, []);

  const item = "flex h-11 items-center gap-2 whitespace-nowrap rounded-full px-2 hover:text-brand md:px-3";

  return (
    <div className="relative flex items-center text-sm font-medium">
      <LanguageSwitcher />
      <Link href="/profile" aria-label="My account" className={item}>
        <UserIcon className="h-6 w-6" />
        <span className="hidden lg:inline">{t("myAccount")}</span>
      </Link>
      <Link href="/help" aria-label="Help" className={`${item} hidden sm:flex`}>
        <HelpIcon className="h-6 w-6" />
        <span className="hidden lg:inline">{t("help")}</span>
      </Link>
      <button type="button" aria-label={`Open cart, ${hydrated ? count : 0} items`} onClick={() => setOpen((v) => !v)} className={`${item} relative`}>
        <CartIcon className="h-7 w-7" />
        <span className="absolute right-0 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] font-bold text-white">
          {hydrated ? count : 0}
        </span>
      </button>
      {open && <CartModal onClose={() => setOpen(false)} />}
    </div>
  );
}
