import { apiRequest, toQuery } from "./api";
import type { PaginatedResponse, Product, ProductDetail, ProductFilters } from "@/types";

export const productsService = {
  list: (filters: ProductFilters = {}) =>
    apiRequest<PaginatedResponse<Product>>(`/products/${toQuery(filters)}`, { auth: false }),
  detail: (slug: string) => apiRequest<ProductDetail>(`/products/${slug}/`, { auth: false }),
};
