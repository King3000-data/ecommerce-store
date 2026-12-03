import Container from '@/components/ui/container';

export default function Loading() {
  return (
    <Container className="py-6">
      <div className="skeleton h-4 w-56 rounded" />
      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="skeleton aspect-[4/5] rounded-3xl" />
        <div className="space-y-4">
          <div className="skeleton h-4 w-24 rounded" />
          <div className="skeleton h-12 w-3/4 rounded-xl" />
          <div className="skeleton h-8 w-28 rounded" />
          <div className="skeleton h-24 w-full rounded-xl" />
          <div className="grid grid-cols-2 gap-3">
            <div className="skeleton h-20 rounded-2xl" />
            <div className="skeleton h-20 rounded-2xl" />
          </div>
          <div className="skeleton h-13 w-full rounded-full" />
        </div>
      </div>
    </Container>
  );
}
