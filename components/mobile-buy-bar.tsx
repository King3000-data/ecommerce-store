'use client';

import Image from '@/components/ui/safe-image';
import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';

import Button from '@/components/ui/button';
import Price from '@/components/ui/price';
import useCart from '@/hooks/use-cart';
import useUi from '@/hooks/use-ui';
import { cn } from '@/lib/utils';
import type { Product } from '@/types';

/** On phones, a sticky "Add to bag" bar slides up once the main button scrolls out of view. */
const MobileBuyBar = ({ product }: { product: Product }) => {
  const [visible, setVisible] = useState(false);
  const addItem = useCart((s) => s.addItem);
  const setCartOpen = useUi((s) => s.setCartOpen);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-20 border-t bg-background/90 p-3 backdrop-blur-xl transition duration-300 lg:hidden',
        visible ? 'translate-y-0' : 'pointer-events-none translate-y-full',
      )}
      aria-hidden={!visible}
    >
      <div className="flex items-center gap-3">
        <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-muted">
          {product.images?.[0] && <Image src={product.images[0].url} alt="" fill sizes="48px" className="object-cover" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{product.name}</p>
          <Price value={product.price} className="text-sm" />
        </div>
        <Button
          tabIndex={visible ? 0 : -1}
          onClick={() => {
            addItem(product);
            setCartOpen(true);
          }}
        >
          <ShoppingBag size={16} /> Add
        </Button>
      </div>
    </div>
  );
};

export default MobileBuyBar;
