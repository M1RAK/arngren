import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { Category, Product, ProductPage, ProductQuery } from "@/types/catalog";

const DEFAULT_PAGE_SIZE = 12;

export function getCategories(): Category[] {
  return categories.map((category) => ({
    ...category,
    productCount: products.filter((product) => product.categoryId === category.id).length,
  }));
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return getCategories().find((category) => category.slug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getFeaturedProducts(limit?: number): Product[] {
  const featured = products.filter((product) => product.featured);
  return typeof limit === "number" ? featured.slice(0, limit) : featured;
}

export function getNewArrivals(limit?: number): Product[] {
  const arrivals = [...products]
    .filter((product) => product.newArrival)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return typeof limit === "number" ? arrivals.slice(0, limit) : arrivals;
}

export function queryProducts(query: ProductQuery = {}): ProductPage {
  const pageSize = Math.max(1, query.pageSize ?? DEFAULT_PAGE_SIZE);
  const requestedPage = Number.isFinite(query.page) ? (query.page ?? 1) : 1;
  const page = Math.max(1, requestedPage);
  const search = query.search?.trim().toLocaleLowerCase();

  let result = products.filter((product) => {
    const categoryMatches =
      !query.category || query.category === "all" || product.categoryId === query.category;
    const searchMatches =
      !search ||
      [product.name, product.subtitle, product.description, product.brand, product.sku, ...product.tags]
        .filter(Boolean)
        .some((value) => value!.toLocaleLowerCase().includes(search));
    const minMatches = query.minPrice === undefined || product.priceMinor >= query.minPrice;
    const maxMatches = query.maxPrice === undefined || product.priceMinor <= query.maxPrice;
    const availabilityMatches = !query.availability || product.availability === query.availability;
    const conditionMatches = !query.condition || product.condition === query.condition;

    return categoryMatches && searchMatches && minMatches && maxMatches && availabilityMatches && conditionMatches;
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

  return {
    items: result.slice(start, start + pageSize),
    total,
    page: safePage,
    pageSize,
    totalPages,
  };
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((item) => item.categoryId === product.categoryId && item.id !== product.id)
    .slice(0, limit);
}
