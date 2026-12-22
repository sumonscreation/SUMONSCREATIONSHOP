import { CircleCheck, ShoppingBag } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link } from "react-router";

import { CouponBox, Totals } from "@/shop/components/cart";
import { ctaSolid, EmptyState, Field, isEmail, isMobile, Note, PageHeader, Select, TextArea, wrap } from "@/shop/components/common";
import { districts, finalPrice, getProduct } from "@/shop/data";
import { useShop } from "@/shop/store";

const EMPTY = { name: "", mobile: "", email: "", district: "", thana: "", address: "", notes: "", payment: "cod", courier: "store" };

export default function Checkout() {
  const { cart, t, tx, money, num, lang } = useShop();
  const [form, setForm] = useState(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [done, setDone] = useState(false);

  const errors: Partial<Record<keyof typeof EMPTY, string>> = {};
  if (form.name.trim().length < 2) errors.name = t("Enter your full name.", "আপনার পুরো নাম লিখুন।");
  if (!isMobile(form.mobile)) errors.mobile = t("Enter an 11-digit mobile number, e.g. 01XXXXXXXXX.", "১১ সংখ্যার মোবাইল নম্বর দিন (ইংরেজি সংখ্যায়, 01XXXXXXXXX)।");
  if (form.email && !isEmail(form.email)) errors.email = t("Check the email address.", "ইমেইল ঠিকানা যাচাই করুন।");
  if (!form.district) errors.district = t("Select a district.", "জেলা নির্বাচন করুন।");
  if (!form.thana.trim()) errors.thana = t("Enter your upazila or thana.", "উপজেলা বা থানা লিখুন।");
  if (form.address.trim().length < 8) errors.address = t("Enter your complete address.", "সম্পূর্ণ ঠিকানা লিখুন।");

  const bind = (key: keyof typeof EMPTY) => ({
    name: key,
    value: form[key],
    error: submitted ? errors[key] : undefined,
    onChange: (e: { target: { value: string } }) => setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    const first = Object.keys(errors)[0];
    if (first) return (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
    setDone(true);
    document.querySelector(".agent-native-app-main")?.scrollTo({ top: 0 });
  }

  if (done)
    return (
      <div className={`${wrap} flex max-w-xl flex-col items-center gap-4 py-24 text-center`}>
        <CircleCheck className="size-12 text-gold" />
        <h1 className="font-display text-4xl font-semibold">{t("Your details look good", "আপনার তথ্য ঠিক আছে")}</h1>
        <p className="text-muted-foreground">{t("This is a preview. No order has been placed and no payment has been taken. Your bag is unchanged.", "এটি একটি প্রিভিউ। কোনো অর্ডার দেওয়া হয়নি এবং কোনো অর্থ নেওয়া হয়নি। আপনার ব্যাগ অপরিবর্তিত আছে।")}</p>
        <Link to="/shop" className={ctaSolid}>{t("Continue Shopping", "কেনাকাটা চালিয়ে যান")}</Link>
      </div>
    );

  if (cart.length === 0)
    return <EmptyState icon={<ShoppingBag className="size-10" />} title={t("Nothing to check out", "চেকআউটের জন্য কিছু নেই")} text={t("Add a product to your bag first.", "প্রথমে ব্যাগে পণ্য যোগ করুন।")} action={t("Shop Now", "কেনাকাটা করুন")} />;

  const radio = (value: string, label: string, text: string) => (
    <label className={`flex cursor-pointer gap-3 border p-4 ${form.payment === value ? "border-primary bg-secondary" : ""}`}>
      <input type="radio" name="payment" value={value} checked={form.payment === value} onChange={() => setForm({ ...form, payment: value })} className="mt-1 accent-[hsl(var(--primary))]" />
      <span><b className="block text-sm">{label}</b><span className="text-xs text-muted-foreground">{text}</span></span>
    </label>
  );

  return (
    <>
      <PageHeader title={t("Checkout", "চেকআউট")} />
      <form onSubmit={submit} noValidate className={`${wrap} grid gap-10 py-10 lg:grid-cols-[1fr_26rem]`}>
        <div className="space-y-10">
          <section className="grid gap-4 sm:grid-cols-2">
            <h2 className="font-display text-2xl font-semibold sm:col-span-2">{t("Delivery information", "ডেলিভারির তথ্য")}</h2>
            <Field label={t("Full Name", "পুরো নাম")} autoComplete="name" {...bind("name")} />
            <Field label={t("Mobile Number", "মোবাইল নম্বর")} type="tel" autoComplete="tel" {...bind("mobile")} />
            <div className="sm:col-span-2"><Field label={t("Email (optional)", "ইমেইল (ঐচ্ছিক)")} type="email" autoComplete="email" {...bind("email")} /></div>
            <Select label={t("District", "জেলা")} {...bind("district")}>
              <option value="">{t("Select district", "জেলা নির্বাচন করুন")}</option>
              {districts.map(([en, bn]) => <option key={en} value={en}>{lang === "bn" ? bn : en}</option>)}
            </Select>
            <Field label={t("Upazila / Thana", "উপজেলা / থানা")} {...bind("thana")} />
            <div className="sm:col-span-2"><TextArea label={t("Complete Address", "সম্পূর্ণ ঠিকানা")} autoComplete="street-address" {...bind("address")} /></div>
            <div className="sm:col-span-2"><TextArea label={t("Order Notes (optional)", "অর্ডার নোট (ঐচ্ছিক)")} {...bind("notes")} /></div>
          </section>
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-semibold">{t("Payment method", "পেমেন্ট পদ্ধতি")}</h2>
            {radio("cod", t("Cash on Delivery", "ক্যাশ অন ডেলিভারি"), t("Pay when your parcel arrives.", "পার্সেল হাতে পেয়ে মূল্য দিন।"))}
            {radio("nagad", t("Nagad", "নগদ"), t("Not active yet — online payment is coming later.", "এখনো চালু হয়নি — অনলাইন পেমেন্ট পরে আসবে।"))}
          </section>
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-semibold">{t("Courier", "কুরিয়ার")}</h2>
            <Select label={t("Preferred courier (not yet booked automatically)", "পছন্দের কুরিয়ার (এখনো স্বয়ংক্রিয় বুকিং নেই)")} {...bind("courier")}>
              <option value="store">{t("Let the store choose", "দোকান বেছে নেবে")}</option>
              {["Pathao", "Steadfast", "RedX", "eCourier"].map((c) => <option key={c} value={c.toLowerCase()}>{c}</option>)}
            </Select>
          </section>
        </div>
        <aside className="h-fit space-y-4 bg-secondary p-6">
          <h2 className="font-display text-2xl font-semibold">{t("Order Summary", "অর্ডার সারাংশ")}</h2>
          <ul className="space-y-3">
            {cart.map((line) => {
              const p = getProduct(line.productId);
              if (!p) return null;
              return (
                <li key={line.key} className="flex gap-3 text-sm">
                  <img src={p.images[0]} alt="" className="aspect-[4/5] w-14 object-cover" />
                  <span className="min-w-0 flex-1">
                    {tx(p.name)}
                    <span className="block text-xs text-muted-foreground">{line.size} · {p.colors.find((c) => c.id === line.color)?.name[lang]} × {num(line.qty)}</span>
                  </span>
                  <span>{money(finalPrice(p) * line.qty)}</span>
                </li>
              );
            })}
          </ul>
          <Totals district={form.district} />
          <Note>{t("Preview only: demo calculation, and no real order or payment will be processed.", "শুধু প্রিভিউ: ডেমো হিসাব, কোনো আসল অর্ডার বা পেমেন্ট হবে না।")}</Note>
          <button className={`${ctaSolid} w-full`}>{t("Review Order (Preview)", "অর্ডার যাচাই (প্রিভিউ)")}</button>
        </aside>
      </form>
      <div className={`${wrap} pb-10 lg:max-w-md`}><CouponBox /></div>
    </>
  );
}
