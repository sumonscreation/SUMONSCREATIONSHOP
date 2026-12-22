import { Listing } from "@/shop/components/listing";
import { useShop } from "@/shop/store";

export default function Route() {
  const { t } = useShop();
  return <Listing key="new-arrivals" title={t("New Arrivals", "নতুন পণ্য")} intro={t("The latest additions to our rails.", "আমাদের সর্বশেষ সংযোজন।")} preset={(p) => p.isNew} />;
}
