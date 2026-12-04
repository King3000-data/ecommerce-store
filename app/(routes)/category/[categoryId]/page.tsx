import type { Metadata } from 'next';
import Image from '@/components/ui/safe-image';
import { notFound } from 'next/navigation';

import getCategory from '@/actions/get-category';
import getColors from '@/actions/get-colors';
import getProducts from '@/actions/get-products';
import getSizes from '@/actions/get-sizes';
import { Breadcrumbs } from '@/components/page-header';
import ShopView, { type ShopSearchParams } from '@/components/shop/shop-view';
import Container from '@/components/ui/container';

export const revalidate = 0;

interface CategoryPageProps {
  params: Promise<{ categoryId: string }>;
  searchParams: Promise<ShopSearchParams>;
}

export async function generateMetadata(props: CategoryPageProps): Promise<Metadata> {
  const { categoryId } = await props.params;
  const category = await getCategory(categoryId);
  return category ? { title: category.name, description: `Shop ${category.name.toLowerCase()}.` } : {};
}

const CategoryPage = async (props: CategoryPageProps) => {
  const [{ categoryId }, searchParams] = await Promise.all([props.params, props.searchParams]);
  const [category, products, colors, sizes] = await Promise.all([
    getCategory(categoryId),
    getProducts({ categoryId }),
    getColors(),
    getSizes(),
  ]);

  if (!category) notFound();

  return (
    <Container>
      <div className="py-6">
        <Breadcrumbs items={[{ href: '/', label: 'Home' }, { href: '/shop', label: 'Shop' }, { label: category.name }]} />
      </div>
      <section className="relative isolate mb-12 flex min-h-[280px] items-end overflow-hidden rounded-[2rem] bg-muted p-8 sm:min-h-[360px] sm:p-12">
        {category.billboard?.imageUrl && (
          <Image src={category.billboard.imageUrl} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-black/70 via-black/30 to-transparent" />
        <div className="max-w-xl text-white animate-fade-up">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">{category.billboard?.label}</p>
          <h1 className="mt-2 font-display text-5xl sm:text-7xl">{category.name}</h1>
          <p className="mt-2 text-white/80">
            {products.length} {products.length === 1 ? 'product' : 'products'}
          </p>
        </div>
      </section>
      <ShopView
        products={products}
        categories={[{ id: category.id, name: category.name }]}
        colors={colors}
        sizes={sizes}
        searchParams={searchParams}
        categoryId={category.id}
      />
    </Container>
  );
};

export default CategoryPage;
