/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useEffect, useState } from 'react';

type CartItem = { productKey: string; title: string; price: number; qty: number };

type CartContextType = {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (productKey: string) => void;
  clear: () => void;
  total: number;
  checkout: () => Promise<Record<string, unknown>>;
};

const CartContext = createContext<CartContextType | null>(null);

export const useCart = () => {
  const c = useContext(CartContext);
  if (!c) throw new Error('useCart must be used within CartProvider');
  return c;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem('uae_cart');
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  });

  useEffect(() => { localStorage.setItem('uae_cart', JSON.stringify(items)); }, [items]);

  const add = (item: CartItem) => {
    setItems((prev) => {
      const found = prev.find((p) => p.productKey === item.productKey);
      if (found) return prev.map((p) => p.productKey === item.productKey ? { ...p, qty: p.qty + item.qty } : p);
      return [...prev, item];
    });
  };

  const remove = (productKey: string) => setItems((prev) => prev.filter((p) => p.productKey !== productKey));
  const clear = () => setItems([]);

  const total = items.reduce((s, it) => s + it.price * it.qty, 0);

  const checkout = async () => {
    // Simple order POST to backend; expects auth token in localStorage 'uae_token' if logged in
    const token = localStorage.getItem('uae_token');
    const res = await fetch((import.meta.env.VITE_API_BASE_URL || '') + '/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify({ items: items.map(i => ({ productKey: i.productKey, quantity: i.qty, price: i.price })), total })
    });
    if (!res.ok) throw new Error('Checkout failed');
    const json = await res.json();
    clear();
    return json;
  };

  return <CartContext.Provider value={{ items, add, remove, clear, total, checkout }}>{children}</CartContext.Provider>;
};
