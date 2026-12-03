'use client';

import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { CreditCard, Lock, Truck } from 'lucide-react';

import Button from '@/components/ui/button';
import Price from '@/components/ui/price';
import useCart, { cartSubtotal } from '@/hooks/use-cart';
import { startCheckout } from '@/lib/checkout';
import { site } from '@/lib/site';
import { formatPrice, shippingFor } from '@/lib/utils';

export const FreeShippingMeter = ({ subtotal }: { subtotal: number }) => {
  const remaining = site.freeShippingThreshold - subtotal;
  const pct = Math.min(100, (subtotal / site.freeShippingThreshold) * 100);
  return (
    <div className="space-y-2">
      <p className="flex items-center gap-2 text-sm">
        <Truck size={16} className="text-brand" />
        {remaining > 0 ? (
          <span>
            You&apos;re <span className="font-semibold">{formatPrice(remaining)}</span> away from free shipping
          </span>
        ) : (
          <span className="font-medium">You&apos;ve unlocked free shipping</span>
        )}
      </p>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-brand transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
};

interface OrderSummaryProps {
  compact?: boolean;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({ compact }) => {
  const items = useCart((s) => s.items);
  const [loading, setLoading] = useState(false);
  const subtotal = cartSubtotal(items);
  const shipping = shippingFor(subtotal);

  const onCheckout = async () => {
    try {
      setLoading(true);
      await startCheckout(items);
    } catch {
      toast.error('Checkout is unavailable right now. Please try again in a moment.');
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {!compact && <FreeShippingMeter subtotal={subtotal} />}
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd><Price value={subtotal} /></dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Shipping</dt>
          <dd className="font-semibold">{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd>
        </div>
        <div className="flex justify-between border-t pt-3 text-base">
          <dt className="font-semibold">Total</dt>
          <dd><Price value={subtotal + shipping} className="text-lg" /></dd>
        </div>
      </dl>
      <p className="text-xs text-muted-foreground">Taxes are calculated at checkout. Shipping is shown for the demo and not charged.</p>
      <Button variant="brand" size="lg" className="w-full" onClick={onCheckout} disabled={items.length === 0 || loading}>
        <Lock size={16} />
        {loading ? 'Redirecting to secure checkout…' : 'Checkout'}
      </Button>
      <div className="flex items-start gap-2 rounded-xl bg-muted p-3 text-xs text-muted-foreground">
        <CreditCard size={16} className="mt-0.5 shrink-0" />
        <p>
          Demo checkout in Stripe test mode. Pay with <span className="font-mono font-semibold text-foreground">{site.testCard}</span>, any future
          expiry date and any CVC. No real charge is made.
        </p>
      </div>
    </div>
  );
};

export default OrderSummary;
