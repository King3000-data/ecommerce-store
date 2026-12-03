import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

import { buttonClasses } from '@/components/ui/button';
import Price from '@/components/ui/price';
import { site } from '@/lib/site';
import type { Billboard, Product } from '@/types';

interface HeroProps {
  billboard: Billboard | null;
  spotlight?: Product;
  productCount: number;
}

const Hero: React.FC<HeroProps> = ({ billboard, spotlight, productCount }) => {
  const image = billboard?.imageUrl ?? spotlight?.images?.[0]?.url;

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-brand/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-20 top-40 h-[360px] w-[360px] rounded-full bg-accent/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium">
            <Sparkles size={14} className="text-accent" /> New season, new trails
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {billboard?.label ?? 'Everyday essentials'}
            <span className="block italic text-brand">made to move.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">{site.tagline} Durable, simple and ready for whatever the weekend brings.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className={buttonClasses('primary', 'lg')}>
              Shop the collection <ArrowRight size={18} />
            </Link>
            <Link href="/shop?sort=newest" className={buttonClasses('outline', 'lg')}>
              New arrivals
            </Link>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t pt-6">
            {[
              { k: 'Products', v: String(productCount) },
              { k: 'Free shipping', v: `$${site.freeShippingThreshold}+` },
              { k: 'Returns', v: '30 days' },
            ].map((s) => (
              <div key={s.k}>
                <dt className="text-xs text-muted-foreground">{s.k}</dt>
                <dd className="mt-1 font-display text-3xl">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative animate-fade-up [animation-delay:150ms]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-muted shadow-2xl sm:aspect-[5/4] lg:aspect-[4/5]">
            {image && <Image src={image} alt={billboard?.label ?? ''} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
          {spotlight && (
            <Link
              href={`/product/${spotlight.id}`}
              className="group absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border bg-card/95 p-3 pr-5 shadow-xl backdrop-blur transition hover:-translate-y-1 sm:left-auto sm:right-6"
            >
              <span className="relative h-14 w-14 overflow-hidden rounded-xl bg-muted">
                {spotlight.images?.[0] && <Image src={spotlight.images[0].url} alt="" fill sizes="56px" className="object-cover" />}
              </span>
              <span>
                <span className="block text-xs text-muted-foreground">Staff pick</span>
                <span className="block font-medium">{spotlight.name}</span>
                <Price value={spotlight.price} className="text-sm text-brand" />
              </span>
              <ArrowRight size={16} className="ml-2 transition group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
