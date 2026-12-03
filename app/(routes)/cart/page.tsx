'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { CheckCircle2, ShoppingBag } from 'lucide-react';

import CartLine from '@/components/cart/cart-line';
import OrderSummary from '@/components/cart/order-summary';
import PageHeader from '@/components/page-header';
import { buttonClasses } from '@/components/ui/button';
import Container from '@/components/ui/container';
import EmptyState from '@/components/ui/empty-state';
import useCart, { cartCount } from '@/hooks/use-cart';
import { useMounted } from '@/hooks/use-mounted';
import { cn } from '@/lib/utils';

const OrderConfirmed = () => (
  <div className="mx-auto max-w-lg py-16 text-center animate-fade-up">
    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand/15">
      <CheckCircle2 size={40} className="text-brand" />
    </div>
    <h1 className="mt-6 font-display text-5xl">Thank you!</h1>
    <p className="mt-3 text-muted-foreground">
      Your payment went through and the order is now marked as paid in the admin dashboard. Since this is a demo, nothing will ship and no real money moved.
    </p>
    <Link href="/shop" className={cn(buttonClasses('primary', 'lg'), 'mt-8')}>
      Keep shopping
    </Link>
  </div>
);

const CartContent = () => {
  const mounted = useMounted();
  const searchParams = useSearchParams();
  const items = useCart((s) => s.items);
  const removeAll = useCart((s) => s.removeAll);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (searchParams.get('success')) {
      removeAll();
      // Reading the URL once after Stripe redirects back is a one-time sync with an external system.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setConfirmed(true);
    }
    if (searchParams.get('canceled')) {
      toast('Checkout was cancelled. Your bag is still here.');
    }
  }, [searchParams, removeAll]);

  if (confirmed) return <OrderConfirmed />;
  if (!mounted) return <div className="skeleton mt-10 h-64 rounded-3xl" />;

  const count = cartCount(items);

  return (
    <>
      <PageHeader
        title="Your bag"
        description={count ? `${count} ${count === 1 ? 'item' : 'items'} ready for checkout.` : undefined}
        crumbs={[{ href: '/', label: 'Home' }, { label: 'Bag' }]}
      />
      {items.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag size={24} />}
          title="Your bag is empty"
          description="Browse the collection and add a few things you like."
          action={{ href: '/shop', label: 'Start shopping' }}
        />
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:items-start">
          <ul className="divide-y border-y">
            {items.map((line) => (
              <CartLine key={line.product.id} line={line} size="lg" />
            ))}
          </ul>
          <aside className="rounded-3xl border bg-card p-6 lg:sticky lg:top-24">
            <h2 className="mb-5 text-lg font-semibold">Order summary</h2>
            <OrderSummary />
          </aside>
        </div>
      )}
    </>
  );
};

const CartPage = () => (
  <Container>
    <Suspense fallback={<div className="skeleton mt-10 h-64 rounded-3xl" />}>
      <CartContent />
    </Suspense>
  </Container>
);

export default CartPage;
