import getCategories from '@/actions/get-categories';
import getProducts from '@/actions/get-products';
import SiteHeader, { type SearchItem } from '@/components/site-header';

const Navbar = async () => {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  // A small index for instant search in the header; product pages are fetched on demand.
  const searchIndex: SearchItem[] = products.map((p) => ({
    id: p.id,
    name: p.name,
    category: p.category?.name ?? '',
    color: p.color?.name ?? '',
    price: p.price,
    image: p.images?.[0]?.url ?? '',
  }));

  return <SiteHeader categories={categories.map(({ id, name }) => ({ id, name }))} searchIndex={searchIndex} />;
};

export default Navbar;
