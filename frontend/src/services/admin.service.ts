import { apiRequest, toQuery } from "./api";
import type {
  AdminContactMessage,
  AdminDiscountCode,
  AdminQuizContent,
  AdminDashboard,
  AdminOrder,
  AdminProduct,
  AdminProductPayload,
  AdminQuizResult,
  AdminUser,
  PaginatedResponse,
} from "@/types";

function buildProductFormData(payload: AdminProductPayload) {
  const formData = new FormData();
  formData.append("name", payload.name);
  formData.append("description", payload.description);
  formData.append("price", payload.price);
  formData.append("stock", payload.stock);
  formData.append("category_id", payload.category_id);
  formData.append("product_type", payload.product_type);
  formData.append("step_order", payload.step_order);
  formData.append("is_active", String(payload.is_active));
  formData.append("is_for_sensitive_skin", String(payload.is_for_sensitive_skin));
  formData.append("suitable_skin_types", JSON.stringify(payload.suitable_skin_types));
  formData.append("target_concerns", JSON.stringify(payload.target_concerns));
  if (payload.image) {
    formData.append("image", payload.image);
  }
  return formData;
}

export const adminService = {
  dashboard: () => apiRequest<AdminDashboard>("/admin/dashboard/"),
  users: () => apiRequest<PaginatedResponse<AdminUser>>("/admin/users/"),
  updateUserAccess: (id: number, payload: { is_staff?: boolean; is_superuser?: boolean; is_active?: boolean }) =>
    apiRequest<AdminUser>(`/admin/users/${id}/access/`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  orders: () => apiRequest<PaginatedResponse<AdminOrder>>("/admin/orders/"),
  updateOrder: (id: number, payload: { status: string; payment_status: string }) =>
    apiRequest<AdminOrder>(`/admin/orders/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  products: (page = 1) => apiRequest<PaginatedResponse<AdminProduct>>(`/admin/products/${toQuery({ page })}`),
  createProduct: (payload: AdminProductPayload) =>
    apiRequest<AdminProduct>("/admin/products/", {
      method: "POST",
      body: buildProductFormData(payload),
    }),
  updateProduct: (id: number, payload: AdminProductPayload) =>
    apiRequest<AdminProduct>(`/admin/products/${id}/`, {
      method: "PATCH",
      body: buildProductFormData(payload),
    }),
  deleteProduct: (id: number) =>
    apiRequest<void>(`/admin/products/${id}/`, {
      method: "DELETE",
    }),
  messages: () => apiRequest<PaginatedResponse<AdminContactMessage>>("/admin/messages/"),
  updateMessage: (id: number, payload: { is_resolved: boolean }) =>
    apiRequest<AdminContactMessage>(`/admin/messages/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  quizContent: () => apiRequest<AdminQuizContent>("/admin/quiz-content/"),
  updateQuizContent: (payload: AdminQuizContent) =>
    apiRequest<AdminQuizContent>("/admin/quiz-content/", {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  discountCodes: () => apiRequest<PaginatedResponse<AdminDiscountCode>>("/admin/discount-codes/"),
  createDiscountCode: (payload: Pick<AdminDiscountCode, "code" | "percentage" | "is_active">) =>
    apiRequest<AdminDiscountCode>("/admin/discount-codes/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateDiscountCode: (id: number, payload: Pick<AdminDiscountCode, "code" | "percentage" | "is_active">) =>
    apiRequest<AdminDiscountCode>(`/admin/discount-codes/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  deleteDiscountCode: (id: number) =>
    apiRequest<void>(`/admin/discount-codes/${id}/`, {
      method: "DELETE",
    }),
  quizResults: () => apiRequest<PaginatedResponse<AdminQuizResult>>("/admin/quiz-results/"),
};
