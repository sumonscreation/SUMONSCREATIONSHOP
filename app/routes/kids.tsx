import { Listing } from "@/shop/components/listing";
import { useShop } from "@/shop/store";

export default function Route() {
  const { t } = useShop();
  return <Listing key="kids" title={t("Kids' Collection", "শিশুদের কালেকশন")} intro={t("Comfortable clothes made for play and celebration.", "খেলা ও উৎসবের জন্য আরামদায়ক পোশাক।")} preset={(p) => p.category === "kids"} />;
}
