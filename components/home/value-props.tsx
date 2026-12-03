import { Leaf, RotateCcw, ShieldCheck, Truck } from 'lucide-react';

import { site } from '@/lib/site';

const props = [
  { icon: Truck, title: 'Free shipping', body: `On every order over $${site.freeShippingThreshold}.` },
  { icon: RotateCcw, title: '30-day returns', body: 'Changed your mind? Send it back free.' },
  { icon: ShieldCheck, title: 'Secure checkout', body: 'Payments are handled by Stripe.' },
  { icon: Leaf, title: 'Built to last', body: 'Fewer, better things that see real use.' },
];

const ValueProps = () => (
  <section className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border bg-border lg:grid-cols-4">
    {props.map(({ icon: Icon, title, body }) => (
      <div key={title} className="bg-card p-6">
        <Icon size={22} className="text-brand" />
        <h3 className="mt-4 font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{body}</p>
      </div>
    ))}
  </section>
);

export default ValueProps;
