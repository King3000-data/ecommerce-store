import axios from 'axios';

import type { CartLine } from '@/hooks/use-cart';

/**
 * Starts Stripe Checkout through the admin. Only ids and quantities leave the browser:
 * the admin looks prices up in its own database. `productIds` keeps older admin versions working.
 */
export async function startCheckout(items: CartLine[]) {
  const response = await axios.post<{ url: string }>(`${process.env.NEXT_PUBLIC_API_URL}/checkout`, {
    productIds: items.map((line) => line.product.id),
    items: items.map((line) => ({ productId: line.product.id, quantity: line.quantity })),
  });
  window.location.assign(response.data.url);
}
