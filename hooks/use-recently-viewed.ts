import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

import type { Product } from '@/types';

const LIMIT = 8;

interface RecentlyViewedStore {
  items: Product[];
  add: (product: Product) => void;
}

const useRecentlyViewed = create(
  persist<RecentlyViewedStore>(
    (set, get) => ({
      items: [],
      add: (product) => set({ items: [product, ...get().items.filter((p) => p.id !== product.id)].slice(0, LIMIT) }),
    }),
    { name: 'recently-viewed', storage: createJSONStorage(() => localStorage) },
  ),
);

export default useRecentlyViewed;
