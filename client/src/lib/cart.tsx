import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import type { WooProduct, CartItem } from "@shared/schema";

interface CartContextType {
  items: CartItem[];
  addItem: (product: WooProduct, quantity?: number, variationId?: number, variationAttributes?: Record<string, string>) => void;
  removeItem: (productId: number, variationId?: number) => void;
  updateQuantity: (productId: number, quantity: number, variationId?: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  getSubtotal: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "grillo-cart";

function loadCart(): CartItem[] {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed)
        ? parsed.filter((item: any) => item && item.product && item.product.id)
        : [];
    }
  } catch {}
  return [];
}

function saveCart(items: CartItem[]) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart);

  useEffect(() => {
    saveCart(items);
  }, [items]);

  const matchItem = (item: CartItem, productId: number, variationId?: number) => {
    if (!item?.product?.id) return false;
    if (variationId) {
      return item.product.id === productId && item.variation_id === variationId;
    }
    return item.product.id === productId && !item.variation_id;
  };

  const addItem = useCallback((product: WooProduct, quantity = 1, variationId?: number, variationAttributes?: Record<string, string>) => {
    setItems((prev) => {
      const existing = prev.find((item) => matchItem(item, product.id, variationId));
      if (existing) {
        return prev.map((item) =>
          matchItem(item, product.id, variationId)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity, variation_id: variationId, variation_attributes: variationAttributes }];
    });
  }, []);

  const removeItem = useCallback((productId: number, variationId?: number) => {
    setItems((prev) => prev.filter((item) => !matchItem(item, productId, variationId)));
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number, variationId?: number) => {
    if (quantity < 1) {
      setItems((prev) => prev.filter((item) => !matchItem(item, productId, variationId)));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        matchItem(item, productId, variationId) ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const getItemCount = useCallback(
    () => items.reduce((sum, item) => sum + (item?.quantity || 0), 0),
    [items]
  );

  const getSubtotal = useCallback(
    () =>
      items.reduce(
        (sum, item) => {
          if (!item?.product?.price) return sum;
          return sum + parseFloat(item.product.price) * item.quantity;
        },
        0
      ),
    [items]
  );

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity, clearCart, getItemCount, getSubtotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
