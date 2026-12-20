import Link from "next/link";
import Logo from "./Logo";
import Menu from "./Menu";
import SearchBar from "./SearchBar";
import NavIcons from "./NavIcons";
import { MenuIcon, TruckIcon } from "./Icons";
import { getCategories } from "@/lib/catalog";
import { shippingBadge } from "@/data/site";

export default function Navbar() {
  const categories = getCategories();
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 md:h-[72px] md:gap-8 md:px-8">
        <div className="lg:hidden">
          <Menu categories={categories} />
        </div>
        <Link href="/" aria-label="Arngren home" className="shrink-0">
          <Logo />
        </Link>
        <div className="hidden flex-1 md:block md:max-w-xl">
          <SearchBar />
        </div>
        <div className="ml-auto">
          <NavIcons />
        </div>
      </div>
      <nav className="hidden border-t border-line/70 lg:block" aria-label="Categories">
        <div className="mx-auto flex h-12 max-w-7xl items-center gap-8 px-8 text-sm">
          <Link href="/list" className="flex items-center gap-2 font-semibold">
            <MenuIcon className="h-5 w-5" /> All categories
          </Link>
          {categories.map((c) => (
            <Link key={c.slug} href={`/list?cat=${c.slug}`} className="hover:text-brand">
              {c.name}
            </Link>
          ))}
          <span className="ml-auto flex items-center gap-2 rounded-full bg-brand/15 px-4 py-1.5 text-xs font-semibold text-brand-dark">
            <TruckIcon className="h-4 w-4" /> {shippingBadge}
          </span>
        </div>
      </nav>
      <div className="px-4 pb-3 md:hidden">
        <SearchBar />
      </div>
    </header>
  );
}
