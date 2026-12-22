import { IconBrandFacebook, IconBrandInstagram, IconBrandYoutube } from "@tabler/icons-react";
import { ChevronDown, Heart, MapPin, Menu, Search, ShoppingBag, User } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { categories, collections, photo, products, type Category, type L } from "../data";
import { useShop } from "../store";
import { ctaSolid, isEmail, Logo, wrap } from "./common";
import { Price } from "./product";

type Item = { to: string; label: L; menu?: Category | "collections" };
const l = (en: string, bn: string) => ({ en, bn });

const NAV: Item[] = [
  { to: "/", label: l("Home", "হোম") },
  { to: "/men", label: l("Men", "পুরুষ"), menu: "men" },
  { to: "/women", label: l("Women", "নারী"), menu: "women" },
  { to: "/kids", label: l("Kids", "শিশু"), menu: "kids" },
  { to: "/new-arrivals", label: l("New Arrivals", "নতুন পণ্য") },
  { to: "/collections", label: l("Collections", "কালেকশন"), menu: "collections" },
  { to: "/sale", label: l("Sale", "সেল") },
];

function menuLinks(menu: Category | "collections") {
  if (menu === "collections")
    return collections.map((c) => ({ to: `/shop?collection=${c.id}`, label: c.title }));
  const kinds = new Map(products.filter((p) => p.category === menu).map((p) => [p.kind.en, p.kind]));
  return [...kinds.values()].map((k) => ({ to: `/shop?category=${menu}&q=${encodeURIComponent(k.en)}`, label: k }));
}

function LangSwitch() {
  const { lang, setLang } = useShop();
  return (
    <button onClick={() => setLang(lang === "en" ? "bn" : "en")} className="h-10 px-2 text-xs font-semibold" aria-label={lang === "en" ? "বাংলায় দেখুন" : "View in English"}>
      {lang === "en" ? "বাংলা" : "EN"}
    </button>
  );
}

