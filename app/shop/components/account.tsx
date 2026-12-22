import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { Link, useLocation } from "react-router";

import { demoOrders, finalPrice, getProduct } from "../data";
import { quote } from "../pricing";
import { useShop } from "../store";
import { Note, PageHeader, wrap } from "./common";

export function AccountShell({ title, children }: { title: string; children: ReactNode }) {
  const { t } = useShop();
  const { pathname } = useLocation();
  const links: [string, string][] = [
    ["/account", t("Dashboard", "ড্যাশবোর্ড")],
    ["/account/profile", t("Profile", "প্রোফাইল")],
    ["/account/orders", t("My Orders", "আমার অর্ডার")],
    ["/wishlist", t("Wishlist", "উইশলিস্ট")],
    ["/account/addresses", t("Saved Addresses", "সংরক্ষিত ঠিকানা")],
    ["/track", t("Order Tracking", "অর্ডার ট্র্যাকিং")],
    ["/customer-login", t("Exit demo", "ডেমো থেকে বের হোন")],
  ];
  return (
    <>
      <PageHeader title={title} />
      <div className={`${wrap} grid gap-8 py-10 lg:grid-cols-[14rem_1fr]`}>
        <nav className="flex gap-1 overflow-x-auto lg:flex-col">
          {links.map(([to, label]) => (
            <Link key={to} to={to} className={`shrink-0 border-b-2 px-3 py-2 text-sm lg:border-b-0 lg:border-l-2 ${pathname === to ? "border-gold bg-secondary font-semibold" : "border-transparent"}`}>{label}</Link>
          ))}
        </nav>
        <div className="min-w-0 space-y-6">
          <Note>{t("Demo view with sample data. Customer accounts and order records are not live yet.", "নমুনা তথ্যসহ ডেমো ভিউ। গ্রাহক অ্যাকাউন্ট ও অর্ডার রেকর্ড এখনো চালু হয়নি।")}</Note>
          {children}
        </div>
      </div>
    </>
  );
}

export const orderTotal = (order: (typeof demoOrders)[number]) => quote(order.lines, null, order.district).total;

export function useSteps() {
  const { t } = useShop();
  return [t("Order placed", "অর্ডার গৃহীত"), t("Packed", "প্যাক করা হয়েছে"), t("With courier", "কুরিয়ারে"), t("Delivered", "ডেলিভারি সম্পন্ন")];
}

export function Timeline({ step }: { step: number }) {
  const steps = useSteps();
  return (
    <ol className="space-y-4">
      {steps.map((label, i) => (
        <li key={label} className={`flex items-center gap-3 text-sm ${i <= step ? "font-medium" : "text-muted-foreground"}`}>
          <span className={`grid size-7 place-items-center rounded-full border ${i <= step ? "border-primary bg-primary text-primary-foreground" : ""}`}>{i <= step && <Check className="size-4" />}</span>
          {label}
        </li>
      ))}
    </ol>
  );
}

export function OrderList() {
  const { money, t } = useShop();
  const steps = useSteps();
  return (
    <ul className="divide-y border-y">
      {demoOrders.map((o) => (
        <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm">
          <span><b className="block">{o.id}</b><span className="text-muted-foreground">{o.date}</span></span>
          <span>{steps[o.step]}</span>
          <span className="font-semibold">{money(orderTotal(o))}</span>
          <Link to={`/account/orders/${o.id}`} className="underline underline-offset-4">{t("View details", "বিস্তারিত")}</Link>
        </li>
      ))}
    </ul>
  );
}

export function OrderLines({ order }: { order: (typeof demoOrders)[number] }) {
  const { tx, money, num } = useShop();
  return (
    <ul className="divide-y border-y">
      {order.lines.map((line) => {
        const p = getProduct(line.productId)!;
        return (
          <li key={line.productId} className="flex gap-3 py-3 text-sm">
            <img src={p.images[0]} alt="" className="aspect-[4/5] w-16 object-cover" />
            <Link to={`/product/${p.id}`} className="flex-1">{tx(p.name)}<span className="block text-xs text-muted-foreground">{line.size} × {num(line.qty)}</span></Link>
            <span>{money(finalPrice(p) * line.qty)}</span>
          </li>
        );
      })}
    </ul>
  );
}
