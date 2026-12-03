import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { toast } from 'react-hot-toast';

import type { Product } from '@/types';

export const MAX_QUANTITY = 10;

export interface CartLine {
  product: Product;
  quantity: number;
}

interface CartStore {
  items: CartLine[];
  addItem: (product: Product, quantity?: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  removeAll: () => void;
}

const clamp = (n: number) => Math.max(1, Math.min(MAX_QUANTITY, Math.round(n)));

const useCart = create(
  persist<CartStore>(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1) => {
        const items = get().items;
        const existing = items.find((line) => line.product.id === product.id);
        if (existing) {
          set({
            items: items.map((line) =>
              line.product.id === product.id ? { ...line, quantity: clamp(line.quantity + quantity) } : line,
            ),
          });
        } else {
          set({ items: [...items, { product, quantity: clamp(quantity) }] });
        }
        toast.success(`${product.name} added to your bag`);
      },
      setQuantity: (id, quantity) =>
        set({
          items: get().items.map((line) => (line.product.id === id ? { ...line, quantity: clamp(quantity) } : line)),
        }),
      removeItem: (id) => set({ items: get().items.filter((line) => line.product.id !== id) }),
      removeAll: () => set({ items: [] }),
    }),
    {
      name: 'cart-storage',
      version: 2,
      storage: createJSONStorage(() => localStorage),
      // Version 1 stored a plain list of products, one of each.
      migrate: (persisted, version) => {
        const state = persisted as { items?: unknown[] };
        if (version < 2 && Array.isArray(state?.items)) {
          return { items: (state.items as Product[]).map((product) => ({ product, quantity: 1 })) } as CartStore;
        }
        return persisted as CartStore;
      },
    },
  ),
);

export const cartCount = (items: CartLine[]) => items.reduce((n, line) => n + line.quantity, 0);
export const cartSubtotal = (items: CartLine[]) =>
  items.reduce((sum, line) => sum + Number(line.product.price) * line.quantity, 0);

export default useCart;
