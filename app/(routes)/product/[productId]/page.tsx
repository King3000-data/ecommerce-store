import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import getProduct from '@/actions/get-product';
import getProducts from '@/actions/get-products';
import Gallery from '@/components/gallery';
import Info from '@/components/info';
import MobileBuyBar from '@/components/mobile-buy-bar';
import { Breadcrumbs } from '@/components/page-header';
import ProductList from '@/components/product-list';
import RecentlyViewed from '@/components/recently-viewed';
import TrackView from '@/components/track-view';
import Container from '@/components/ui/container';
import { describeProduct } from '@/lib/catalog';

export const revalidate = 0;

interface ProductPageProps {
  params: Promise<{ productId: string }>;
}

export async function generateMetadata(props: ProductPageProps): Promise<Metadata> {
  const { productId } = await props.params;
  const product = await getProduct(productId);
  if (!product) return {};
  const image = product.images?.[0]?.url;
  return {
    title: product.name,
    description: describeProduct(product),
    openGraph: { title: product.name, description: describeProduct(product), images: image ? [image] : [] },
  };
}

const ProductPage = async (props: ProductPageProps) => {
  const { productId } = await props.params;
  const product = await getProduct(productId);

  if (!product) notFound();

  const related = (await getProducts({ categoryId: product.category?.id }))
    .filter((item) => item.id !== product.id)
    .slice(0, 4);
  // Fill the row from other categories when this one is small.
  const more =
    related.length < 4
      ? (await getProducts()).filter((p) => p.id !== product.id && !related.some((r) => r.id === p.id)).slice(0, 4 - related.length)
      : [];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images?.map((i) => i.url),
    description: describeProduct(product),
    color: product.color?.name,
    category: product.category?.name,
    offers: { '@type': 'Offer', price: Number(product.price).toFixed(2), priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  };

  return (
    <Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <TrackView product={product} />
      <div className="py-6">
        <Breadcrumbs
          items={[
            { href: '/', label: 'Home' },
            ...(product.category ? [{ href: `/category/${product.category.id}`, label: product.category.name }] : []),
            { label: product.name },
          ]}
        />
      </div>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Gallery images={product.images} alt={product.name} />
        </div>
        <div className="animate-fade-up">
          <Info data={product} />
        </div>
      </div>
      <div className="mt-24 space-y-24">
        <ProductList eyebrow="Complete the look" title="You might also like" items={[...related, ...more]} />
        <RecentlyViewed excludeId={product.id} />
      </div>
      <MobileBuyBar product={product} />
    </Container>
  );
};

export default ProductPage;
