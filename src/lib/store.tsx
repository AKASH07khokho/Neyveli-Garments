import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { CartLine } from "./products";

type Store = {
  cart: CartLine[];
  wishlist: string[];
  addToCart: (line: CartLine) => void;
  setQty: (i: number, qty: number) => void;
  removeLine: (i: number) => void;
  clearCart: () => void;
  toggleWish: (id: string) => void;
  cartCount: number;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWish] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("khelo-cart") ?? "[]"));
      setWish(JSON.parse(localStorage.getItem("khelo-wish") ?? "[]"));
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) localStorage.setItem("khelo-cart", JSON.stringify(cart));
  }, [cart, loaded]);
  useEffect(() => {
    if (loaded) localStorage.setItem("khelo-wish", JSON.stringify(wishlist));
  }, [wishlist, loaded]);

  const value: Store = {
    cart,
    wishlist,
    cartCount: cart.reduce((s, l) => s + l.qty, 0),
    addToCart: (line) =>
      setCart((c) => {
        const i = c.findIndex((l) => l.id === line.id && l.size === line.size && l.color === line.color);
        if (i === -1) return [...c, line];
        return c.map((l, j) => (j === i ? { ...l, qty: l.qty + line.qty } : l));
      }),
    setQty: (i, qty) => setCart((c) => c.map((l, j) => (j === i ? { ...l, qty: Math.max(1, Math.min(10, qty)) } : l))),
    removeLine: (i) => setCart((c) => c.filter((_, j) => j !== i)),
    clearCart: () => setCart([]),
    toggleWish: (id) => setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside StoreProvider");
  return s;
}
