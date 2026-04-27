import { apiRequest } from "./api";
import type { CheckoutPayload, DiscountPreview, Order, PaginatedResponse } from "@/types";

export const ordersService = {
  list: () => apiRequest<PaginatedResponse<Order>>("/orders/"),
  detail: (id: string | number) => apiRequest<Order>(`/orders/${id}/`),
  checkout: (payload: CheckoutPayload) =>
    apiRequest<Order>("/orders/checkout/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  previewDiscount: (discount_code: string) =>
    apiRequest<DiscountPreview>("/orders/discount-preview/", {
      method: "POST",
      body: JSON.stringify({ discount_code }),
    }),
  cancel: (id: string | number) => apiRequest<Order>(`/orders/${id}/cancel/`, { method: "POST" }),
};