export function Header() {
  const { t, tx, num, cartCount, wishlist, setCartOpen, setSearchOpen } = useShop();
  const [menu, setMenu] = useState<Item | null>(null);
  const [drawer, setDrawer] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setMenu(null);
    setDrawer(false);
  }, [location.pathname, location.search]);

  const iconBtn = "relative grid size-10 place-items-center hover:text-primary";
  const count = (n: number) => n > 0 && <span className="absolute right-0 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[0.6rem] font-semibold text-primary-foreground">{num(n)}</span>;

  return (
    <>
      <div className="bg-primary px-4 py-2 text-center text-[0.7rem] tracking-[0.12em] text-primary-foreground">
        {t("Discover Your Style | New Collection Available Now", "আপনার স্টাইল খুঁজুন | নতুন কালেকশন এসেছে")}
      </div>
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur" onMouseLeave={() => setMenu(null)} onKeyDown={(e) => e.key === "Escape" && setMenu(null)}>
        <div className={`${wrap} flex h-16 items-center justify-between gap-2 lg:h-20`}>
          <div className="flex flex-1 items-center xl:flex-none">
            <button className={`${iconBtn} xl:hidden`} onClick={() => setDrawer(true)} aria-label={t("Open menu", "মেনু খুলুন")}><Menu className="size-5" /></button>
            <span className="hidden xl:block"><Logo /></span>
          </div>
          <span className="xl:hidden"><Logo /></span>
          <nav className="hidden h-full items-stretch gap-6 xl:flex" aria-label="Main">
            {NAV.map((item) => (
              <Link key={item.to} to={item.to} onMouseEnter={() => setMenu(item.menu ? item : null)} onFocus={() => setMenu(item.menu ? item : null)}
                aria-current={location.pathname === item.to ? "page" : undefined}
                className={`flex items-center gap-1 border-b-2 text-[0.8rem] font-medium transition-colors ${location.pathname === item.to ? "border-gold" : "border-transparent hover:border-gold"} ${item.to === "/sale" ? "text-destructive" : ""}`}>
                {tx(item.label)}
                {item.menu && <ChevronDown className="size-3" />}
              </Link>
            ))}
          </nav>
          <div className="flex flex-1 items-center justify-end xl:flex-none">
            <span className="hidden sm:block"><LangSwitch /></span>
            <button className={iconBtn} onClick={() => setSearchOpen(true)} aria-label={t("Search", "খুঁজুন")}><Search className="size-5" /></button>
            <Link to="/customer-login" className={`${iconBtn} max-sm:hidden`} aria-label={t("Account", "অ্যাকাউন্ট")}><User className="size-5" /></Link>
            <Link to="/wishlist" className={`${iconBtn} max-[399px]:hidden`} aria-label={t("Wishlist", "উইশলিস্ট")}><Heart className="size-5" />{count(wishlist.length)}</Link>
            <button className={iconBtn} onClick={() => setCartOpen(true)} aria-label={t("Shopping cart", "শপিং কার্ট")}><ShoppingBag className="size-5" />{count(cartCount)}</button>
          </div>
        </div>
        {menu?.menu && (
          <div className="absolute inset-x-0 top-full hidden border-b bg-background shadow-xl xl:block">
            <div className={`${wrap} grid grid-cols-[1fr_1fr_20rem] gap-10 py-8`}>
              <div>
                <p className="eyebrow mb-4 text-muted-foreground">{t("Shop by style", "ধরন অনুযায়ী")}</p>
                <ul className="space-y-2.5">
                  {menuLinks(menu.menu).map((x) => <li key={x.to}><Link to={x.to} className="text-sm hover:text-primary hover:underline">{tx(x.label)}</Link></li>)}
                </ul>
              </div>
              <div>
                <p className="eyebrow mb-4 text-muted-foreground">{t("Discover", "আবিষ্কার করুন")}</p>
                <ul className="space-y-2.5 text-sm">
                  <li><Link to={menu.to} className="hover:underline">{t("View all", "সব দেখুন")} — {tx(menu.label)}</Link></li>
                  <li><Link to="/best-sellers" className="hover:underline">{t("Best Sellers", "বেস্ট সেলার")}</Link></li>
                  <li><Link to="/new-arrivals" className="hover:underline">{t("New Arrivals", "নতুন পণ্য")}</Link></li>
                </ul>
              </div>
              <Link to={menu.to} className="block overflow-hidden">
                <img src={photo(categories.find((c) => c.id === menu.menu)?.image ?? "1445205170230-053b83016050", 640, 400)} alt={tx(menu.label)} className="aspect-[16/10] w-full object-cover" />
              </Link>
            </div>
          </div>
        )}
      </header>

      <Sheet open={drawer} onOpenChange={setDrawer}>
        <SheetContent side="left" className="w-[85vw] max-w-sm overflow-y-auto">
          <SheetTitle className="sr-only">{t("Menu", "মেনু")}</SheetTitle>
          <SheetDescription className="sr-only">{t("Site navigation", "সাইট নেভিগেশন")}</SheetDescription>
          <div className="self-start"><Logo /></div>
          <nav className="mt-4 flex flex-col divide-y">
            {[...NAV, { to: "/best-sellers", label: l("Best Sellers", "বেস্ট সেলার") }, { to: "/wishlist", label: l("Wishlist", "উইশলিস্ট") }, { to: "/customer-login", label: l("Account", "অ্যাকাউন্ট") }, { to: "/track", label: l("Order Tracking", "অর্ডার ট্র্যাকিং") }].map((x) => (
              <Link key={x.to} to={x.to} onClick={() => setDrawer(false)} className="py-3 text-sm font-medium">{tx(x.label)}</Link>
            ))}
          </nav>
          <div className="mt-2"><LangSwitch /></div>
        </SheetContent>
      </Sheet>
    </>
  );
}

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, t, tx } = useShop();
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const needle = q.trim().toLowerCase();
  const hits = needle ? products.filter((p) => `${p.name.en} ${p.name.bn} ${p.kind.en} ${p.kind.bn} ${p.category}`.toLowerCase().includes(needle)) : [];
  function submit(e: FormEvent) {
    e.preventDefault();
    setSearchOpen(false);
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`);
  }
  return (
    <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
      <DialogContent className="top-6 max-h-[85vh] w-[calc(100%-1.5rem)] max-w-2xl translate-y-0 overflow-y-auto sm:max-w-2xl">
        <DialogTitle className="font-display text-2xl">{t("Search the store", "পণ্য খুঁজুন")}</DialogTitle>
        <DialogDescription className="sr-only">{t("Search products by name or type", "নাম বা ধরন দিয়ে পণ্য খুঁজুন")}</DialogDescription>
        <form onSubmit={submit} className="flex gap-2">
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Try “shirt” or “saree”", "“শার্ট” বা “শাড়ি” লিখুন")} aria-label={t("Search", "খুঁজুন")} className="h-12 min-w-0 flex-1 border-b border-foreground bg-transparent text-base outline-none" />
          <button className={ctaSolid}>{t("Search", "খুঁজুন")}</button>
        </form>
        {needle && hits.length === 0 && <p className="py-6 text-sm text-muted-foreground">{t("No products match your search.", "কোনো পণ্য পাওয়া যায়নি।")}</p>}
        <ul className="divide-y">
          {hits.slice(0, 6).map((p) => (
            <li key={p.id}>
              <Link to={`/product/${p.id}`} onClick={() => setSearchOpen(false)} className="flex items-center gap-3 py-2 hover:bg-muted">
                <img src={p.images[0]} alt="" className="aspect-[4/5] w-14 object-cover" />
                <span className="flex-1 text-sm">{tx(p.name)}</span>
                <Price product={p} />
              </Link>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}

export function Newsletter() {
  const { t } = useShop();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault();
    if (!isEmail(email)) return setError(t("Enter a valid email address.", "সঠিক ইমেইল ঠিকানা দিন।"));
    setError("");
    setEmail("");
    toast.info(t("Preview only: your email has not been saved yet. Sign-ups open soon.", "শুধু প্রিভিউ: আপনার ইমেইল এখনো সংরক্ষণ করা হয়নি। শীঘ্রই চালু হবে।"));
  }
  return (
    <section className="border-y bg-secondary">
      <div className={`${wrap} flex flex-col items-center py-16 text-center`}>
        <p className="eyebrow text-muted-foreground">{t("Newsletter", "নিউজলেটার")}</p>
        <h2 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">{t("Be first to see what's new", "নতুন কালেকশনের খবর সবার আগে")}</h2>
        <form onSubmit={submit} noValidate className="mt-6 flex w-full max-w-md flex-col gap-2 sm:flex-row">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label={t("Email address", "ইমেইল ঠিকানা")} aria-invalid={!!error} placeholder={t("Email address", "ইমেইল ঠিকানা")} className="h-12 min-w-0 rounded-sm border border-input bg-background px-4 text-base sm:flex-1 sm:text-sm" />
          <button className={ctaSolid}>{t("Subscribe", "সাবস্ক্রাইব")}</button>
        </form>
        {error && <p role="alert" className="mt-2 text-xs text-destructive">{error}</p>}
      </div>
    </section>
  );
}

export function SocialIcons() {
  const { t } = useShop();
  return (
    <div className="flex gap-2">
      {([["Facebook", IconBrandFacebook], ["Instagram", IconBrandInstagram], ["YouTube", IconBrandYoutube]] as const).map(([name, Icon]) => (
        <button key={name} aria-label={name} onClick={() => toast.info(t(`Our official ${name} page will be linked soon.`, `আমাদের অফিসিয়াল ${name} পেজ শীঘ্রই যুক্ত হবে।`))} className="grid size-10 place-items-center rounded-full border hover:border-gold">
          <Icon className="size-4" />
        </button>
      ))}
    </div>
  );
}

export function Footer() {
  const { t } = useShop();
  const columns: [string, [string, string][]][] = [
    [t("Quick Links", "দ্রুত লিংক"), [["/about", t("About Us", "আমাদের সম্পর্কে")], ["/contact", t("Contact Us", "যোগাযোগ")], ["/faq", t("FAQ", "সাধারণ প্রশ্ন")], ["/account", t("My Account", "আমার অ্যাকাউন্ট")]]],
    [t("Shop", "কেনাকাটা"), [["/men", t("Men", "পুরুষ")], ["/women", t("Women", "নারী")], ["/kids", t("Kids", "শিশু")], ["/new-arrivals", t("New Arrivals", "নতুন পণ্য")], ["/best-sellers", t("Best Sellers", "বেস্ট সেলার")], ["/sale", t("Sale & Offers", "সেল ও অফার")]]],
    [t("Customer Support", "গ্রাহক সেবা"), [["/track", t("Order Tracking", "অর্ডার ট্র্যাকিং")], ["/shipping-policy", t("Shipping Policy", "শিপিং নীতি")], ["/returns", t("Return & Refund", "রিটার্ন ও রিফান্ড")], ["/privacy", t("Privacy Policy", "গোপনীয়তা নীতি")], ["/terms", t("Terms & Conditions", "শর্তাবলি")]]],
  ];
  return (
    <footer className="bg-background">
      <div className={`${wrap} grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]`}>
        <div className="space-y-4">
          <div className="w-fit"><Logo /></div>
          <p className="max-w-xs text-sm text-muted-foreground">{t("Thoughtfully selected ready-made fashion for men, women and children, from Narayanganj.", "নারায়ণগঞ্জ থেকে নারী, পুরুষ ও শিশুদের জন্য বাছাই করা রেডিমেড পোশাক।")}</p>
          <p className="flex items-center gap-2 text-sm"><MapPin className="size-4 shrink-0 text-gold" /> {t("NC Tower, Narayanganj, Bangladesh", "এনসি টাওয়ার, নারায়ণগঞ্জ, বাংলাদেশ")}</p>
          <SocialIcons />
        </div>
        {columns.map(([title, links]) => (
          <div key={title}>
            <h3 className="eyebrow mb-4">{title}</h3>
            <ul className="space-y-2.5">
              {links.map(([to, label]) => <li key={to}><Link to={to} className="text-sm text-muted-foreground hover:text-foreground">{label}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t">
        <div className={`${wrap} flex flex-col items-center justify-between gap-3 py-5 text-xs text-muted-foreground sm:flex-row`}>
          <p>© {new Date().getFullYear()} Sumons Creation. {t("All rights reserved.", "সর্বস্বত্ব সংরক্ষিত।")}</p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span>{t("Payments (coming soon):", "পেমেন্ট (শীঘ্রই):")}</span>
            {["COD", "Nagad", "bKash", "SSLCommerz"].map((m) => <span key={m} className="border px-2 py-0.5">{m}</span>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
