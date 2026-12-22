import { Listing } from "@/shop/components/listing";
import { useShop } from "@/shop/store";

export default function Route() {
  const { t } = useShop();
  return <Listing key="men" title={t("Men's Collection", "পুরুষদের কালেকশন")} intro={t("Shirts, tailoring, denim and everyday staples.", "শার্ট, স্যুট, ডেনিম ও প্রতিদিনের পোশাক।")} preset={(p) => p.category === "men"} />;
}
