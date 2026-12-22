import { Link, useParams } from "react-router";

import { AccountShell, OrderLines, orderTotal, Timeline } from "@/shop/components/account";
import { demoOrders } from "@/shop/data";
import { useShop } from "@/shop/store";

export default function OrderDetails() {
  const { id } = useParams();
  const { t, money } = useShop();
  const order = demoOrders.find((o) => o.id === id);
  return (
    <AccountShell title={t("Order Details", "অর্ডারের বিবরণ")}>
      {!order ? (
        <p role="alert">{t("Order not found.", "অর্ডার পাওয়া যায়নি।")} <Link to="/account/orders" className="underline">{t("Back to orders", "অর্ডারে ফিরুন")}</Link></p>
      ) : (
        <>
          <h2 className="font-display text-2xl font-semibold">{order.id} · {order.date}</h2>
          <OrderLines order={order} />
          <p className="text-right font-semibold">{t("Total incl. delivery", "ডেলিভারিসহ মোট")}: {money(orderTotal(order))}</p>
          <Timeline step={order.step} />
          <Link to="/account/orders" className="inline-block text-sm underline">{t("Back to orders", "অর্ডারে ফিরুন")}</Link>
        </>
      )}
    </AccountShell>
  );
}
