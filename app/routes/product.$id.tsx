import { PackageSearch, Store, Truck } from "lucide-react";
import { useState, type PointerEvent } from "react";
import { Link, useParams } from "react-router";

import { EmptyState, Note, SectionTitle, wrap } from "@/shop/components/common";
import { BuyBox, Price, ProductGrid } from "@/shop/components/product";
import { getProduct, products, type Product } from "@/shop/data";
import { useShop } from "@/shop/store";

function Gallery({ product }: { product: Product }) {
  const { t, tx, num } = useShop();
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  function move(e: PointerEvent<HTMLButtonElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  }
  return (
    <div className="flex flex-col gap-3 sm:flex-row-reverse">
      <button
        type="button"
        onClick={(e) => { move(e as unknown as PointerEvent<HTMLButtonElement>); setZoom(!zoom); }}
        onPointerMove={move}
        onPointerLeave={() => setZoom(false)}
        aria-label={t("Toggle image zoom", "ছবি জুম করুন")}
        className={`relative aspect-[4/5] min-w-0 flex-1 overflow-hidden bg-muted ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}
      >
        <img src={product.images[active]} alt={tx(product.name)} className="size-full object-cover transition-transform duration-300" style={{ transform: zoom ? "scale(2)" : undefined, transformOrigin: origin }} />
      </button>
      <div className="flex gap-3 sm:w-20 sm:flex-col">
        {product.images.map((src, i) => (
          <button key={src} type="button" onClick={() => { setActive(i); setZoom(false); }} aria-pressed={active === i} aria-label={`${t("Image", "ছবি")} ${num(i + 1)}`} className={`aspect-[4/5] w-20 overflow-hidden border-2 ${active === i ? "border-primary" : "border-transparent"}`}>
            <img src={src} alt="" className="size-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ProductPage() {
  const { id } = useParams();
  const { t, tx } = useShop();
  const product = getProduct(id);

  if (!product)
    return <EmptyState icon={<PackageSearch className="size-10" />} title={t("Product not found", "পণ্যটি পাওয়া যায়নি")} text={t("It may have been removed or the link is wrong.", "পণ্যটি সরানো হয়েছে অথবা লিংকটি ভুল।")} action={t("Back to shop", "দোকানে ফিরুন")} />;

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const specs = [
    [t("Fabric", "কাপড়"), tx(product.fabric)],
    [t("Fit", "ফিট"), tx(product.fit)],
    [t("Care", "যত্ন"), tx(product.care)],
    [t("Sizes", "সাইজ"), product.sizes.join(", ")],
  ];
  const panel = "border-b py-4 [&>summary]:cursor-pointer [&>summary]:text-sm [&>summary]:font-semibold";

  return (
    <div key={product.id} className={`${wrap} py-6 lg:py-10`}>
      <nav className="mb-5 flex flex-wrap gap-2 text-xs text-muted-foreground" aria-label="Breadcrumb">
        <Link to="/">{t("Home", "হোম")}</Link>/
        <Link to={`/${product.category}`}>{product.category === "men" ? t("Men", "পুরুষ") : product.category === "women" ? t("Women", "নারী") : t("Kids", "শিশু")}</Link>/
        <span className="text-foreground">{tx(product.name)}</span>
      </nav>
      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <Gallery product={product} />
        <div className="space-y-5 lg:max-w-lg">
          <p className="eyebrow text-muted-foreground">{tx(product.kind)}</p>
          <h1 className="font-display text-4xl font-semibold sm:text-5xl">{tx(product.name)}</h1>
          <Price product={product} large />
          <p className="text-sm text-muted-foreground">{tx(product.description)}</p>
          <BuyBox product={product} full />
          <div className="space-y-2 bg-secondary p-4 text-sm">
            <p className="flex gap-3"><Truck className="size-5 shrink-0 text-gold" />{t("Estimated delivery: ৳60 Narayanganj, ৳80 Dhaka, ৳130 elsewhere (demo rates).", "আনুমানিক ডেলিভারি: নারায়ণগঞ্জ ৳৬০, ঢাকা ৳৮০, অন্যত্র ৳১৩০ (ডেমো রেট)।")}</p>
            <p className="flex gap-3"><Store className="size-5 shrink-0 text-gold" />{t("Visit us at NC Tower, Narayanganj.", "এনসি টাওয়ার, নারায়ণগঞ্জে আসুন।")}</p>
          </div>
          <div>
            <details className={panel} open>
              <summary>{t("Specifications", "পণ্যের বিবরণ")}</summary>
              <dl className="mt-3 space-y-1.5 text-sm">
                {specs.map(([k, v]) => <div key={k} className="grid grid-cols-[7rem_1fr]"><dt className="text-muted-foreground">{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </details>
            <details className={panel}>
              <summary>{t("Delivery & returns", "ডেলিভারি ও রিটার্ন")}</summary>
              <p className="mt-3 text-sm text-muted-foreground">{t("Delivery times and return terms are being finalised. See our ", "ডেলিভারির সময় ও রিটার্নের শর্ত চূড়ান্ত করা হচ্ছে। দেখুন ")}<Link to="/shipping-policy" className="underline">{t("shipping policy", "শিপিং নীতি")}</Link>.</p>
            </details>
            <details className={panel}>
              <summary>{t("Customer reviews", "ক্রেতার রিভিউ")}</summary>
              <div className="mt-3 space-y-3 text-sm">
                <Note>{t("Sample review for demonstration only. Real reviews will appear once ordering is live.", "শুধু ডেমোর জন্য নমুনা রিভিউ। অর্ডার চালু হলে আসল রিভিউ দেখা যাবে।")}</Note>
                <p>★★★★★ — {t("“Nice finish and true to size.” (Sample)", "“ফিনিশিং সুন্দর, সাইজ ঠিক।” (নমুনা)")}</p>
              </div>
            </details>
          </div>
        </div>
      </div>
      <section className="py-16">
        <SectionTitle eyebrow={t("You may also like", "আরও পছন্দ হতে পারে")} title={t("Related Products", "সম্পর্কিত পণ্য")} />
        <ProductGrid items={related} />
      </section>
    </div>
  );
}
