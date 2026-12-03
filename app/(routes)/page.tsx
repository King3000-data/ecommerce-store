import { getHomeBillboard } from '@/actions/get-billboard';
import getCategories from '@/actions/get-categories';
import getProducts from '@/actions/get-products';
import CategoryTiles from '@/components/home/category-tiles';
import Hero from '@/components/home/hero';
import PromoBanner from '@/components/home/promo-banner';
import UnderTheHood from '@/components/home/under-the-hood';
import ValueProps from '@/components/home/value-props';
import ProductList from '@/components/product-list';
import RecentlyViewed from '@/components/recently-viewed';
import Container from '@/components/ui/container';
import { applyCatalogQuery } from '@/lib/catalog';

export const revalidate = 0;

const HomePage = async () => {
  const [products, categories, billboard] = await Promise.all([getProducts(), getCategories(), getHomeBillboard()]);

  const featured = products.filter((p) => p.isFeatured);
  const newest = applyCatalogQuery(products, { sort: 'newest' }).slice(0, 4);
  const counts = products.reduce<Record<string, number>>((acc, p) => {
    if (p.category?.id) acc[p.category.id] = (acc[p.category.id] ?? 0) + 1;
    return acc;
  }, {});
  // Feature the category whose billboard differs from the hero, if there is one.
  const promo = categories.find((c) => c.billboard?.id && c.billboard.id !== billboard?.id) ?? categories[0];

  return (
    <>
      <Hero billboard={billboard} spotlight={featured[0] ?? products[0]} productCount={products.length} />
      <Container className="space-y-24">
        <CategoryTiles categories={categories} counts={counts} />
        <ProductList eyebrow="Customer favourites" title="Bestsellers" items={featured.slice(0, 8)} viewAll={{ href: '/shop' }} />
        {promo && <PromoBanner category={promo} />}
        <ProductList eyebrow="Just landed" title="New arrivals" items={newest} viewAll={{ href: '/shop?sort=newest' }} />
        <ValueProps />
        <RecentlyViewed />
        <UnderTheHood />
      </Container>
    </>
  );
};

export default HomePage;
