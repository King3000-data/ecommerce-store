import Link from 'next/link';

import { buttonClasses } from '@/components/ui/button';
import Container from '@/components/ui/container';

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-24 text-center">
      <p className="font-display text-8xl text-brand">404</p>
      <h1 className="mt-4 font-display text-4xl">We couldn&apos;t find that page</h1>
      <p className="mt-3 max-w-md text-muted-foreground">The product may have sold out or moved. Try the full collection instead.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/shop" className={buttonClasses('primary', 'lg')}>Shop all</Link>
        <Link href="/" className={buttonClasses('outline', 'lg')}>Go home</Link>
      </div>
    </Container>
  );
}
