import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import ProductCard from '@/components/ui/product-card';
import type { Product } from '@/types';

interface ProductListProps {
  title: string;
  eyebrow?: string;
  items: Product[];
  viewAll?: { href: string; label?: string };
  columns?: 3 | 4;
}

const ProductList: React.FC<ProductListProps> = ({ title, eyebrow, items, viewAll, columns = 4 }) => {
  if (items.length === 0) return null;

  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>}
          <h2 className="mt-1 font-display text-3xl sm:text-4xl">{title}</h2>
        </div>
        {viewAll && (
          <Link href={viewAll.href} className="group flex shrink-0 items-center gap-1 text-sm font-medium hover:text-brand">
            {viewAll.label ?? 'View all'}
            <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
      <div className={`grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 ${columns === 4 ? 'lg:grid-cols-4' : ''}`}>
        {items.map((item, i) => (
          <div key={item.id} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}>
            <ProductCard data={item} priority={i < 2} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductList;
