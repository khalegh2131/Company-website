"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = {
  id: number;
  slug: string;
  sku: string;
  name: string;
  brand: string;
  price: number;
  unit: string;
  minQty: number;
  qty: number;
  icon: string;
  image: string;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  remove: (id: number) => void;
  setQty: (id: number, qty: number) => void;
  clear: () => void;
  ready: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "arman-quote-list-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const add = useCallback((item: Omit<CartItem, "qty">, qty = 1) => {
    setItems((current) => {
      const existing = current.find((row) => row.id === item.id);
      if (existing) {
        return current.map((row) =>
          row.id === item.id ? { ...row, qty: row.qty + Math.max(qty, item.minQty || 1) } : row,
        );
      }
      return [...current, { ...item, qty: Math.max(qty, item.minQty || 1) }];
    });
  }, []);

  const remove = useCallback((id: number) => {
    setItems((current) => current.filter((row) => row.id !== id));
  }, []);

  const setQty = useCallback((id: number, qty: number) => {
    setItems((current) =>
      current.map((row) => (row.id === id ? { ...row, qty: Math.max(1, Math.floor(qty) || 1) } : row)),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, row) => sum + row.qty, 0);
    const total = items.reduce((sum, row) => sum + row.price * row.qty, 0);
    return { items, count, total, add, remove, setQty, clear, ready };
  }, [items, add, remove, setQty, clear, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
