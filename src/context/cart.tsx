"use client";
import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";
export type CartItem = { slug: string; name: string; img: string; weight: string; price: number; qty: number };
type Ctx = { items: CartItem[]; add: (i: CartItem) => void; remove: (slug: string, weight: string) => void; setQty: (slug: string, weight: string, qty: number) => void; clear: () => void; count: number; subtotal: number; open: boolean; setOpen: (b: boolean) => void; toast: string };
const CartCtx = createContext<Ctx | null>(null);
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  useEffect(() => { try { const raw = localStorage.getItem("nf-cart"); if (raw) setItems(JSON.parse(raw)); } catch {} }, []);
  useEffect(() => { try { localStorage.setItem("nf-cart", JSON.stringify(items)); } catch {} }, [items]);
  const add = useCallback((i: CartItem) => {
    setItems((prev) => { const ex = prev.find((x) => x.slug === i.slug && x.weight === i.weight);
      if (ex) return prev.map((x) => x === ex ? { ...x, qty: x.qty + i.qty } : x);
      return [...prev, i]; });
    setToast("কার্টে যোগ হয়েছে ✓"); setTimeout(() => setToast(""), 2200);
  }, []);
  const remove = (slug: string, weight: string) => setItems((p) => p.filter((x) => !(x.slug === slug && x.weight === weight)));
  const setQty = (slug: string, weight: string, qty: number) => setItems((p) => qty < 1 ? p.filter((x) => !(x.slug === slug && x.weight === weight)) : p.map((x) => x.slug === slug && x.weight === weight ? { ...x, qty } : x));
  const clear = () => setItems([]);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  return <CartCtx.Provider value={{ items, add, remove, setQty, clear, count, subtotal, open, setOpen, toast }}>{children}</CartCtx.Provider>;
}
export const useCart = () => { const c = useContext(CartCtx); if (!c) throw new Error("cart"); return c; };
