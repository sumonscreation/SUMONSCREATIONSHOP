import { AccountShell, OrderList } from "@/shop/components/account";
import { useShop } from "@/shop/store";

export default function Orders() {
  const { t } = useShop();
  return (
    <AccountShell title={t("My Orders", "আমার অর্ডার")}>
      <OrderList />
    </AccountShell>
  );
}
