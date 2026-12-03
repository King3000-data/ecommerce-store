import { ArrowUpRight, CreditCard, Database, LayoutDashboard, Server } from 'lucide-react';

import { site } from '@/lib/site';

const pieces = [
  {
    icon: Server,
    title: 'Next.js 16 storefront',
    body: 'React Server Components fetch the catalogue on the server. Search, filters and sorting live in the URL, so every view can be shared.',
  },
  {
    icon: LayoutDashboard,
    title: 'Headless admin',
    body: 'A separate Next.js app with Clerk auth manages stores, products and orders, and exposes a public REST API this shop reads.',
  },
  {
    icon: Database,
    title: 'Postgres + Prisma',
    body: 'Products, variants, images and orders are modelled in Prisma 7 on a serverless Neon Postgres database.',
  },
  {
    icon: CreditCard,
    title: 'Stripe Checkout',
    body: 'The cart sends only ids and quantities. The admin prices them from the database, so totals cannot be tampered with in the browser.',
  },
];

const UnderTheHood = () => (
  <section className="rounded-[2rem] border bg-card p-6 sm:p-10">
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">For the curious</p>
        <h2 className="mt-1 font-display text-3xl sm:text-4xl">What&apos;s under the hood</h2>
        <p className="mt-3 text-muted-foreground">
          {site.name} is a portfolio project: a full-stack, two-app e-commerce system. Browse it like a shopper, or look at how it&apos;s built.
        </p>
      </div>
      <div className="flex flex-wrap gap-2 text-sm font-medium">
        {[
          { href: site.links.admin, label: 'Open the admin demo' },
          { href: site.links.storeRepo, label: 'Store code' },
          { href: site.links.adminRepo, label: 'Admin code' },
        ].map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border px-4 py-2 transition hover:bg-muted">
            {l.label} <ArrowUpRight size={14} />
          </a>
        ))}
      </div>
    </div>
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {pieces.map(({ icon: Icon, title, body }) => (
        <div key={title} className="rounded-2xl bg-muted/60 p-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-background">
            <Icon size={18} className="text-brand" />
          </span>
          <h3 className="mt-4 font-semibold">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
        </div>
      ))}
    </div>
  </section>
);

export default UnderTheHood;
