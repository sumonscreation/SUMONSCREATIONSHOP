import { ShoppingBag } from "lucide-react";
import { Link } from "react-router";

import { CartLines, CouponBox, Totals } from "@/shop/components/cart";
import { ctaOutline, ctaSolid, EmptyState, Note, PageHeader, wrap } from "@/shop/components/common";
import { useShop } from "@/shop/store";

export default function CartPage() {
  const { cart, t } = useShop();
  return (
    <>
      <PageHeader title={t("Shopping Cart", "শপিং কার্ট")} />
      {cart.length === 0 ? (
        <EmptyState icon={<ShoppingBag className="size-10" />} title={t("Your bag is empty", "ব্যাগ খালি")} text={t("Find something you love in our latest edit.", "আমাদের নতুন কালেকশন থেকে পছন্দের পোশাক বেছে নিন।")} action={t("Continue Shopping", "কেনাকাটা চালিয়ে যান")} />
      ) : (
        <div className={`${wrap} grid gap-10 py-10 lg:grid-cols-[1fr_24rem]`}>
          <CartLines />
          <aside className="h-fit space-y-4 bg-secondary p-6">
            <h2 className="font-display text-2xl font-semibold">{t("Order Summary", "অর্ডার সারাংশ")}</h2>
            <CouponBox />
            <Totals />
            <Note>{t("Demo estimate. Final prices and delivery charges will be confirmed by the store system when ordering launches.", "ডেমো হিসাব। অর্ডার চালু হলে চূড়ান্ত মূল্য ও ডেলিভারি চার্জ স্টোর সিস্টেম নিশ্চিত করবে।")}</Note>
            <Link to="/checkout" className={`${ctaSolid} w-full`}>{t("Proceed to Checkout", "চেকআউটে যান")}</Link>
            <Link to="/shop" className={`${ctaOutline} w-full`}>{t("Continue Shopping", "কেনাকাটা চালিয়ে যান")}</Link>
          </aside>
        </div>
      )}
    </>
  );
}
