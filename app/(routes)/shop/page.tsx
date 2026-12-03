import type { Metadata } from 'next';

import getCategories from '@/actions/get-categories';
import getColors from '@/actions/get-colors';
import getProducts from '@/actions/get-products';
import getSizes from '@/actions/get-sizes';
import PageHeader from '@/components/page-header';
import ShopView, { type ShopSearchParams } from '@/components/shop/shop-view';
import Container from '@/components/ui/container';

export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Shop all',
  description: 'Browse the full collection. Search, filter by category, color, size and price, and sort.',
};

const ShopPage = async (props: { searchParams: Promise<ShopSearchParams> }) => {
  const searchParams = await props.searchParams;
  const [products, categories, colors, sizes] = await Promise.all([getProducts(), getCategories(), getColors(), getSizes()]);

  return (
    <Container>
      <PageHeader
        title={searchParams.q ? `Results for “${searchParams.q}”` : 'Shop all'}
        description="Everything in the collection. Filters update instantly and stay in the link, so you can share exactly what you see."
        crumbs={[{ href: '/', label: 'Home' }, { label: 'Shop' }]}
      />
      <ShopView
        products={products}
        categories={categories.map(({ id, name }) => ({ id, name }))}
        colors={colors}
        sizes={sizes}
        searchParams={searchParams}
      />
    </Container>
  );
};

export default ShopPage;
