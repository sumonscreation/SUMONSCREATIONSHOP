import { Link } from "react-router";

import { ctaSolid, PageHeader, wrap } from "@/shop/components/common";
import { collections, photo } from "@/shop/data";
import { useShop } from "@/shop/store";

export default function Collections() {
  const { t, tx } = useShop();
  return (
    <>
      <PageHeader title={t("Collections", "কালেকশন")} intro={t("Four edits, each with its own mood.", "চারটি কালেকশন, প্রতিটির আলাদা আমেজ।")} />
      <div className={`${wrap} grid gap-10 py-12 md:grid-cols-2`}>
        {collections.map((c) => (
          <article key={c.id}>
            <Link to={`/shop?collection=${c.id}`} className="block aspect-[4/5] overflow-hidden">
              <img src={photo(c.image, 900)} alt={tx(c.title)} loading="lazy" className="size-full object-cover transition-transform duration-700 hover:scale-105" />
            </Link>
            <h2 className="mt-5 font-display text-4xl font-semibold">{tx(c.title)}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{tx(c.text)}</p>
            <Link to={`/shop?collection=${c.id}`} className={`${ctaSolid} mt-5`}>{t("Shop the edit", "কালেকশন কিনুন")}</Link>
          </article>
        ))}
      </div>
    </>
  );
}
