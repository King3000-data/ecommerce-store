'use client';

import ProductCard from '@/components/ui/product-card';
import { useMounted } from '@/hooks/use-mounted';
import useRecentlyViewed from '@/hooks/use-recently-viewed';

/** Products this visitor opened recently, kept in their browser. */
const RecentlyViewed = ({ excludeId }: { excludeId?: string }) => {
  const mounted = useMounted();
  const items = useRecentlyViewed((s) => s.items).filter((p) => p.id !== excludeId).slice(0, 4);

  if (!mounted || items.length === 0) return null;

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Pick up where you left off</p>
        <h2 className="mt-1 font-display text-3xl sm:text-4xl">Recently viewed</h2>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.id} data={p} />
        ))}
      </div>
    </section>
  );
};

export default RecentlyViewed;
