import { Compass } from "lucide-react";

import { EmptyState } from "@/shop/components/common";
import { useShop } from "@/shop/store";

export default function NotFound() {
  const { t } = useShop();
  return <EmptyState icon={<Compass className="size-10" />} title={t("Page not found", "পাতাটি পাওয়া যায়নি")} text={t("The page you're looking for isn't here.", "আপনি যে পাতাটি খুঁজছেন সেটি নেই।")} to="/" action={t("Back home", "হোমে ফিরুন")} />;
}
