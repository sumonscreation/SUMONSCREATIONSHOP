import { Listing } from "@/shop/components/listing";
import { useShop } from "@/shop/store";

export default function Route() {
  const { t } = useShop();
  return <Listing key="best-sellers" title={t("Best Sellers", "বেস্ট সেলার")} intro={t("Popular picks (demo ranking until sales data exists).", "জনপ্রিয় পণ্য (বিক্রয় তথ্য না আসা পর্যন্ত ডেমো র‍্যাংকিং)।")} preset={(p) => p.popularity >= 75} defaultSort="popular" />;
}
