import { Listing } from "@/shop/components/listing";
import { useShop } from "@/shop/store";

export default function Route() {
  const { t } = useShop();
  return <Listing key="sale" title={t("Sale & Offers", "সেল ও অফার")} intro={t("Reduced prices on selected styles. Try code WELCOME10 at checkout.", "বাছাই করা পণ্যে ছাড়। চেকআউটে WELCOME10 কোড ব্যবহার করুন।")} preset={(p) => !!p.salePrice} />;
}
