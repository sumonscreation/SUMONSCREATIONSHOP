import { useState, type FormEvent } from "react";

import { Timeline } from "@/shop/components/account";
import { ctaSolid, Field, Note, PageHeader } from "@/shop/components/common";
import { demoOrders } from "@/shop/data";
import { useShop } from "@/shop/store";

export default function Track() {
  const { t } = useShop();
  const [code, setCode] = useState("");
  const [result, setResult] = useState<(typeof demoOrders)[number] | null>(null);
  const [error, setError] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault();
    const found = demoOrders.find((o) => o.id === code.trim().toUpperCase()) ?? null;
    setResult(found);
    setError(found ? "" : t("No sample order with that number. Try DEMO-1002.", "এই নম্বরে কোনো নমুনা অর্ডার নেই। DEMO-1002 দিয়ে দেখুন।"));
  }
  return (
    <>
      <PageHeader title={t("Order Tracking", "অর্ডার ট্র্যাকিং")} intro={t("Follow your parcel from our store to your door.", "দোকান থেকে আপনার দরজা পর্যন্ত পার্সেলের অবস্থান জানুন।")} />
      <div className="mx-auto max-w-lg space-y-6 px-4 py-12">
        <Note>{t("Live tracking isn't connected yet. Use sample numbers DEMO-1001 to DEMO-1003.", "লাইভ ট্র্যাকিং এখনো যুক্ত হয়নি। নমুনা নম্বর DEMO-1001 থেকে DEMO-1003 ব্যবহার করুন।")}</Note>
        <form onSubmit={submit} className="space-y-4">
          <Field label={t("Order number", "অর্ডার নম্বর")} value={code} onChange={(e) => setCode(e.target.value)} placeholder="DEMO-1002" error={error} />
          <button className={`${ctaSolid} w-full`}>{t("Track order", "ট্র্যাক করুন")}</button>
        </form>
        {result && <section className="border p-6"><h2 className="mb-4 font-semibold">{result.id}</h2><Timeline step={result.step} /></section>}
      </div>
    </>
  );
}
