'use client';

import Button from '@/components/ui/button';
import Container from '@/components/ui/container';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <Container className="flex flex-col items-center py-24 text-center">
      <h1 className="font-display text-4xl">Something went wrong</h1>
      <p className="mt-3 max-w-md text-muted-foreground">The store couldn&apos;t load this page. It&apos;s usually temporary.</p>
      <Button size="lg" className="mt-8" onClick={reset}>Try again</Button>
    </Container>
  );
}
