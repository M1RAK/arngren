export type CurrencyCode = "NOK";

export type ProductAvailability =
  | "in_stock"
  | "low_stock"
  | "out_of_stock"
  | "preorder"
  | "unverified" // listed on arngren.net; availability and price are confirmed when the order is processed
  | "discontinued"; // marked "Utgått" on arngren.net

export type ProductCondition = "new" | "used" | "refurbished";

export type ProductImage = { src: string; alt: string; isPrimary?: boolean };

export type ProductVariant = {
  id: string;
  name: string;
  sku?: string;
  priceMinor?: number;
  availability: ProductAvailability;
  stockQuantity?: number;
};

export type Product = {
  id: string;
  slug: string;
  sku: string;
  /** Arngren's own "Best.nr." Not unique on the source site (a few numbers are reused). */
  itemNo?: string;
  name: string;
  subtitle?: string;
  description: string;
  categoryId: string;
  /** Sub-grouping inside a category, used for the "Product type" filter. */
  productType?: string;
  brand?: string;
  priceMinor: number;
  /** True when the source says "fra kr." (from price). */
  priceFrom?: boolean;
  /** Manufacturer's guide price ("Veiledende pris") when the source shows one. */
  compareAtPriceMinor?: number;
  currency: CurrencyCode;
  availability: ProductAvailability;
  condition: ProductCondition;
  stockQuantity?: number;
  ageRange?: string;
  /** Marked "Godkjent" (approved for public roads) on the source. */
  roadLegal?: boolean;
  /** Licence / minimum-age note, e.g. "16 years + moped licence". */
  licence?: string;
  /** Fixed delivery price stated on the product ("frakt levert hjem kr. 998"). */
  shippingPriceMinor?: number;
  /** Source says "Be om fraktpris": shipping is quoted individually. */
  shippingOnRequest?: boolean;
  sourceUrl?: string;
  images: ProductImage[];
  specifications: Record<string, string>;
  tags: string[];
  featured?: boolean;
  newArrival?: boolean;
  variants?: ProductVariant[];
  createdAt: string;
  updatedAt: string;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount?: number;
};

export type ProductQuery = {
  category?: string;
  type?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  availability?: ProductAvailability;
  condition?: ProductCondition;
  includeDiscontinued?: boolean;
  sort?: "featured" | "newest" | "price-asc" | "price-desc" | "name-asc";
  page?: number;
  pageSize?: number;
};

export type ProductPage = {
  items: Product[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};
