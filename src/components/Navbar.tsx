import Link from "next/link";
import Logo from "./Logo";
import Menu from "./Menu";
import SearchBar from "./SearchBar";
import NavIcons from "./NavIcons";
import { MenuIcon, TruckIcon } from "./Icons";
import { getCategories } from "@/lib/catalog";
import { shippingBadge } from "@/data/site";
import { headers } from "next/headers";
import { localizeCategories } from "@/i18n/catalog";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Navbar() {
  const locale = headers().get("x-arngren-locale") === "en" ? "en" : "nb";
  const categories = localizeCategories(getCategories(), locale);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 md:h-[72px] md:gap-8 md:px-8">
        <div className="lg:hidden">
          <Menu categories={categories} />
        </div>
        <Link href="/" aria-label="Arngren home" className="shrink-0">
          <Logo />
        </Link>
        <div className="hidden min-w-0 flex-1 md:block md:max-w-xl">
          <SearchBar />
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <LanguageSwitcher />
          <NavIcons />
        </div>
      </div>
      <nav className="hidden border-t border-line/70 lg:block" aria-label="Categories">
        <div className="mx-auto flex h-12 max-w-7xl items-center gap-6 px-8 text-[13px] xl:text-sm">
          <Link href="/list" className="flex shrink-0 items-center gap-2 whitespace-nowrap font-semibold">
            <MenuIcon className="h-5 w-5" /> {locale === "nb" ? "Alle kategorier" : "All categories"}
          </Link>
          {/* scrolls instead of wrapping when the viewport is tight */}
          <div className="scrollbar-hide flex min-w-0 flex-1 items-center gap-6 overflow-x-auto whitespace-nowrap">
            {categories.map((c) => (
              <Link key={c.slug} href={`/list?cat=${c.slug}`} className="shrink-0 hover:text-brand">
                {c.name}
              </Link>
            ))}
          </div>
          <span className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-brand/15 px-4 py-1.5 text-xs font-semibold text-brand-dark xl:flex">
            <TruckIcon className="h-4 w-4" /> {locale === "nb" ? "Levering i løpet av 2–5 dager" : shippingBadge}
          </span>
        </div>
      </nav>
      <div className="px-4 pb-3 md:hidden">
        <SearchBar />
      </div>
    </header>
  );
}
