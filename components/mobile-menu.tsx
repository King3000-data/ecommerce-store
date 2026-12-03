'use client';

import Link from 'next/link';
import { ArrowUpRight, Heart } from 'lucide-react';

import Drawer from '@/components/ui/drawer';
import useUi from '@/hooks/use-ui';
import { site } from '@/lib/site';

interface MobileMenuProps {
  links: { href: string; label: string }[];
}

const MobileMenu: React.FC<MobileMenuProps> = ({ links }) => {
  const open = useUi((s) => s.menuOpen);
  const setOpen = useUi((s) => s.setMenuOpen);
  const close = () => setOpen(false);

  return (
    <Drawer open={open} onClose={close} title={site.name} side="left">
      <nav className="flex flex-col p-3" aria-label="Mobile">
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={close} className="rounded-xl px-3 py-3 font-display text-2xl hover:bg-muted">
            {link.label}
          </Link>
        ))}
        <Link href="/wishlist" onClick={close} className="mt-2 flex items-center gap-2 rounded-xl px-3 py-3 font-medium hover:bg-muted">
          <Heart size={18} /> Wishlist
        </Link>
      </nav>
      <div className="m-5 rounded-2xl bg-muted p-4 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">This is a portfolio demo.</p>
        <p className="mt-1">Checkout runs in Stripe test mode. Use card {site.testCard}.</p>
        <a href={site.links.portfolio} className="mt-3 inline-flex items-center gap-1 font-medium text-brand">
          About the developer <ArrowUpRight size={14} />
        </a>
      </div>
    </Drawer>
  );
};

export default MobileMenu;
