import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ALL_PRODUCTS, Product } from '../data/products';
import {
  addOrIncrementCartItem,
  addPairToCart,
  CartItem,
  CartSummary,
  removeCartItem,
  summarizeCart,
  updateCartItemQuantity,
} from '../utils/catalogue';

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  city: string;
  items: CartItem[];
  status: string;
}

interface CartContextValue {
  items: CartItem[];
  summary: CartSummary;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  orders: OrderRecord[];
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  addItem: (product: Product, size: string, quantity?: number) => void;
  addPair: (shirt: Product, shirtSize: string, trouser: Product, trouserSize: string, quantity?: number) => void;
  incrementItem: (key: string) => void;
  decrementItem: (key: string) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  placeOrderInquiry: (details: { name: string; email: string; phone: string; address: string; city: string; pincode: string }) => OrderRecord;
}

const STORAGE_CART_KEY = 'baza_vero_bag_v1';
const STORAGE_ORDERS_KEY = 'baza_vero_orders_v1';

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CART_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_ORDERS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [orders]);

  const summary = useMemo(() => summarizeCart(items), [items]);

  const value: CartContextValue = {
    items,
    summary,
    isCartOpen,
    isSearchOpen,
    orders,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    openSearch: () => setIsSearchOpen(true),
    closeSearch: () => setIsSearchOpen(false),
    addItem: (product, size, quantity = 1) => {
      setItems((prev) => addOrIncrementCartItem(prev, product, size, quantity));
      setIsCartOpen(true);
    },
    addPair: (shirt, shirtSize, trouser, trouserSize, quantity = 1) => {
      setItems((prev) => addPairToCart(prev, shirt, shirtSize, trouser, trouserSize, quantity));
      setIsCartOpen(true);
    },
    incrementItem: (key) => {
      setItems((prev) => updateCartItemQuantity(prev, key, 1));
    },
    decrementItem: (key) => {
      setItems((prev) => updateCartItemQuantity(prev, key, -1));
    },
    removeItem: (key) => {
      setItems((prev) => removeCartItem(prev, key));
    },
    clearCart: () => setItems([]),
    placeOrderInquiry: ({ name, email, city }) => {
      const hasPending = items.some((i) => i.priceInr === null);
      const record: OrderRecord = {
        id: `BV-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toISOString(),
        customerName: name.trim(),
        customerEmail: email.trim(),
        city: city.trim(),
        items: items.map((item) => {
          const fresh = ALL_PRODUCTS.find((p) => p.id === item.productId);
          return fresh ? { ...item, priceInr: fresh.priceInr } : item;
        }),
        status: hasPending
          ? 'Release Reservation Logged — Pending Final Price Confirmation'
          : 'Order Confirmed — Preparing Dispatch',
      };
      setOrders((prev) => [record, ...prev]);
      setItems([]);
      return record;
    },
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
