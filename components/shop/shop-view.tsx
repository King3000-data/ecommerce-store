import { SearchX } from 'lucide-react';

import Filters from '@/components/shop/filters';
import Toolbar from '@/components/shop/toolbar';
import EmptyState from '@/components/ui/empty-state';
import ProductCard from '@/components/ui/product-card';
import { applyCatalogQuery, type CatalogQuery } from '@/lib/catalog';
import type { Category, Color, Product, Size } from '@/types';

export interface ShopSearchParams {
  q?: string;
  category?: string;
  color?: string;
  size?: string;
  min?: string;
  max?: string;
  sort?: string;
}

interface ShopViewProps {
  products: Product[];
  categories: Pick<Category, 'id' | 'name'>[];
  colors: Color[];
  sizes: Size[];
  searchParams: ShopSearchParams;
  /** On a category page the category is fixed and its filter is hidden. */
  categoryId?: string;
}

const countBy = (products: Product[], key: (p: Product) => string | undefined) =>
  products.reduce<Record<string, number>>((acc, p) => {
    const k = key(p);
    if (k) acc[k] = (acc[k] ?? 0) + 1;
    return acc;
  }, {});

const ShopView: React.FC<ShopViewProps> = ({ products, categories, colors, sizes, searchParams, categoryId }) => {
  const query: CatalogQuery = {
    q: searchParams.q,
    categoryId: categoryId ?? searchParams.category,
    colorId: searchParams.color,
    sizeId: searchParams.size,
    min: searchParams.min,
    max: searchParams.max,
    sort: searchParams.sort,
  };
  const scoped = categoryId ? products.filter((p) => p.category?.id === categoryId) : products;
  const results = applyCatalogQuery(scoped, query);

  const filterData = {
    categories,
    colors,
    sizes,
    counts: {
      categories: countBy(products, (p) => p.category?.id),
      colors: countBy(scoped, (p) => p.color?.id),
      sizes: countBy(scoped, (p) => p.size?.id),
    },
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
      <aside className="hidden lg:block">
        <div className="sticky top-24">
          <Filters {...filterData} hideCategories={Boolean(categoryId)} />
        </div>
      </aside>
      <div className="min-w-0 space-y-8">
        <Toolbar key={searchParams.q ?? ''} {...filterData} total={results.length} hideCategories={Boolean(categoryId)} />
        {results.length === 0 ? (
          <EmptyState
            icon={<SearchX size={24} />}
            title="No products match"
            description="Try a different search, or remove a filter or two to see more of the collection."
          />
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">
            {results.map((product, i) => (
              <div key={product.id} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 9) * 50}ms` }}>
                <ProductCard data={product} priority={i < 3} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopView;
