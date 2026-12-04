import Image from '@/components/ui/safe-image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import type { Category } from '@/types';

interface CategoryTilesProps {
  categories: Category[];
  counts: Record<string, number>;
  /** A product photo per category, preferred over the category billboard. */
  covers?: Record<string, string>;
}

const CategoryTiles: React.FC<CategoryTilesProps> = ({ categories, counts, covers = {} }) => {
  if (categories.length === 0) return null;
  const cover = (c: Category) => covers[c.id] ?? c.billboard?.imageUrl ?? '';

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Browse</p>
        <h2 className="mt-1 font-display text-3xl sm:text-4xl">Shop by category</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => (
          <Link
            key={c.id}
            href={`/category/${c.id}`}
            className={`group relative isolate flex aspect-[4/3] items-end overflow-hidden rounded-3xl bg-muted p-6 animate-fade-up ${
              i === 0 && categories.length % 2 === 1 ? 'sm:col-span-2 lg:col-span-1' : ''
            }`}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            {cover(c) && (
              <Image
                src={cover(c)}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="-z-10 object-cover transition duration-700 group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="flex w-full items-end justify-between text-white">
              <div>
                <h3 className="font-display text-3xl">{c.name}</h3>
                <p className="text-sm text-white/80">
                  {counts[c.id] ?? 0} {counts[c.id] === 1 ? 'product' : 'products'}
                </p>
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-black transition group-hover:rotate-45">
                <ArrowUpRight size={18} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryTiles;
