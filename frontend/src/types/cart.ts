import type { Product } from "./product";

export type CartItem = {
  id: number;
  product: Product;
  quantity: number;
  unit_price: string;
  subtotal: string;
  created_at: string;
  updated_at: string;
};

export type Cart = {
  id: number;
  items: CartItem[];
  total_price: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type AddCartItemPayload = {
  product_id: number;
  quantity: number;
};
