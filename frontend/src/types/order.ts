import type { Address } from "./address";

export type OrderStatus = "pending" | "paid" | "shipped" | "delivered" | "cancelled";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";
export type PaymentMethod = "cash_on_delivery";

export type OrderItem = {
  id: number;
  product: number | null;
  product_name: string;
  quantity: number;
  price_at_purchase: string;
  subtotal: string;
};

export type PaymentRecord = {
  id: number;
  provider: string;
  transaction_id: string;
  amount: string;
  status: PaymentStatus;
  created_at: string;
};

export type Order = {
  id: number;
  address: Address;
  status: OrderStatus;
  payment_status: PaymentStatus;
  payment_method: PaymentMethod;
  delivery_fee: string;
  discount_code: string;
  discount_percentage: string;
  discount_amount: string;
  subtotal_before_discount: string;
  total_price: string;
  items: OrderItem[];
  payment_records: PaymentRecord[];
  created_at: string;
  updated_at: string;
};

export type CheckoutPayload = {
  address_id: number;
  payment_method: PaymentMethod;
  payment_details?: Record<string, never>;
  discount_code?: string;
};

export type DiscountPreview = {
  discount_code: string;
  discount_percentage: string;
  discount_amount: string;
  subtotal_before_discount: string;
  delivery_fee: string;
  total_price: string;
};
