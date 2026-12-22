import { BadgeCheck, HandHeart, Shirt, ShoppingBag, Wallet } from "lucide-react";
import { Link } from "react-router";
import { toast } from "sonner";

import { ctaSolid, cta, SectionTitle, wrap } from "@/shop/components/common";
import { Newsletter } from "@/shop/components/chrome";
import { ProductGrid } from "@/shop/components/product";
import { categories, collections, photo, products } from "@/shop/data";
import { useShop } from "@/shop/store";

export function meta() {
  return [
    { title: "Sumons Creation — Fashion in Narayanganj" },
    { name: "description", content: "Ready-made fashion for men, women and kids from Sumons Creation, NC Tower, Narayanganj." },
  ];
}

export default function HomeRoute() {
  const { t, tx } = useShop();
  const newest = products.filter((p) => p.isNew).slice(0, 4);
  const best = [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  const why = [
    [Shirt, t("Carefully Selected Products", "যত্নে বাছাই করা পণ্য"), t("Each piece is chosen for cut, cloth and wearability.", "কাট, কাপড় ও আরাম দেখে প্রতিটি পোশাক বাছাই।")],
    [BadgeCheck, t("Quality-Focused Collection", "মানসম্মত কালেকশন"), t("Attention to stitching and finish.", "সেলাই ও ফিনিশিংয়ে বিশেষ নজর।")],
    [Wallet, t("Affordable Fashion", "সাশ্রয়ী ফ্যাশন"), t("Considered style at fair prices.", "ন্যায্য দামে রুচিশীল স্টাইল।")],
    [ShoppingBag, t("Convenient Shopping", "সহজ কেনাকাটা"), t("Browse online or visit us at NC Tower.", "অনলাইনে দেখুন অথবা এনসি টাওয়ারে আসুন।")],
    [HandHeart, t("Customer-Focused Service", "গ্রাহকবান্ধব সেবা"), t("Help with size and styling in store.", "দোকানে সাইজ ও স্টাইল বাছতে সহায়তা।")],
  ] as const;
  const reviews = [
    [t("The fabric feels lovely and the fit was just right.", "কাপড়টি দারুণ আর ফিটিং একদম ঠিক।"), t("Sample customer A", "নমুনা ক্রেতা ক")],
    [t("Choosing my size online was simple.", "অনলাইনে সাইজ বাছাই করা সহজ ছিল।"), t("Sample customer B", "নমুনা ক্রেতা খ")],
    [t("Bright colours for the children, and comfortable too.", "বাচ্চাদের জন্য সুন্দর রঙ, আরামদায়কও।"), t("Sample customer C", "নমুনা ক্রেতা গ")],
  ];
  const gallery = ["1496747611176-843222e1e57c", "1516257984-b1b4d707412e", "1518831959646-742c3a14ebf7", "1529139574466-a303027c1d8b", "1488161628813-04466f872be2", "1515886657613-9f3515b0c78f"];

  return (
    <>
      <section className="grid bg-secondary lg:min-h-[78vh] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="order-2 flex flex-col justify-center px-6 py-12 sm:px-12 lg:order-1 xl:px-24">
          <p className="eyebrow rise mb-5 flex items-center gap-3 text-muted-foreground"><i className="h-px w-10 bg-gold" />{t("The new season", "নতুন মৌসুম")}</p>
          <h1 className="rise font-display text-5xl font-semibold leading-[1.02] text-primary sm:text-6xl xl:text-7xl">{t("Style That Speaks. Quality That Lasts.", "স্টাইলে প্রকাশ, মানে দীর্ঘস্থায়ী।")}</h1>
          <p className="rise mt-6 max-w-md text-muted-foreground">{t("Discover thoughtfully selected fashion collections designed for everyday confidence.", "প্রতিদিনের আত্মবিশ্বাসের জন্য যত্নে বাছাই করা ফ্যাশন কালেকশন।")}</p>
          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/collections" className={ctaSolid}>{t("Explore Collection", "কালেকশন দেখুন")}</Link>
            <Link to="/shop" className={`${cta} border border-primary text-primary hover:bg-primary hover:text-primary-foreground`}>{t("Shop Now", "কেনাকাটা করুন")}</Link>
          </div>
        </div>
        <div className="relative order-1 min-h-[52vh] lg:order-2">
          <img src={photo("1483985988355-763728e1935b", 1400, 1400)} alt={t("Woman in a burgundy coat with shopping bags", "বারগান্ডি কোট পরা একজন নারী")} className="absolute inset-0 size-full object-cover" fetchPriority="high" />
        </div>
      </section>

      <section className={`${wrap} py-16 lg:py-24`}>
        <SectionTitle eyebrow={t("Departments", "বিভাগ")} title={t("Shop by Category", "ক্যাটাগরি অনুযায়ী কেনাকাটা")} />
        <div className="grid gap-4 md:grid-cols-3">
          {categories.map((c) => (
            <Link key={c.id} to={c.to} className="group relative aspect-[4/5] overflow-hidden">
              <img src={photo(c.image, 800)} alt={tx(c.title)} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent" />
              <div className="absolute inset-x-6 bottom-6 text-white">
                <h3 className="font-display text-3xl font-semibold">{tx(c.title)}</h3>
                <span className="eyebrow mt-3 inline-block border-b border-gold pb-1">{t("Explore", "দেখুন")}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={`${wrap} pb-16 lg:pb-24`}>
        <SectionTitle eyebrow={t("Just in", "সদ্য এসেছে")} title={t("New Arrivals", "নতুন পণ্য")} to="/new-arrivals" link={t("View all", "সব দেখুন")} />
        <ProductGrid items={newest} />
      </section>

      <section className={`${wrap} space-y-6 pb-16 lg:pb-24`}>
        <SectionTitle eyebrow={t("Editorial", "এডিটোরিয়াল")} title={t("Featured Collections", "বিশেষ কালেকশন")} to="/collections" link={t("All collections", "সব কালেকশন")} />
        {collections.slice(0, 2).map((c, i) => (
          <Link key={c.id} to={`/shop?collection=${c.id}`} className="group grid items-stretch bg-secondary md:grid-cols-2">
            <div className={`aspect-[4/3] overflow-hidden ${i ? "md:order-2" : ""}`}>
              <img src={photo(c.image, 1000, 750, "&crop=faces,top")} alt={tx(c.title)} loading="lazy" className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center p-8 lg:p-20">
              <h3 className="font-display text-4xl font-semibold lg:text-5xl">{tx(c.title)}</h3>
              <p className="mt-4 max-w-sm text-muted-foreground">{tx(c.text)}</p>
              <span className="eyebrow mt-6 w-fit border-b border-gold pb-1">{t("Discover", "আবিষ্কার করুন")}</span>
            </div>
          </Link>
        ))}
      </section>

      <section className={`${wrap} pb-16 lg:pb-24`}>
        <SectionTitle eyebrow={t("Loved most", "সবার পছন্দ")} title={t("Best Sellers", "বেস্ট সেলার")} to="/best-sellers" link={t("View all", "সব দেখুন")} />
        <ProductGrid items={best} />
      </section>

      <section className="relative flex min-h-[26rem] items-center justify-center overflow-hidden">
        <img src={photo("1490481651871-ab68de25d43d", 1800, 800)} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative px-6 text-center text-white">
          <h2 className="font-display text-5xl font-semibold sm:text-7xl">{t("Refresh Your Wardrobe", "আপনার ওয়ারড্রোব সাজান নতুন করে")}</h2>
          <p className="mt-4">{t("Discover the Latest Fashion Collection.", "নতুন ফ্যাশন কালেকশন আবিষ্কার করুন।")}</p>
          <Link to="/sale" className={`${cta} mt-8 bg-white text-black hover:bg-white/85`}>{t("Shop the offers", "অফার দেখুন")}</Link>
        </div>
      </section>

      <section className={`${wrap} py-16 lg:py-24`}>
        <SectionTitle eyebrow={t("Our promise", "আমাদের অঙ্গীকার")} title={t("Why Choose Sumons Creation", "কেন সুমনস ক্রিয়েশন")} />
        <div className="grid gap-8 border-t pt-8 sm:grid-cols-2 lg:grid-cols-5">
          {why.map(([Icon, title, text]) => (
            <div key={title}>
              <Icon className="size-6 text-gold" strokeWidth={1.4} />
              <h3 className="mt-3 text-sm font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className={`${wrap} py-16`}>
          <p className="eyebrow mb-8 text-center opacity-80">{t("Sample reviews for demonstration — not real customer feedback", "ডেমোর জন্য নমুনা রিভিউ — প্রকৃত ক্রেতার মতামত নয়")}</p>
          <div className="grid gap-8 md:grid-cols-3">
            {reviews.map(([quoteText, who]) => (
              <figure key={who} className="border-t border-gold/60 pt-6">
                <blockquote className="font-display text-2xl">“{quoteText}”</blockquote>
                <figcaption className="mt-4 text-xs opacity-75">{who}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} py-16 lg:py-24`}>
        <SectionTitle eyebrow={t("Social", "সোশ্যাল")} title={t("Style Gallery", "স্টাইল গ্যালারি")} />
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {gallery.map((id) => (
            <Link key={id} to="/shop" aria-label={t("Shop the look", "এই লুক কিনুন")} className="group relative aspect-square overflow-hidden">
              <img src={photo(id, 500, 500)} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <button className={`${cta} border border-foreground/30`} onClick={() => toast.info(t("Our official social page will be linked soon.", "আমাদের অফিসিয়াল সোশ্যাল পেজ শীঘ্রই যুক্ত হবে।"))}>{t("Follow our style", "আমাদের ফলো করুন")}</button>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
