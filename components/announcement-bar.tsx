import { site } from '@/lib/site';

const messages = [
  'Portfolio demo store: no real orders are shipped',
  `Try checkout with Stripe test card ${site.testCard}, any future date and any CVC`,
  `Free shipping on orders over $${site.freeShippingThreshold}`,
  'Built with Next.js 16, React 19, Prisma, Postgres and Stripe',
];

/** A slow scrolling strip of demo notes. Duplicated once so the loop is seamless. */
const AnnouncementBar = () => (
  <div className="overflow-hidden bg-brand text-brand-foreground">
    <div className="flex w-max animate-marquee py-2 text-xs font-medium motion-reduce:animate-none">
      {[...messages, ...messages].map((m, i) => (
        <span key={i} className="flex items-center gap-8 whitespace-nowrap px-4" aria-hidden={i >= messages.length}>
          {m}
          <span className="opacity-50">✦</span>
        </span>
      ))}
    </div>
  </div>
);

export default AnnouncementBar;
