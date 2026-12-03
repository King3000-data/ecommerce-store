'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Heart, RotateCcw, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';

import Button from '@/components/ui/button';
import Price from '@/components/ui/price';
import QuantityStepper from '@/components/ui/quantity-stepper';
import useCart from '@/hooks/use-cart';
import { useMounted } from '@/hooks/use-mounted';
import useUi from '@/hooks/use-ui';
import useWishlist from '@/hooks/use-wishlist';
import { describeProduct } from '@/lib/catalog';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';
import type { Product } from '@/types';

interface InfoProps {
  data: Product;
  /** Compact layout for the quick-view modal. */
  compact?: boolean;
  onAdded?: () => void;
}

const Info: React.FC<InfoProps> = ({ data, compact, onAdded }) => {
  const mounted = useMounted();
  const [quantity, setQuantity] = useState(1);
  const addItem = useCart((s) => s.addItem);
  const setCartOpen = useUi((s) => s.setCartOpen);
  const toggleWishlist = useWishlist((s) => s.toggle);
  const saved = useWishlist((s) => s.items.some((p) => p.id === data.id));

  const onAdd = () => {
    addItem(data, quantity);
    setQuantity(1);
    onAdded?.();
    setCartOpen(true);
  };

  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        {data.category && (
          <Link href={`/category/${data.category.id}`} className="font-medium text-brand hover:underline">
            {data.category.name}
          </Link>
        )}
        {data.isFeatured && <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold uppercase">Bestseller</span>}
      </div>
      <h1 className={cn('mt-2 font-display leading-tight', compact ? 'text-3xl' : 'text-4xl sm:text-5xl')}>{data.name}</h1>
      <Price value={data.price} className="mt-3 text-2xl" />

      <p className="mt-5 leading-relaxed text-muted-foreground">{describeProduct(data)}</p>

      <dl className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border bg-card p-4">
          <dt className="text-xs uppercase tracking-wider text-muted-foreground">Color</dt>
          <dd className="mt-1 flex items-center gap-2 font-medium">
            <span className="h-5 w-5 rounded-full border shadow-inner" style={{ backgroundColor: data.color?.value }} />
            {data.color?.name}
          </dd>
        </div>
        <div className="rounded-2xl border bg-card p-4">
          <dt className="text-xs uppercase tracking-wider text-muted-foreground">Size</dt>
          <dd className="mt-1 font-medium">
            {data.size?.name} <span className="text-muted-foreground">({data.size?.value})</span>
          </dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <QuantityStepper value={quantity} onChange={setQuantity} />
        <Button size="lg" className="min-w-0 flex-1" onClick={onAdd}>
          <ShoppingBag size={18} /> Add to bag
        </Button>
        <button
          type="button"
          onClick={() => toggleWishlist(data)}
          aria-pressed={mounted && saved}
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          className="flex h-13 w-13 items-center justify-center rounded-full border bg-card transition hover:scale-105 active:scale-95"
        >
          <Heart size={20} className={cn(mounted && saved && 'fill-accent text-accent')} />
        </button>
      </div>

      {!compact && (
        <>
          <ul className="mt-8 grid gap-3 text-sm sm:grid-cols-3">
            <li className="flex items-center gap-2"><Truck size={18} className="text-brand" /> Free shipping over ${site.freeShippingThreshold}</li>
            <li className="flex items-center gap-2"><RotateCcw size={18} className="text-brand" /> 30-day returns</li>
            <li className="flex items-center gap-2"><ShieldCheck size={18} className="text-brand" /> Secure Stripe checkout</li>
          </ul>

          <div className="mt-8 divide-y border-y">
            {[
              {
                title: 'Details',
                body: `${data.name} · ${data.category?.name} · ${data.color?.name} · Size ${data.size?.name}. Product data is managed in the admin dashboard and served to this store through its REST API.`,
              },
              {
                title: 'Shipping & returns',
                body: `Orders over $${site.freeShippingThreshold} ship free, others ship for $${site.flatShipping}. Returns are free within 30 days. (This is a demo store, so nothing actually ships.)`,
              },
              {
                title: 'Payment',
                body: `Checkout is handled by Stripe in test mode. Use card ${site.testCard} with any future date and CVC to see the full flow.`,
              },
            ].map((section, i) => (
              <details key={section.title} className="group py-4" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between font-medium [&::-webkit-details-marker]:hidden">
                  {section.title}
                  <span className="text-xl leading-none text-muted-foreground transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{section.body}</p>
              </details>
            ))}
          </div>
        </>
      )}

      {compact && (
        <Link href={`/product/${data.id}`} onClick={onAdded} className="mt-6 text-sm font-medium underline underline-offset-4 hover:text-brand">
          View full details
        </Link>
      )}
    </div>
  );
};

export default Info;
