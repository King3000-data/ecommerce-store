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
  // Each tile shows one of its own products, so categories sharing a billboard still look different.
  const covers: Record<string, string> = {};
  for (const p of [...featured, ...products]) {
    const url = p.images?.[0]?.url;
    if (p.category?.id && url && !covers[p.category.id]) covers[p.category.id] = url;
  }
  // Feature the category whose billboard differs from the hero, if there is one.
  const promo = categories.find((c) => c.billboard?.id && c.billboard.id !== billboard?.id) ?? categories[0];

  return (
    <>
      <Hero billboard={billboard} spotlight={featured[0] ?? products[0]} />
      <Container className="space-y-24">
        <CategoryTiles categories={categories} counts={counts} covers={covers} />
        <ProductList eyebrow="Hand-picked" title="Featured picks" items={featured.slice(0, 8)} viewAll={{ href: '/shop' }} />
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
