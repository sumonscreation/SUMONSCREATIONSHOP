// DEMO pricing for the frontend preview only. The backend must recalculate
// every price, discount and delivery charge before an order is accepted.
import { finalPrice, getProduct } from "./data";

export type CartLine = { key: string; productId: string; size: string; color: string; qty: number };

export const COUPONS = ["WELCOME10", "FREESHIP"] as const;
export type Coupon = (typeof COUPONS)[number];

export const deliveryCharge = (district?: string) =>
  district === "Narayanganj" || !district ? 60 : district === "Dhaka" ? 80 : 130;

export function quote(lines: Omit<CartLine, "key">[], coupon: Coupon | null, district?: string) {
  const subtotal = lines.reduce((sum, line) => {
    const p = getProduct(line.productId);
    return sum + (p ? finalPrice(p) * line.qty : 0);
  }, 0);
  const discount = coupon === "WELCOME10" ? Math.round(subtotal * 0.1) : 0;
  const delivery = !subtotal || coupon === "FREESHIP" ? 0 : deliveryCharge(district);
  return { subtotal, discount, delivery, total: subtotal - discount + delivery };
}
