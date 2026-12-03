'use client';

import { Heart } from 'lucide-react';

import PageHeader from '@/components/page-header';
import Container from '@/components/ui/container';
import EmptyState from '@/components/ui/empty-state';
import ProductCard from '@/components/ui/product-card';
import { useMounted } from '@/hooks/use-mounted';
import useWishlist from '@/hooks/use-wishlist';

const WishlistPage = () => {
  const mounted = useMounted();
  const items = useWishlist((s) => s.items);

  return (
    <Container>
      <PageHeader
        title="Wishlist"
        description="Saved in this browser, so you can come back to them later."
        crumbs={[{ href: '/', label: 'Home' }, { label: 'Wishlist' }]}
      />
      {!mounted ? (
        <div className="skeleton h-64 rounded-3xl" />
      ) : items.length === 0 ? (
        <EmptyState
          icon={<Heart size={24} />}
          title="Nothing saved yet"
          description="Tap the heart on any product to keep it here."
          action={{ href: '/shop', label: 'Browse products' }}
        />
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} data={p} />
          ))}
        </div>
      )}
    </Container>
  );
};

export default WishlistPage;
