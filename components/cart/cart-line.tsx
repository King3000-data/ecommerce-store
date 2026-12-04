'use client';

import Image from '@/components/ui/safe-image';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';

import Price from '@/components/ui/price';
import QuantityStepper from '@/components/ui/quantity-stepper';
import useCart, { type CartLine as Line } from '@/hooks/use-cart';
import useUi from '@/hooks/use-ui';
import { isOneSize } from '@/lib/catalog';
import { cn } from '@/lib/utils';

interface CartLineProps {
  line: Line;
  size?: 'sm' | 'lg';
}

const CartLine: React.FC<CartLineProps> = ({ line, size = 'sm' }) => {
  const setQuantity = useCart((s) => s.setQuantity);
  const removeItem = useCart((s) => s.removeItem);
  const setCartOpen = useUi((s) => s.setCartOpen);
  const { product, quantity } = line;
  const href = `/product/${product.id}`;

  return (
    <li className="flex gap-4 py-5 animate-fade-in">
      <Link
        href={href}
        onClick={() => setCartOpen(false)}
        className={cn('relative shrink-0 overflow-hidden rounded-xl bg-muted', size === 'lg' ? 'h-32 w-28 sm:h-40 sm:w-32' : 'h-24 w-20')}
      >
        {product.images?.[0] && (
          <Image src={product.images[0].url} alt={product.name} fill sizes="128px" className="object-cover" />
        )}
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link href={href} onClick={() => setCartOpen(false)} className={cn('block truncate font-medium hover:underline', size === 'lg' && 'text-lg')}>
              {product.name}
            </Link>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {[product.color?.name, isOneSize(product) ? null : product.size?.name].filter(Boolean).join(' · ')}
            </p>
          </div>
          <Price value={Number(product.price) * quantity} />
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <QuantityStepper size="sm" value={quantity} onChange={(q) => setQuantity(product.id, q)} label={`Quantity of ${product.name}`} />
          <button
            type="button"
            onClick={() => removeItem(product.id)}
            className="flex items-center gap-1 rounded-full px-2 py-1 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
            aria-label={`Remove ${product.name}`}
          >
            <Trash2 size={14} /> <span className={size === 'lg' ? '' : 'sr-only'}>Remove</span>
          </button>
        </div>
      </div>
    </li>
  );
};

export default CartLine;
