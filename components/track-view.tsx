'use client';

import { useEffect } from 'react';

import useRecentlyViewed from '@/hooks/use-recently-viewed';
import type { Product } from '@/types';

/** Records a product page visit for the "Recently viewed" row. Renders nothing. */
const TrackView = ({ product }: { product: Product }) => {
  const add = useRecentlyViewed((s) => s.add);
  useEffect(() => {
    add(product);
  }, [add, product]);
  return null;
};

export default TrackView;
