'use client';

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

import CartLine from '@/components/cart/cart-line';
import OrderSummary, { FreeShippingMeter } from '@/components/cart/order-summary';
import { buttonClasses } from '@/components/ui/button';
import Drawer from '@/components/ui/drawer';
import useCart, { cartCount, cartSubtotal } from '@/hooks/use-cart';
import useUi from '@/hooks/use-ui';
import { cn } from '@/lib/utils';

const CartDrawer = () => {
  const open = useUi((s) => s.cartOpen);
  const setOpen = useUi((s) => s.setCartOpen);
  const items = useCart((s) => s.items);
  const count = cartCount(items);
  const close = () => setOpen(false);

  return (
    <Drawer
      open={open}
      onClose={close}
      title={count ? `Your bag (${count})` : 'Your bag'}
      footer={
        items.length > 0 && (
          <div className="space-y-3">
            <OrderSummary compact />
            <Link href="/cart" onClick={close} className={cn(buttonClasses('outline', 'md'), 'w-full')}>
              View full bag
            </Link>
          </div>
        )
      }
    >
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center px-8 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <ShoppingBag size={26} className="text-muted-foreground" />
          </div>
          <p className="text-lg font-semibold">Your bag is empty</p>
          <p className="mt-1 text-sm text-muted-foreground">Find something you love and it will show up here.</p>
          <Link href="/shop" onClick={close} className={cn(buttonClasses('primary', 'md'), 'mt-6')}>
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="px-5">
          <div className="pt-5">
            <FreeShippingMeter subtotal={cartSubtotal(items)} />
          </div>
          <ul className="divide-y">
            {items.map((line) => (
              <CartLine key={line.product.id} line={line} />
            ))}
          </ul>
        </div>
      )}
    </Drawer>
  );
};

export default CartDrawer;
