'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag } from 'lucide-react';

import MobileMenu from '@/components/mobile-menu';
import SearchDialog from '@/components/search-dialog';
import ThemeToggle from '@/components/theme-toggle';
import useCart, { cartCount } from '@/hooks/use-cart';
import { useMounted } from '@/hooks/use-mounted';
import useUi from '@/hooks/use-ui';
import useWishlist from '@/hooks/use-wishlist';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';

export interface SearchItem {
  id: string;
  name: string;
  category: string;
  color: string;
  price: string;
  image: string;
}

export interface NavCategory {
  id: string;
  name: string;
}

interface SiteHeaderProps {
  categories: NavCategory[];
  searchIndex: SearchItem[];
}

const Badge = ({ count }: { count: number }) =>
  count > 0 ? (
    <span
      key={count}
      className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 animate-fade-in items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-white"
    >
      {count}
    </span>
  ) : null;

const SiteHeader: React.FC<SiteHeaderProps> = ({ categories, searchIndex }) => {
  const pathname = usePathname();
  const mounted = useMounted();
  const [scrolled, setScrolled] = useState(false);
  const items = useCart((s) => s.items);
  const wishlistCount = useWishlist((s) => s.items.length);
  const { setCartOpen, setSearchOpen, setMenuOpen } = useUi();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);

  const links = [
    { href: '/shop', label: 'Shop all' },
    ...categories.map((c) => ({ href: `/category/${c.id}`, label: c.name })),
  ];

  return (
    <header
      className={cn(
        'sticky top-0 z-30 border-b transition duration-300',
        scrolled ? 'border-border bg-background/80 shadow-sm backdrop-blur-xl' : 'border-transparent bg-background',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        <Link href="/" className="flex items-center gap-2" aria-label={`${site.name} home`}>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand font-display text-lg text-brand-foreground">
            {site.name[0]}
          </span>
          <span className="font-display text-2xl tracking-tight">{site.name}</span>
        </Link>

        <nav className="ml-8 hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative rounded-full px-3 py-2 text-sm font-medium transition hover:text-foreground',
                  active ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                {link.label}
                <span
                  className={cn(
                    'absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-accent transition-transform duration-300',
                    active ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="hidden h-10 items-center gap-2 rounded-full border bg-card px-4 text-sm text-muted-foreground transition hover:border-foreground/30 md:flex"
          >
            <Search size={16} />
            <span className="w-32 text-left">Search products</span>
            <kbd className="rounded border bg-muted px-1.5 font-sans text-[10px]">⌘K</kbd>
          </button>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted md:hidden"
            aria-label="Search products"
          >
            <Search size={19} />
          </button>
          <ThemeToggle />
          <Link
            href="/wishlist"
            className="relative hidden h-10 w-10 items-center justify-center rounded-full hover:bg-muted sm:flex"
            aria-label="Wishlist"
          >
            <Heart size={19} />
            {mounted && <Badge count={wishlistCount} />}
          </Link>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted"
            aria-label="Open shopping bag"
          >
            <ShoppingBag size={19} />
            {mounted && <Badge count={cartCount(items)} />}
          </button>
        </div>
      </div>

      <SearchDialog index={searchIndex} categories={categories} />
      <MobileMenu links={links} />
    </header>
  );
};

export default SiteHeader;
