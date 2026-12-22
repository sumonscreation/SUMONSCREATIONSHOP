import { Link } from "react-router";

import { AccountShell, OrderList } from "@/shop/components/account";
import { demoOrders } from "@/shop/data";
import { useShop } from "@/shop/store";

export default function Dashboard() {
  const { t, num, wishlist, cartCount } = useShop();
  const cards = [
    ["/account/orders", t("Sample orders", "নমুনা অর্ডার"), demoOrders.length],
    ["/wishlist", t("Wishlist items", "উইশলিস্ট পণ্য"), wishlist.length],
    ["/cart", t("Items in bag", "ব্যাগের পণ্য"), cartCount],
  ] as const;
  return (
    <AccountShell title={t("Customer Dashboard", "গ্রাহক ড্যাশবোর্ড")}>
      <div className="grid gap-3 sm:grid-cols-3">
        {cards.map(([to, label, n]) => (
          <Link key={to} to={to} className="border p-5 hover:border-gold">
            <span className="font-display text-4xl font-semibold">{num(n)}</span>
            <span className="block text-sm text-muted-foreground">{label}</span>
          </Link>
        ))}
      </div>
      <h2 className="font-display text-2xl font-semibold">{t("Recent orders", "সাম্প্রতিক অর্ডার")}</h2>
      <OrderList />
    </AccountShell>
  );
}
