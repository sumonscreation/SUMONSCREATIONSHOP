import { ShoppingBag, Trash2, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { finalPrice, getProduct } from "../data";
import { COUPONS, quote, type Coupon } from "../pricing";
import { useShop } from "../store";
import { ctaOutline, ctaSolid, EmptyState } from "./common";
import { QtyControl } from "./product";

export function CartLines({ compact, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  const { cart, setQty, removeLine, money, tx, t } = useShop();
  return (
    <ul className="divide-y">
      {cart.map((line) => {
        const p = getProduct(line.productId);
        if (!p) return null;
        const color = p.colors.find((c) => c.id === line.color);
        return (
          <li key={line.key} className="flex gap-4 py-4">
            <Link to={`/product/${p.id}`} onClick={onNavigate} className="shrink-0">
              <img src={p.images[0]} alt={tx(p.name)} className={`aspect-[4/5] object-cover ${compact ? "w-20" : "w-24 sm:w-28"}`} />
            </Link>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex justify-between gap-2">
                <Link to={`/product/${p.id}`} onClick={onNavigate} className="text-sm font-medium">{tx(p.name)}</Link>
                <button onClick={() => removeLine(line.key)} aria-label={t("Remove item", "আইটেম সরান")} className="grid size-8 shrink-0 place-items-center text-muted-foreground hover:text-destructive"><Trash2 className="size-4" /></button>
              </div>
              <p className="text-xs text-muted-foreground">{t("Size", "সাইজ")}: {line.size} · {t("Color", "রঙ")}: {color && tx(color.name)}</p>
              <p className="text-xs text-muted-foreground">{t("Unit price", "একক মূল্য")}: {money(finalPrice(p))}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <QtyControl value={line.qty} max={p.stock} onChange={(n) => setQty(line.key, n)} />
                <span className="text-sm font-semibold">{money(finalPrice(p) * line.qty)}</span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function CouponBox() {
  const { coupon, setCoupon, t } = useShop();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  function apply(e: FormEvent) {
    e.preventDefault();
    const c = code.trim().toUpperCase() as Coupon;
    if (!COUPONS.includes(c)) return setError(t("That code isn't valid.", "কোডটি সঠিক নয়।"));
    setCoupon(c);
    setCode("");
    setError("");
  }
  if (coupon)
    return (
      <p className="flex items-center justify-between bg-secondary px-3 py-2 text-sm">
        <span>{t("Coupon", "কুপন")}: <b>{coupon}</b></span>
        <button type="button" onClick={() => setCoupon(null)} aria-label={t("Remove coupon", "কুপন সরান")}><X className="size-4" /></button>
      </p>
    );
  return (
    <form onSubmit={apply}>
      <div className="flex gap-2">
        <input value={code} onChange={(e) => setCode(e.target.value)} aria-label={t("Coupon code", "কুপন কোড")} placeholder={t("Coupon code", "কুপন কোড")} className="h-11 min-w-0 flex-1 rounded-sm border border-input bg-background px-3 text-sm" />
        <button className={`${ctaOutline} !min-h-11 !px-4`}>{t("Apply", "প্রয়োগ")}</button>
      </div>
      {error && <p role="alert" className="mt-1 text-xs text-destructive">{error}</p>}
      <p className="mt-1 text-xs text-muted-foreground">{t("Demo codes", "ডেমো কোড")}: WELCOME10, FREESHIP</p>
    </form>
  );
}

export function Totals({ district }: { district?: string }) {
  const { cart, coupon, money, t } = useShop();
  const q = quote(cart, coupon, district);
  const row = (label: string, value: string) => (
    <div className="flex justify-between"><dt className="text-muted-foreground">{label}</dt><dd>{value}</dd></div>
  );
  return (
    <dl className="space-y-2 text-sm">
      {row(t("Subtotal", "সাবটোটাল"), money(q.subtotal))}
      {q.discount > 0 && row(t("Discount", "ছাড়"), `−${money(q.discount)}`)}
      {row(t("Estimated delivery", "আনুমানিক ডেলিভারি চার্জ"), money(q.delivery))}
      <div className="flex justify-between border-t pt-3 text-base font-semibold"><dt>{t("Total", "সর্বমোট")}</dt><dd>{money(q.total)}</dd></div>
    </dl>
  );
}

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, cartCount, num, t } = useShop();
  const close = () => setCartOpen(false);
  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <div className="border-b p-5">
          <SheetTitle className="font-display text-2xl font-semibold">{t("Your Bag", "আপনার ব্যাগ")} ({num(cartCount)})</SheetTitle>
          <SheetDescription className="sr-only">{t("Items in your shopping cart", "আপনার কার্টের পণ্য")}</SheetDescription>
        </div>
        {cart.length === 0 ? (
          <div onClick={close}><EmptyState icon={<ShoppingBag className="size-9" />} title={t("Your bag is empty", "ব্যাগ খালি")} text={t("Find something you love in our latest edit.", "আমাদের নতুন কালেকশন থেকে পছন্দের পোশাক বেছে নিন।")} action={t("Shop Now", "কেনাকাটা করুন")} /></div>
        ) : (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto px-5"><CartLines compact onNavigate={close} /></div>
            <div className="space-y-3 border-t p-5">
              <Totals />
              <Link to="/checkout" onClick={close} className={`${ctaSolid} w-full`}>{t("Proceed to Checkout", "চেকআউটে যান")}</Link>
              <Link to="/cart" onClick={close} className={`${ctaOutline} w-full`}>{t("View Cart", "কার্ট দেখুন")}</Link>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
