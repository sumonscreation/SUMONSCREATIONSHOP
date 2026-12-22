import { MapPin } from "lucide-react";
import { useState, type FormEvent } from "react";

import { AccountShell } from "@/shop/components/account";
import { ctaSolid, Field } from "@/shop/components/common";
import { useShop } from "@/shop/store";

export default function Addresses() {
  const { t } = useShop();
  const [items, setItems] = useState<{ id: number; label: string; address: string }[]>([]);
  const [label, setLabel] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  function add(e: FormEvent) {
    e.preventDefault();
    if (!label.trim() || address.trim().length < 8) return setError(t("Add a label and a complete address.", "একটি নাম ও সম্পূর্ণ ঠিকানা দিন।"));
    setItems([...items, { id: Date.now(), label, address }]);
    setLabel("");
    setAddress("");
    setError("");
  }
  return (
    <AccountShell title={t("Saved Addresses", "সংরক্ষিত ঠিকানা")}>
      <p className="text-sm text-muted-foreground">{t("Addresses added here last only until you leave this page.", "এখানে যোগ করা ঠিকানা শুধু এই পাতায় থাকা পর্যন্ত থাকবে।")}</p>
      {items.length === 0 ? (
        <p className="border border-dashed p-8 text-center text-sm text-muted-foreground"><MapPin className="mx-auto mb-2 size-6 text-gold" />{t("No addresses yet.", "কোনো ঠিকানা নেই।")}</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {items.map((a) => (
            <li key={a.id} className="border p-4 text-sm">
              <b>{a.label}</b>
              <p className="text-muted-foreground">{a.address}</p>
              <button onClick={() => setItems(items.filter((x) => x.id !== a.id))} className="mt-2 underline">{t("Remove", "মুছুন")}</button>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={add} noValidate className="max-w-md space-y-4">
        <Field label={t("Label (e.g. Home)", "নাম (যেমন বাসা)")} value={label} onChange={(e) => setLabel(e.target.value)} />
        <Field label={t("Complete Address", "সম্পূর্ণ ঠিকানা")} value={address} onChange={(e) => setAddress(e.target.value)} error={error} />
        <button className={ctaSolid}>{t("Add address", "ঠিকানা যোগ করুন")}</button>
      </form>
    </AccountShell>
  );
}
