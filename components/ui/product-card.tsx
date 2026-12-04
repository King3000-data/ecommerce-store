'use client';

import Image from '@/components/ui/safe-image';
import Link from 'next/link';
import { Eye, Heart, Plus } from 'lucide-react';

import Price from '@/components/ui/price';
import useCart from '@/hooks/use-cart';
import { useMounted } from '@/hooks/use-mounted';
import usePreviewModal from '@/hooks/use-preview-modal';
import useWishlist from '@/hooks/use-wishlist';
import { cn } from '@/lib/utils';
import type { Product } from '@/types';

interface ProductCardProps {
  data: Product;
  priority?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ data, priority }) => {
  const mounted = useMounted();
  const addItem = useCart((s) => s.addItem);
  const openPreview = usePreviewModal((s) => s.onOpen);
  const toggleWishlist = useWishlist((s) => s.toggle);
  const saved = useWishlist((s) => s.items.some((p) => p.id === data.id));

  const [first, second] = data.images ?? [];
  const href = `/product/${data.id}`;

  return (
    <div className="group relative flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
        <Link href={href} aria-label={data.name} className="absolute inset-0">
          {first && (
            <Image
              src={first.url}
              alt={data.name}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className={cn(
                'object-cover transition duration-700 ease-out group-hover:scale-105',
                second && 'group-hover:opacity-0',
              )}
            />
          )}
          {second && (
            <Image
              src={second.url}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover opacity-0 transition duration-700 group-hover:opacity-100"
            />
          )}
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex gap-1.5">
          {data.isFeatured && (
            <span className="rounded-full bg-card/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide backdrop-blur">
              Featured
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(data)}
          aria-label={saved ? `Remove ${data.name} from wishlist` : `Save ${data.name} to wishlist`}
          aria-pressed={mounted && saved}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-card/90 shadow-sm backdrop-blur transition hover:scale-110 active:scale-95"
        >
          <Heart size={16} className={cn('transition', mounted && saved && 'fill-accent text-accent')} />
        </button>

        <div className="absolute inset-x-3 bottom-3 flex gap-2 transition duration-300 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100">
          <button
            type="button"
            onClick={() => addItem(data)}
            className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-foreground text-sm font-medium text-background shadow-lg transition hover:bg-foreground/85 active:scale-[0.98]"
          >
            <Plus size={16} /> <span className="hidden sm:inline">Add to bag</span><span className="sm:hidden">Add</span>
          </button>
          <button
            type="button"
            onClick={() => openPreview(data)}
            aria-label={`Quick view ${data.name}`}
            className="hidden h-10 w-10 items-center justify-center rounded-full bg-card shadow-lg transition hover:scale-105 sm:flex"
          >
            <Eye size={16} />
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-start justify-between gap-3 px-1">
        <div className="min-w-0">
          <Link href={href} className="block truncate font-medium hover:underline underline-offset-4">
            {data.name}
          </Link>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
            {data.color && (
              <span className="inline-block h-3 w-3 rounded-full border" style={{ backgroundColor: data.color.value }} aria-hidden />
            )}
            {data.category?.name}
          </p>
        </div>
        <Price value={data.price} />
      </div>
    </div>
  );
};

export default ProductCard;
