// Integration boundaries. Phase 2 swaps these for Supabase, payment and
// courier adapters; only the product catalogue has a mock implementation now.
import { products, type Product } from "./data";
import type { CartLine, Coupon } from "./pricing";

export interface ProductService {
  list(): Promise<Product[]>;
}
export interface AuthService {
  signIn(mobileOrEmail: string, password: string): Promise<void>;
  signUp(input: { name: string; mobile: string; password: string }): Promise<void>;
  resetPassword(mobileOrEmail: string): Promise<void>;
  signOut(): Promise<void>;
}
export interface CartService {
  quote(lines: CartLine[], coupon: Coupon | null, district?: string): Promise<{ subtotal: number; discount: number; delivery: number; total: number }>;
}
export type PaymentMethod = "cod" | "nagad" | "bkash" | "sslcommerz";
export type Courier = "store" | "pathao" | "steadfast" | "redx" | "ecourier";
export interface OrderDraft {
  customer: { name: string; mobile: string; email?: string; district: string; thana: string; address: string; notes?: string };
  lines: CartLine[];
  coupon: Coupon | null;
  payment: PaymentMethod;
  courier: Courier;
}
export interface OrderService {
  create(draft: OrderDraft): Promise<{ orderId: string }>;
  track(orderId: string, mobile: string): Promise<{ step: number }>;
}
export interface PaymentService {
  start(orderId: string, method: PaymentMethod): Promise<{ redirectUrl?: string }>;
}
export interface ShippingService {
  book(orderId: string, courier: Courier): Promise<{ trackingCode: string }>;
}
export interface CustomerService {
  updateProfile(input: { name: string; mobile: string; email?: string }): Promise<void>;
  saveAddress(input: { label: string; address: string }): Promise<void>;
  subscribe(email: string): Promise<void>;
}

export const productService: ProductService = {
  list: async () => products,
};
