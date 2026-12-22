import Link from "next/link";
import { Suspense } from "react";
import CategoryList from "@/components/CategoryList";
import FilterSidebar from "@/components/FilterSidebar";
import ProductList from "@/components/ProductList";
import Slider, { type HeroSlide } from "@/components/Slider";
import TrustBar from "@/components/TrustBar";
import { ArrowRightIcon } from "@/components/Icons";
import { getCategories, getFeaturedProducts, getProductById } from "@/lib/catalog";
import { headers } from "next/headers";
import { localizeCategories } from "@/i18n/catalog";
import { translate } from "@/i18n/messages";

const pick = (ids: string[]) =>
  ids.flatMap((id) => {
    const p = getProductById(id);
    return p ? [{ src: p.images[0].src, alt: p.name }] : [];
  });

const slides: HeroSlide[] = [
  { title: "Discover something different.", copy: "Electric vehicles, gadgets, robots and curiosities, all in one place.", cta: "Explore products", href: "/list", images: pick(["ev-k-porsche", "ev-fb-1500", "ev-k-g63"]) },
  { title: "Electric freedom.", copy: "Scooters, fatbikes and clever ways to get around.", cta: "Shop electric vehicles", href: "/list?cat=electric-vehicles", images: pick(["ev-harley", "ev-fb-pink", "ev-3hjul"]) },
  { title: "Kids’ electric cars.", copy: "Licensed ride-ons for ages 1 and up, from remote-controlled to 4WD.", cta: "Shop kids’ cars", href: `/list?cat=electric-vehicles&type=${encodeURIComponent("Kids' electric cars")}`, images: pick(["ev-k-q7", "ev-k-willy", "ev-k-corvette"]) },
];

export default function HomePage() {
  const locale = headers().get("x-arngren-locale") === "en" ? "en" : "nb";
  const categories = localizeCategories(getCategories(), locale);
  return (
    <main>
      <Slider slides={slides} />
      <div className="mt-5">
        <CategoryList />
      </div>
      <section className="mx-auto mt-10 grid max-w-7xl gap-8 px-4 md:px-8 lg:grid-cols-[240px_minmax(0,1fr)]">
        <div className="hidden lg:sticky lg:top-36 lg:block lg:self-start">
          <Suspense fallback={null}>
            <FilterSidebar categories={categories} />
          </Suspense>
        </div>
        <div className="min-w-0">
          <div className="mb-5 flex items-end justify-between gap-4">
            <h2 className="text-2xl font-extrabold sm:text-3xl">{translate(locale, "popular")}</h2>
            <Link href="/list" className="flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-medium text-brand underline underline-offset-4">
              {translate(locale, "seeAll")} <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          {/* three full rows at xl (4 columns) before any promises */}
          <ProductList products={getFeaturedProducts(12)} />
        </div>
      </section>
      <TrustBar />
    </main>
  );
}
