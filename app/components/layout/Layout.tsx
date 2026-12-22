import { HeaderActionsProvider } from "@agent-native/toolkit/app-shell";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

import { CartDrawer } from "@/shop/components/cart";
import { Footer, Header, SearchOverlay } from "@/shop/components/chrome";
import { QuickView } from "@/shop/components/product";
import { ShopProvider } from "@/shop/store";

export function Layout({ children }: { children: React.ReactNode }) {
  const scroller = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return (
    <HeaderActionsProvider>
      <ShopProvider>
        <div ref={scroller} className="agent-native-app-main h-screen w-full overflow-x-clip overflow-y-auto bg-background text-foreground">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
        <CartDrawer />
        <SearchOverlay />
        <QuickView />
      </ShopProvider>
    </HeaderActionsProvider>
  );
}
