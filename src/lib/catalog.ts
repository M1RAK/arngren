import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { Category, Product, ProductPage, ProductQuery } from "@/types/catalog";
import { localizeProduct } from "@/i18n/catalog";

const DEFAULT_PAGE_SIZE = 12;

/** Discontinued products stay reachable by URL but are hidden from browsing. */
const browsable = () => products.filter((p) => p.availability !== "discontinued");

export function getCategories(): Category[] {
  return categories.map((category) => ({
    ...category,
    productCount: browsable().filter((product) => product.categoryId === category.id).length,
  }));
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return getCategories().find((category) => category.slug === slug);
}

export function getProductTypes(categoryId?: string): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of browsable()) {
    if (!p.productType || (categoryId && p.categoryId !== categoryId)) continue;
    counts.set(p.productType, (counts.get(p.productType) ?? 0) + 1);
  }
  return [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getFeaturedProducts(limit?: number): Product[] {
  const featured = browsable().filter((product) => product.featured);
  return typeof limit === "number" ? featured.slice(0, limit) : featured;
}

export function getNewArrivals(limit?: number): Product[] {
  const arrivals = browsable()
    .filter((product) => product.newArrival)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return typeof limit === "number" ? arrivals.slice(0, limit) : arrivals;
}

export function queryProducts(query: ProductQuery = {}): ProductPage {
  const pageSize = Math.max(1, query.pageSize ?? DEFAULT_PAGE_SIZE);
  const requestedPage = Number.isFinite(query.page) ? (query.page ?? 1) : 1;
  const page = Math.max(1, requestedPage);
  const search = query.search?.trim().toLocaleLowerCase();

  let result = (query.includeDiscontinued ? products : browsable()).filter((product) => {
    const categoryMatches = !query.category || query.category === "all" || product.categoryId === query.category;
    const typeMatches = !query.type || product.productType === query.type;
    const localized = search ? localizeProduct(product, "nb") : product;
    const searchMatches =
      !search ||
      [product.name, product.subtitle, product.description, localized.name, localized.subtitle, localized.description, product.brand, product.sku, product.itemNo, ...product.tags]
        .filter(Boolean)
        .some((value) => value!.toLocaleLowerCase().includes(search));
    const minMatches = query.minPrice === undefined || product.priceMinor >= query.minPrice;
    const maxMatches = query.maxPrice === undefined || product.priceMinor <= query.maxPrice;
    const availabilityMatches = !query.availability || product.availability === query.availability;
    const conditionMatches = !query.condition || product.condition === query.condition;
    return categoryMatches && typeMatches && searchMatches && minMatches && maxMatches && availabilityMatches && conditionMatches;
  });

  switch (query.sort ?? "featured") {
    case "newest":
      result = result.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
    case "price-asc":
      result = result.sort((a, b) => a.priceMinor - b.priceMinor);
      break;
    case "price-desc":
      result = result.sort((a, b) => b.priceMinor - a.priceMinor);
      break;
    case "name-asc":
      result = result.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      result = result.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }

  const total = result.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  return { items: result.slice(start, start + pageSize), total, page: safePage, pageSize, totalPages };
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return browsable()
    .filter((item) => item.categoryId === product.categoryId && item.id !== product.id)
    .sort((a, b) => Number(b.productType === product.productType) - Number(a.productType === product.productType))
    .slice(0, limit);
}
