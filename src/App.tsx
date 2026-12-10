import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Products from "@/components/Products";
import Collections from "@/components/Collections";
import WhySoy from "@/components/WhySoy";
import About from "@/components/About";
import Care from "@/components/Care";
import Testimonials from "@/components/Testimonials";
import InstagramFeed from "@/components/InstagramFeed";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Orders from "@/components/Orders";
import Lightbox from "@/components/Lightbox";
import AdminPanel from "@/components/AdminPanel";
import { mergeCatalog, useRemoteCatalog } from "@/catalog";
import { cn } from "@/utils/cn";
import { clearHash } from "@/utils/url";

type CartItem = { name: string; price: number; qty: number };

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const addToCart = useCallback((p: { name: string; price: number }) => {
    setCart((prev) => {
      const found = prev.find((i) => i.name === p.name);
      if (found) return prev.map((i) => (i.name === p.name ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { name: p.name, price: p.price, qty: 1 }];
    });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast(p.name);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const { remote, setRemote } = useRemoteCatalog();
  const lists = useMemo(() => mergeCatalog(remote), [remote]);
  const [adminOpen, setAdminOpen] = useState(() => typeof window !== "undefined" && window.location.hash === "#admin");
  useEffect(() => {
    const onHash = () => setAdminOpen(window.location.hash === "#admin");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const closeAdmin = useCallback(() => {
    clearHash();
    setAdminOpen(false);
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const { count, total } = useMemo(() => {
    return {
      count: cart.reduce((s, i) => s + i.qty, 0),
      total: cart.reduce((s, i) => s + i.qty * i.price, 0),
    };
  }, [cart]);

  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar cartCount={count} cartTotal={total} cartItems={cart} onClearCart={clearCart} />
      <main>
        <Hero />
        <Marquee />
        <Products onAdd={addToCart} />
        <Collections onAdd={addToCart} lists={lists} />
        <Orders />
        <WhySoy />
        <About />
        <Care />
        <Testimonials />
        <InstagramFeed />
        <Contact />
      </main>
      <Footer />
      <Lightbox />
      {adminOpen && <AdminPanel remote={remote} onRemote={setRemote} onClose={closeAdmin} />}

      {/* toast */}
      <div
        aria-live="polite"
        className={cn(
          "fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-3 rounded-full border border-caramel/30 bg-espresso px-6 py-3.5 text-cream shadow-[0_18px_40px_-10px_rgba(58,43,34,0.45)] transition-all duration-500",
          toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        )}
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cocoa/60">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
            <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="text-xs font-light tracking-wide">
          Dodano do koszyka: <span className="font-medium">{toast}</span> <span className="text-clay">♥</span>
        </p>
      </div>
    </div>
  );
}
