import { Heart } from "lucide-react";

import { EmptyState, PageHeader, wrap } from "@/shop/components/common";
import { ProductGrid } from "@/shop/components/product";
import { products } from "@/shop/data";
import { useShop } from "@/shop/store";

export default function Wishlist() {
  const { t, wishlist } = useShop();
  const items = products.filter((p) => wishlist.includes(p.id));
  return (
    <>
      <PageHeader title={t("Wishlist", "উইশলিস্ট")} intro={t("Saved on this device.", "এই ডিভাইসে সংরক্ষিত।")} />
      {items.length === 0 ? (
        <EmptyState icon={<Heart className="size-10" />} title={t("No saved pieces yet", "এখনো কিছু রাখা হয়নি")} text={t("Tap the heart on any product to keep it here.", "যেকোনো পণ্যের হার্ট চিহ্নে চাপ দিয়ে এখানে রাখুন।")} action={t("Explore the shop", "দোকান ঘুরে দেখুন")} />
      ) : (
        <div className={`${wrap} py-10`}><ProductGrid items={items} /></div>
      )}
    </>
  );
}
