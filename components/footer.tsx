import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import getCategories from '@/actions/get-categories';
import Container from '@/components/ui/container';
import { site } from '@/lib/site';

const Footer = async () => {
  const categories = await getCategories();

  const columns = [
    {
      title: 'Shop',
      links: [{ href: '/shop', label: 'Shop all' }, ...categories.map((c) => ({ href: `/category/${c.id}`, label: c.name }))],
    },
    {
      title: 'Your account',
      links: [
        { href: '/cart', label: 'Shopping bag' },
        { href: '/wishlist', label: 'Wishlist' },
      ],
    },
    {
      title: 'About this demo',
      links: [
        { href: site.links.admin, label: 'Admin dashboard (demo)', external: true },
        { href: site.links.storeRepo, label: 'Storefront source', external: true },
        { href: site.links.adminRepo, label: 'Admin source', external: true },
        { href: site.links.portfolio, label: 'Developer portfolio', external: true },
      ],
    },
  ];

  return (
    <footer className="mt-24 border-t bg-card">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand font-display text-lg text-brand-foreground">{site.name[0]}</span>
            <span className="font-display text-2xl">{site.name}</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{site.tagline} A portfolio project: a headless storefront and admin built end to end.</p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-sm font-semibold">{col.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {col.links.map((link) => (
                <li key={link.href}>
                  {'external' in link ? (
                    <a href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 transition hover:text-foreground">
                      {link.label} <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <Link href={link.href} className="transition hover:text-foreground">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
      <div className="border-t">
        <Container className="flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.name}. A demo storefront: payments run in Stripe test mode and nothing ships.</p>
          <p>Built with Next.js, Tailwind CSS, Prisma and Stripe.</p>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
