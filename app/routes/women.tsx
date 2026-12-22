import { Listing } from "@/shop/components/listing";
import { useShop } from "@/shop/store";

export default function Route() {
  const { t } = useShop();
  return <Listing key="women" title={t("Women's Collection", "নারীদের কালেকশন")} intro={t("Sarees, dresses and modern separates.", "শাড়ি, ড্রেস ও আধুনিক পোশাক।")} preset={(p) => p.category === "women"} />;
}
