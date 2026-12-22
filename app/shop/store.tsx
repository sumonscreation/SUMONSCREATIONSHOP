import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { getProduct, type L, type Product } from "./data";
import type { CartLine, Coupon } from "./pricing";

export type Lang = "en" | "bn";

function usePersisted<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable: keep in memory */
    }
  }, [key, value]);
  return [value, setValue] as const;
}

function useShopState() {
  const [lang, setLang] = usePersisted<Lang>("sc-lang", "en");
  const [cart, setCart] = usePersisted<CartLine[]>("sc-cart", []);
  const [wishlist, setWishlist] = usePersisted<string[]>("sc-wishlist", []);
  const [coupon, setCoupon] = usePersisted<Coupon | null>("sc-coupon", null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (en: string, bn: string) => (lang === "bn" ? bn : en);
  const tx = (value: L) => value[lang];
  const num = (n: number) => n.toLocaleString(lang === "bn" ? "bn-BD" : "en-IN");
  const money = (n: number) => `৳${num(n)}`;

  return {
    lang, setLang, t, tx, num, money,
    cart,
    cartCount: cart.reduce((n, line) => n + line.qty, 0),
    addToCart(productId: string, size: string, color: string, qty = 1) {
      const key = `${productId}|${size}|${color}`;
      const max = getProduct(productId)?.stock ?? 0;
      setCart((lines) =>
        lines.some((x) => x.key === key)
          ? lines.map((x) => (x.key === key ? { ...x, qty: Math.min(max, x.qty + qty) } : x))
          : [...lines, { key, productId, size, color, qty: Math.min(max, qty) }],
      );
      toast.success(t("Added to your bag", "ব্যাগে যোগ হয়েছে"));
    },
    setQty(key: string, qty: number) {
      setCart((lines) =>
        lines.map((x) => (x.key === key ? { ...x, qty: Math.max(1, Math.min(getProduct(x.productId)?.stock ?? 1, qty)) } : x)),
      );
    },
    removeLine(key: string) {
      setCart((lines) => lines.filter((x) => x.key !== key));
      toast(t("Removed from your bag", "ব্যাগ থেকে সরানো হয়েছে"));
    },
    clearCart() {
      setCart([]);
      setCoupon(null);
    },
    wishlist,
    toggleWish(id: string) {
      const has = wishlist.includes(id);
      setWishlist(has ? wishlist.filter((x) => x !== id) : [...wishlist, id]);
      toast(has ? t("Removed from wishlist", "উইশলিস্ট থেকে সরানো হয়েছে") : t("Saved to wishlist", "উইশলিস্টে রাখা হয়েছে"));
    },
    coupon, setCoupon,
    cartOpen, setCartOpen,
    searchOpen, setSearchOpen,
    quickView, setQuickView,
  };
}

const ShopContext = createContext<ReturnType<typeof useShopState> | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  return <ShopContext.Provider value={useShopState()}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}
