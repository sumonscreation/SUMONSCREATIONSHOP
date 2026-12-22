import { Eye, Heart, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { finalPrice, type Product } from "../data";
import { useShop } from "../store";
import { ctaOutline, ctaSolid } from "./common";

export function Price({ product, large }: { product: Product; large?: boolean }) {
  const { money, num } = useShop();
  return (
    <span className={`flex flex-wrap items-baseline gap-2 ${large ? "text-2xl" : "text-sm"}`}>
      <span className="font-semibold">{money(finalPrice(product))}</span>
      {product.salePrice && (
        <>
          <s className="text-muted-foreground">{money(product.price)}</s>
          <span className="text-xs font-semibold text-destructive">−{num(Math.round((1 - product.salePrice / product.price) * 100))}%</span>
        </>
      )}
    </span>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { t, tx, wishlist, toggleWish, setQuickView } = useShop();
  const wished = wishlist.includes(product.id);
  const badge = product.stock === 0 ? t("Sold out", "স্টক শেষ") : product.salePrice ? t("Sale", "সেল") : product.isNew ? t("New Arrival", "নতুন") : null;
  return (
    <article className="group min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <Link to={`/product/${product.id}`}>
          <img src={product.images[0]} alt={tx(product.name)} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </Link>
        {badge && <span className="eyebrow absolute left-0 top-3 bg-background px-3 py-1.5">{badge}</span>}
        <button
          onClick={() => toggleWish(product.id)}
          aria-pressed={wished}
          aria-label={t("Wishlist", "উইশলিস্ট")}
          className="absolute right-2 top-2 grid size-10 place-items-center rounded-full bg-background/90 transition-transform hover:scale-110"
        >
          <Heart className={`size-4 ${wished ? "fill-destructive text-destructive" : ""}`} />
        </button>
        <button
          onClick={() => setQuickView(product)}
          className="eyebrow absolute inset-x-2 bottom-2 flex h-10 items-center justify-center gap-2 bg-background/95 transition-all focus:opacity-100 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
        >
          <Eye className="size-4" /> {t("Quick View", "কুইক ভিউ")}
        </button>
      </div>
      <div className="space-y-1.5 pt-3">
        <Link to={`/product/${product.id}`} className="block truncate text-sm hover:underline">{tx(product.name)}</Link>
        <Price product={product} />
        <div className="flex gap-1.5">
          {product.colors.map((c) => (
            <span key={c.id} title={tx(c.name)} className="size-3 rounded-full border border-foreground/20" style={{ background: c.hex }} />
          ))}
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
      {items.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}

export function QtyControl({ value, max, onChange }: { value: number; max: number; onChange: (n: number) => void }) {
  const { t, num } = useShop();
  return (
    <div className="inline-flex items-center rounded-sm border border-input">
      <button type="button" className="grid size-10 place-items-center disabled:opacity-30" disabled={value <= 1} onClick={() => onChange(value - 1)} aria-label={t("Decrease quantity", "পরিমাণ কমান")}><Minus className="size-3.5" /></button>
      <span className="w-8 text-center text-sm tabular-nums" aria-live="polite">{num(value)}</span>
      <button type="button" className="grid size-10 place-items-center disabled:opacity-30" disabled={value >= max} onClick={() => onChange(value + 1)} aria-label={t("Increase quantity", "পরিমাণ বাড়ান")}><Plus className="size-3.5" /></button>
    </div>
  );
}

export function BuyBox({ product, onDone, full }: { product: Product; onDone?: () => void; full?: boolean }) {
  const { t, tx, num, addToCart, toggleWish, wishlist, setCartOpen } = useShop();
  const navigate = useNavigate();
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const soldOut = product.stock === 0;

  function submit(buyNow: boolean) {
    if (!size || !color) {
      setError(
        !color && !size
          ? t("Please select a color and a size.", "অনুগ্রহ করে রঙ ও সাইজ বেছে নিন।")
          : !size
            ? t("Please select a size.", "অনুগ্রহ করে সাইজ বেছে নিন।")
            : t("Please select a color.", "অনুগ্রহ করে রঙ বেছে নিন।"),
      );
      return;
    }
    addToCart(product.id, size, color, qty);
    onDone?.();
    if (buyNow) navigate("/checkout");
    else setCartOpen(true);
  }

  return (
    <div className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-xs font-semibold">
          {t("Color", "রঙ")}
          {color && <span className="font-normal text-muted-foreground"> — {tx(product.colors.find((c) => c.id === color)!.name)}</span>}
        </legend>
        <div className="flex gap-2">
          {product.colors.map((c) => (
            <button key={c.id} type="button" aria-label={tx(c.name)} aria-pressed={color === c.id} onClick={() => { setColor(c.id); setError(""); }}
              className={`grid size-10 place-items-center rounded-full border ${color === c.id ? "border-foreground" : "border-transparent"}`}>
              <span className="size-7 rounded-full border border-foreground/20" style={{ background: c.hex }} />
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-xs font-semibold">{t("Size", "সাইজ")}</legend>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button key={s} type="button" disabled={product.soldOutSizes.includes(s)} aria-pressed={size === s} onClick={() => { setSize(s); setError(""); }}
              className={`h-11 min-w-12 rounded-sm border px-3 text-sm disabled:text-muted-foreground disabled:line-through disabled:opacity-50 ${size === s ? "border-primary bg-primary text-primary-foreground" : "border-input hover:border-foreground"}`}>
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
      <p className="flex items-center gap-2 text-sm">
        <span className={`size-2 rounded-full ${soldOut ? "bg-destructive" : product.stock < 5 ? "bg-gold" : "bg-primary"}`} />
        {soldOut ? t("Out of stock", "স্টকে নেই") : product.stock < 5 ? t(`Only ${product.stock} left`, `মাত্র ${num(product.stock)}টি বাকি`) : t("In stock", "স্টকে আছে")}
      </p>
      <div className="flex gap-3">
        <QtyControl value={qty} max={Math.max(1, product.stock)} onChange={setQty} />
        <button className={`${ctaSolid} flex-1 !px-3`} disabled={soldOut} onClick={() => submit(false)}>{t("Add to Cart", "কার্টে যোগ করুন")}</button>
      </div>
      {full && (
        <div className="flex gap-3">
          <button className={`${ctaOutline} flex-1`} disabled={soldOut} onClick={() => submit(true)}>{t("Buy Now", "এখনই কিনুন")}</button>
          <button className={`${ctaOutline} !px-4`} onClick={() => toggleWish(product.id)} aria-pressed={wishlist.includes(product.id)} aria-label={t("Wishlist", "উইশলিস্ট")}>
            <Heart className={`size-5 ${wishlist.includes(product.id) ? "fill-current" : ""}`} />
          </button>
        </div>
      )}
    </div>
  );
}

export function QuickView() {
  const { quickView: p, setQuickView, t, tx } = useShop();
  return (
    <Dialog open={!!p} onOpenChange={(open: boolean) => !open && setQuickView(null)}>
      <DialogContent className="max-h-[90vh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto p-0 sm:max-w-3xl">
        {p && (
          <div className="grid sm:grid-cols-2">
            <img src={p.images[0]} alt={tx(p.name)} className="aspect-[4/3] size-full object-cover object-top sm:aspect-auto" />
            <div className="space-y-4 p-5 sm:p-7">
              <p className="eyebrow text-muted-foreground">{tx(p.kind)}</p>
              <DialogTitle className="font-display text-3xl font-semibold">{tx(p.name)}</DialogTitle>
              <Price product={p} />
              <DialogDescription className="text-sm">{tx(p.description)}</DialogDescription>
              <BuyBox key={p.id} product={p} onDone={() => setQuickView(null)} />
              <Link to={`/product/${p.id}`} onClick={() => setQuickView(null)} className="inline-block text-sm underline underline-offset-4">{t("View full details", "সম্পূর্ণ বিবরণ দেখুন")}</Link>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
