import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { toast } from 'react-hot-toast';

import type { Product } from '@/types';

interface WishlistStore {
  items: Product[];
  toggle: (product: Product) => void;
  has: (id: string) => boolean;
}

const useWishlist = create(
  persist<WishlistStore>(
    (set, get) => ({
      items: [],
      has: (id) => get().items.some((p) => p.id === id),
      toggle: (product) => {
        if (get().has(product.id)) {
          set({ items: get().items.filter((p) => p.id !== product.id) });
          toast(`Removed ${product.name} from your wishlist`);
        } else {
          set({ items: [product, ...get().items] });
          toast.success(`Saved ${product.name} to your wishlist`);
        }
      },
    }),
    { name: 'wishlist-storage', storage: createJSONStorage(() => localStorage) },
  ),
);

export default useWishlist;
