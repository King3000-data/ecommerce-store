import { ProductGridSkeleton } from '@/components/product-skeleton';
import Container from '@/components/ui/container';

export default function Loading() {
  return (
    <Container className="py-10">
      <div className="skeleton h-4 w-40 rounded" />
      <div className="skeleton mt-6 h-14 w-72 rounded-xl" />
      <div className="mt-12">
        <ProductGridSkeleton />
      </div>
    </Container>
  );
}
