import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { site } from '@/lib/site';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function formatPrice(value: string | number) {
  return currency.format(Number(value));
}

export function shippingFor(subtotal: number) {
  if (subtotal === 0 || subtotal >= site.freeShippingThreshold) return 0;
  return site.flatShipping;
}

