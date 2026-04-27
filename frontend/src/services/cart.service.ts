import { apiRequest } from "./api";
import type { AddCartItemPayload, Cart, CartItem } from "@/types";

export const cartService = {
  current: () => apiRequest<Cart>("/cart/"),
  clear: () => apiRequest<Cart>("/cart/", { method: "DELETE" }),
  addItem: (payload: AddCartItemPayload) =>
    apiRequest<CartItem>("/cart/items/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateItem: (id: number, quantity: number) =>
    apiRequest<CartItem>(`/cart/items/${id}/`, {
      method: "PATCH",
      body: JSON.stringify({ quantity }),
    }),
  removeItem: (id: number) => apiRequest<void>(`/cart/items/${id}/`, { method: "DELETE" }),
};
