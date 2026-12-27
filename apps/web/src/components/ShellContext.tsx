"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  calculateCartTotals,
  type CartItem,
  type CartTotals,
} from "@juneeth/core";

interface ShellContextValue {
  items: CartItem[];
  totals: CartTotals;
  promoCode: string;
  setPromoCode: (code: string) => void;
  addToCart: (courseId: string) => void;
  removeFromCart: (courseId: string) => void;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const ShellContext = createContext<ShellContextValue | null>(null);

export function ShellProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [promoCode, setPromoCode] = useState("");
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);

  const totals = useMemo(
    () => calculateCartTotals(items, promoCode),
    [items, promoCode]
  );

  const addToCart = (courseId: string) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.courseId === courseId);
      if (existing) {
        return prev.map((i) =>
          i.courseId === courseId ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { courseId, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (courseId: string) => {
    setItems((prev) => prev.filter((i) => i.courseId !== courseId));
  };

  return (
    <ShellContext.Provider
      value={{
        items,
        totals,
        promoCode,
        setPromoCode,
        addToCart,
        removeFromCart,
        isCartOpen,
        setCartOpen,
        isSearchOpen,
        setSearchOpen,
      }}
    >
      {children}
    </ShellContext.Provider>
  );
}

export function useShell() {
  const ctx = useContext(ShellContext);
  if (!ctx) {
    throw new Error("useShell must be used inside ShellProvider");
  }
  return ctx;
}
