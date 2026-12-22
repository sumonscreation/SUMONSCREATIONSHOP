import { useQuery } from "@tanstack/react-query";
import { SearchX, SlidersHorizontal } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useSearchParams } from "react-router";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { collections, COLORS, finalPrice, type Product } from "../data";
import { productService } from "../services";
import { useShop } from "../store";
import { ctaOutline, ctaSolid, PageHeader, wrap } from "./common";
import { ProductGrid } from "./product";

const PAGE = 8;
const MAX_PRICE = 9000;

export function Listing({ title, intro, preset, defaultSort = "newest" }: { title: string; intro: string; preset?: (p: Product) => boolean; defaultSort?: string }) {
  const { t, tx, num, money } = useShop();
  const [params, setParams] = useSearchParams();
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState(false);
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["shop-products"], queryFn: () => productService.list() });

  const q = params.get("q") ?? "";
  const sort = params.get("sort") ?? defaultSort;
  const maxPrice = Number(params.get("max") ?? MAX_PRICE);
  const list = (key: string) => params.get(key)?.split(",") ?? [];
  const cats = list("category");
  const sizes = list("size");
  const colors = list("color");
  const cols = list("collection");
  const inStock = params.get("stock") === "1";

  function set(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setShown(PAGE);
    setParams(next, { replace: true, preventScrollReset: true });
  }
  const toggle = (key: string, value: string) => {
    const cur = list(key);
    set(key, (cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value]).join(","));
  };
  const clear = () => {
    setShown(PAGE);
    setParams({}, { replace: true, preventScrollReset: true });
  };

  const needle = q.trim().toLowerCase();
  const results = (data ?? [])
    .filter(
      (p) =>
        (!preset || preset(p)) &&
        (!needle || `${p.name.en} ${p.name.bn} ${p.kind.en} ${p.kind.bn} ${p.category}`.toLowerCase().includes(needle)) &&
        (!cats.length || cats.includes(p.category)) &&
        (!cols.length || cols.includes(p.collection)) &&
        (!sizes.length || p.sizes.some((s) => sizes.includes(s) && !p.soldOutSizes.includes(s))) &&
        (!colors.length || p.colors.some((c) => colors.includes(c.id))) &&
        (!inStock || p.stock > 0) &&
        finalPrice(p) <= maxPrice,
    )
    .sort((a, b) =>
      sort === "price-asc" ? finalPrice(a) - finalPrice(b)
        : sort === "price-desc" ? finalPrice(b) - finalPrice(a)
          : sort === "popular" ? b.popularity - a.popularity
            : b.addedAt - a.addedAt,
    );

  const group = (label: string, children: ReactNode) => (
    <fieldset className="border-b pb-5">
      <legend className="eyebrow mb-3">{label}</legend>
      {children}
    </fieldset>
  );
  const check = (key: string, value: string, label: string) => (
    <label key={value} className="flex min-h-8 cursor-pointer items-center gap-2.5 text-sm">
      <input type="checkbox" checked={list(key).includes(value)} onChange={() => toggle(key, value)} className="size-4 accent-[hsl(var(--primary))]" />
      {label}
    </label>
  );

  const filters = (
    <div className="space-y-5">
      {group(t("Category", "ক্যাটাগরি"), ([["men", t("Men", "পুরুষ")], ["women", t("Women", "নারী")], ["kids", t("Kids", "শিশু")]] as [string, string][]).map(([v, label]) => check("category", v, label)))}
      {group(t("Collection", "কালেকশন"), collections.map((c) => check("collection", c.id, tx(c.title))))}
      {group(t("Price", "মূল্য"), (
        <>
          <input type="range" min={500} max={MAX_PRICE} step={250} value={maxPrice} onChange={(e) => set("max", Number(e.target.value) === MAX_PRICE ? "" : e.target.value)} aria-label={t("Maximum price", "সর্বোচ্চ মূল্য")} className="w-full accent-[hsl(var(--primary))]" />
          <p className="text-sm text-muted-foreground">{t("Up to", "সর্বোচ্চ")} {money(maxPrice)}</p>
        </>
      ))}
      {group(t("Size", "সাইজ"), (
        <div className="flex flex-wrap gap-1.5">
          {["S", "M", "L", "XL", "XXL", "30", "32", "34", "36", "Free Size", "2-3Y", "4-5Y", "6-7Y", "8-9Y"].map((s) => (
            <button key={s} type="button" aria-pressed={sizes.includes(s)} onClick={() => toggle("size", s)} className={`h-9 min-w-10 border px-2 text-xs ${sizes.includes(s) ? "bg-primary text-primary-foreground" : "hover:border-foreground"}`}>{s}</button>
          ))}
        </div>
      ))}
      {group(t("Color", "রঙ"), (
        <div className="flex flex-wrap gap-1.5">
          {Object.values(COLORS).map((c) => (
            <button key={c.id} type="button" title={tx(c.name)} aria-label={tx(c.name)} aria-pressed={colors.includes(c.id)} onClick={() => toggle("color", c.id)} className={`grid size-9 place-items-center rounded-full border ${colors.includes(c.id) ? "border-foreground" : "border-transparent"}`}>
              <span className="size-6 rounded-full border border-foreground/20" style={{ background: c.hex }} />
            </button>
          ))}
        </div>
      ))}
      {group(t("Availability", "প্রাপ্যতা"), (
        <label className="flex items-center gap-2.5 text-sm">
          <input type="checkbox" checked={inStock} onChange={() => set("stock", inStock ? "" : "1")} className="size-4 accent-[hsl(var(--primary))]" />
          {t("In stock only", "শুধু স্টকে আছে")}
        </label>
      ))}
      <button type="button" onClick={clear} className="text-sm underline underline-offset-4">{t("Clear all filters", "সব ফিল্টার মুছুন")}</button>
    </div>
  );

  return (
    <>
      <PageHeader title={title} intro={intro} />
      <div className={`${wrap} grid gap-10 py-8 lg:grid-cols-[15rem_1fr] lg:py-12`}>
        <aside className="hidden lg:block">{filters}</aside>
        <div className="min-w-0">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <input type="search" value={q} onChange={(e) => set("q", e.target.value)} placeholder={t("Search products", "পণ্য খুঁজুন")} aria-label={t("Search products", "পণ্য খুঁজুন")} className="h-11 w-full min-w-0 rounded-sm border border-input bg-background px-3 text-base sm:w-64 sm:text-sm" />
            <button className={`${ctaOutline} !min-h-11 !px-4 lg:hidden`} onClick={() => setOpen(true)}><SlidersHorizontal className="size-4" />{t("Filter", "ফিল্টার")}</button>
            <select value={sort} onChange={(e) => set("sort", e.target.value)} aria-label={t("Sort by", "সাজান")} className="h-11 flex-1 rounded-sm border border-input bg-background px-3 text-sm sm:order-last sm:ml-auto sm:flex-none">
              <option value="newest">{t("Newest", "নতুন আগে")}</option>
              <option value="popular">{t("Most popular", "জনপ্রিয়")}</option>
              <option value="price-asc">{t("Price: low to high", "মূল্য: কম থেকে বেশি")}</option>
              <option value="price-desc">{t("Price: high to low", "মূল্য: বেশি থেকে কম")}</option>
            </select>
            <p className="text-sm text-muted-foreground" aria-live="polite">{num(results.length)} {t("products", "টি পণ্য")}</p>
          </div>
          {isLoading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">{Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="aspect-[4/5]" />)}</div>
          ) : isError ? (
            <div role="alert" className="py-16 text-center">
              <p className="mb-4">{t("We couldn't load products.", "পণ্য লোড করা যায়নি।")}</p>
              <button className={ctaSolid} onClick={() => refetch()}>{t("Try again", "আবার চেষ্টা করুন")}</button>
            </div>
          ) : results.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-20 text-center">
              <SearchX className="size-9 text-gold" />
              <h2 className="font-display text-3xl">{t("Nothing matches yet", "কিছু পাওয়া যায়নি")}</h2>
              <button className={ctaSolid} onClick={clear}>{t("Clear all filters", "সব ফিল্টার মুছুন")}</button>
            </div>
          ) : (
            <>
              <ProductGrid items={results.slice(0, shown)} />
              {shown < results.length && (
                <div className="mt-10 text-center">
                  <button className={ctaOutline} onClick={() => setShown(shown + PAGE)}>{t("Load more", "আরও দেখুন")}</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-[85vw] max-w-sm overflow-y-auto">
          <SheetTitle>{t("Filters", "ফিল্টার")}</SheetTitle>
          <SheetDescription className="sr-only">{t("Narrow the product list", "পণ্য বাছাই করুন")}</SheetDescription>
          {filters}
          <button className={`${ctaSolid} shrink-0`} onClick={() => setOpen(false)}>{t(`Show ${results.length} products`, `${num(results.length)}টি পণ্য দেখুন`)}</button>
        </SheetContent>
      </Sheet>
    </>
  );
}
