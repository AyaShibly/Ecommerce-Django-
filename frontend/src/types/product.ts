import type { Category } from "./category";
import type { Review } from "./review";

export type ProductVariant = {
  id: number;
  size: string;
  sku: string;
  price: string;
  stock: number;
  is_active: boolean;
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  price: string;
  stock: number;
  image: string | null;
  category: Category;
  is_active: boolean;
  product_type: string;
  average_rating: number | null;
  review_count: number;
  created_at: string;
};

export type ProductDetail = Product & {
  description: string;
  suitable_skin_types: string[];
  target_concerns: string[];
  is_for_sensitive_skin: boolean;
  step_order: number;
  variants: ProductVariant[];
  reviews: Review[];
  updated_at: string;
};

export type ProductFilters = {
  search?: string;
  category?: string;
  available?: boolean;
  min_price?: string;
  max_price?: string;
  ordering?: string;
  page?: number;
};
