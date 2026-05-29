"use client";

import { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from "react";
import type { ShopProduct } from "@/lib/data";

export interface CartItem extends ShopProduct {
  quantity: number;
  size?: string;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addToCart: (product: ShopProduct) => void;
  removeFromCart: (productId: string) => void;
  increaseQuantity: (productId: string) => void;
  decreaseQuantity: (productId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "kicks-cart";

function parsePrice(price: string) {
  return Number(price.replace(/[^0-9.]/g, ""));
}

type CartAction =
  | { type: "hydrate"; items: CartItem[] }
  | { type: "add"; product: ShopProduct }
  | { type: "remove"; productId: string }
  | { type: "increase"; productId: string }
  | { type: "decrease"; productId: string }
  | { type: "clear" };

function cartReducer(state: CartItem[], action: CartAction) {
  switch (action.type) {
    case "hydrate":
      return action.items;
    case "add": {
      const match = state.find((entry) => entry.id === action.product.id);
      if (match) {
        return state.map((entry) =>
          entry.id === action.product.id ? { ...entry, quantity: entry.quantity + 1 } : entry,
        );
      }

      return [...state, { ...action.product, quantity: 1 }];
    }
    case "remove":
      return state.filter((entry) => entry.id !== action.productId);
    case "increase":
      return state.map((entry) =>
        entry.id === action.productId ? { ...entry, quantity: entry.quantity + 1 } : entry,
      );
    case "decrease":
      return state
        .map((entry) =>
          entry.id === action.productId ? { ...entry, quantity: entry.quantity - 1 } : entry,
        )
        .filter((entry) => entry.quantity > 0);
    case "clear":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, [] as CartItem[]);
  const hasHydrated = useRef(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        dispatch({ type: "hydrate", items: JSON.parse(stored) as CartItem[] });
      }
    } catch {
      dispatch({ type: "hydrate", items: [] });
    }
    hasHydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hasHydrated.current) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const api = useMemo<CartContextValue>(() => {
    const addToCart = (product: ShopProduct) => {
      dispatch({ type: "add", product });
      try {
        setToastMessage(`${product.name} added to cart`);
        setToastOpen(true);
        window.setTimeout(() => setToastOpen(false), 3000);
      } catch {
        // no-op in SSR or if window unavailable
      }
    };

    const removeFromCart = (productId: string) => {
      dispatch({ type: "remove", productId });
    };

    const increaseQuantity = (productId: string) => {
      dispatch({ type: "increase", productId });
    };

    const decreaseQuantity = (productId: string) => {
      dispatch({ type: "decrease", productId });
    };

    const clearCart = () => dispatch({ type: "clear" });

    const itemCount = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce((total, item) => total + parsePrice(item.price) * item.quantity, 0);

    return {
      items,
      itemCount,
      subtotal,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      clearCart,
    };
  }, [items]);

  return (
    <CartContext.Provider value={api}>
      {children}
      {/* Render toast at provider level so it's available across the app */}
      {/* Lazy-load the Toast component to avoid hydration issues */}
      {typeof window !== "undefined" ? (
        // dynamic import to avoid adding to server bundle
        // simple require here is fine in client runtime
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        (() => {
          const { default: Toast } = require("@/components/ui/Toast");
          return <Toast message={toastMessage} open={toastOpen} onClose={() => setToastOpen(false)} />;
        })()
      ) : null}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
