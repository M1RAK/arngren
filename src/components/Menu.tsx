"use client";
import Link from "next/link";
import { useState } from "react";
import { MenuIcon } from "./Icons";

type Cat = { slug: string; name: string };

export default function Menu({ categories }: { categories: Cat[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <div>
      <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="p-1">
        <MenuIcon className="h-6 w-6" />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 flex w-full flex-col gap-1 border-b border-line bg-cream p-4 text-base shadow-lg">
          <Link onClick={close} href="/list" className="rounded-lg px-3 py-3 font-semibold hover:bg-sand">
            All categories
          </Link>
          {categories.map((c) => (
            <Link key={c.slug} onClick={close} href={`/list?cat=${c.slug}`} className="rounded-lg px-3 py-3 hover:bg-sand">
              {c.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
