export type CurrencyCode = "NOK";

export type ProductAvailability = "in_stock" | "low_stock" | "out_of_stock" | "preorder" | "unverified";

export type ProductCondition = "new" | "used" | "refurbished";

export type ProductImage = {
  src: string;
  alt: string;
  isPrimary?: boolean;
};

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
  name: string;
  subtitle?: string;
  description: string;
  categoryId: string;
  brand?: string;
  priceMinor: number;
  compareAtPriceMinor?: number;
  currency: CurrencyCode;
  availability: ProductAvailability;
  condition: ProductCondition;
  stockQuantity?: number;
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
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  availability?: ProductAvailability;
  condition?: ProductCondition;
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
