"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import CartModal from "./CartModal";
import { CartIcon, HelpIcon, UserIcon } from "./Icons";
import { useCartStore } from "@/hooks/useCartStore";
import { useWishlistStore } from "@/hooks/useWishlistStore";

export default function NavIcons() {
  const [open, setOpen] = useState(false);
  const items = useCartStore((s) => s.items);
  const hydrated = useCartStore((s) => s.hydrated);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    useCartStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
  }, []);

  return (
    <div className="relative flex items-center gap-4 text-sm font-medium md:gap-6">
      <Link href="/profile" aria-label="My account" className="flex items-center gap-2 hover:text-brand">
        <UserIcon className="h-6 w-6" />
        <span className="hidden md:inline">My account</span>
      </Link>
      <Link href="/help" aria-label="Help" className="hidden items-center gap-2 hover:text-brand sm:flex">
        <HelpIcon className="h-6 w-6" />
        <span className="hidden md:inline">Help</span>
      </Link>
      <button type="button" aria-label="Open cart" onClick={() => setOpen((v) => !v)} className="relative p-1 hover:text-brand">
        <CartIcon className="h-7 w-7" />
        <span className="absolute -right-1.5 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] font-bold text-white">
          {hydrated ? count : 0}
        </span>
      </button>
      {open && <CartModal onClose={() => setOpen(false)} />}
    </div>
  );
}
