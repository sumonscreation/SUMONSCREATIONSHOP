import { Listing } from "@/shop/components/listing";
import { useShop } from "@/shop/store";

export default function Route() {
  const { t } = useShop();
  return <Listing key="shop" title={t("Shop All", "সব পণ্য")} intro={t("Every piece in the store, ready to filter.", "দোকানের সব পোশাক, পছন্দমতো ফিল্টার করুন।")}  />;
}
