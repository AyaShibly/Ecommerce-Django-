import type { Address } from "./address";
import type { OrderStatus, PaymentStatus } from "./order";
import type { Product } from "./product";
import type { QuizContent, QuizResult } from "./quiz";
import type { UserProfile } from "./user";

export type AdminMetricSet = {
  users_total: number;
  staff_total: number;
  products_total: number;
  low_stock_products: number;
  orders_total: number;
  pending_orders: number;
  contact_unresolved: number;
  quiz_results_total: number;
  merchandise_total: string;
  delivery_total: string;
  revenue_total: string;
};

export type AdminBreakdownItem = {
  status: string;
  total: number;
};

export type AdminUser = UserProfile & {
  is_superuser: boolean;
  is_active: boolean;
  date_joined: string;
  last_login: string | null;
  orders_count: number;
  total_spent: string;
};

export type AdminOrderItem = {
  id: number;
  product: number | null;
  product_name: string;
  quantity: number;
  price_at_purchase: string;
  subtotal: string;
};

export type AdminOrder = {
  id: number;
  user: AdminUser;
  address: Address;
  status: OrderStatus;
  payment_status: PaymentStatus;
  payment_method: string;
  delivery_fee: string;
  discount_code: string;
  discount_percentage: string;
  discount_amount: string;
  subtotal_before_discount: string;
  total_price: string;
  items: AdminOrderItem[];
  created_at: string;
  updated_at: string;
};

export type AdminDashboard = {
  metrics: AdminMetricSet;
  order_status_breakdown: AdminBreakdownItem[];
  payment_status_breakdown: AdminBreakdownItem[];
  recent_orders: AdminOrder[];
};

export type AdminProduct = Product & {
  description: string;
  suitable_skin_types: string[];
  target_concerns: string[];
  is_for_sensitive_skin: boolean;
  step_order: number;
  review_count: number;
  updated_at: string;
};

export type AdminProductPayload = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category_id: string;
  is_active: boolean;
  product_type: string;
  step_order: string;
  is_for_sensitive_skin: boolean;
  suitable_skin_types: string[];
  target_concerns: string[];
  image?: File | null;
};

export type AdminContactMessage = {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_resolved: boolean;
  created_at: string;
};

export type AdminQuizResult = Omit<QuizResult, "recommended_products"> & {
  user_display: string;
  recommended_products: Pick<Product, "id" | "name" | "slug" | "price">[];
};

export type AdminQuizContent = QuizContent;

export type AdminDiscountCode = {
  id: number;
  code: string;
  percentage: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};
