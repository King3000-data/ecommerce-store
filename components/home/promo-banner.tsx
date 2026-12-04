import Image from '@/components/ui/safe-image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { buttonClasses } from '@/components/ui/button';
import type { Category } from '@/types';
import { cn } from '@/lib/utils';

/** An editorial banner for one category, using its billboard. */
const PromoBanner = ({ category }: { category: Category }) => (
  <section className="relative isolate overflow-hidden rounded-[2rem] bg-brand text-brand-foreground">
    <div className="grid items-center lg:grid-cols-2">
      <div className="p-8 sm:p-12 lg:p-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-70">The {category.name} edit</p>
        <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">{category.billboard?.label ?? category.name}</h2>
        <p className="mt-4 max-w-md opacity-80">Hand-picked pieces from our {category.name.toLowerCase()} range, ready for early starts and long days out.</p>
        <Link href={`/category/${category.id}`} className={cn(buttonClasses('outline', 'lg'), 'mt-8 border-brand-foreground/30 text-brand-foreground hover:bg-brand-foreground/10')}>
          Explore {category.name} <ArrowRight size={18} />
        </Link>
      </div>
      <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px]">
        {category.billboard?.imageUrl && (
          <Image src={category.billboard.imageUrl} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        )}
      </div>
    </div>
  </section>
);

export default PromoBanner;
