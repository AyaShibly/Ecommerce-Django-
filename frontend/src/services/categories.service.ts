import { apiRequest } from "./api";
import type { Category, PaginatedResponse } from "@/types";

export const categoriesService = {
  list: () => apiRequest<PaginatedResponse<Category>>("/categories/", { auth: false }),
  detail: (slug: string) => apiRequest<Category>(`/categories/${slug}/`, { auth: false }),
};
