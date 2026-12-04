'use client';

import Image from '@/components/ui/safe-image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  Combobox,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react';
import { ArrowRight, CornerDownLeft, Search } from 'lucide-react';

import type { NavCategory, SearchItem } from '@/components/site-header';
import useUi from '@/hooks/use-ui';
import { formatPrice } from '@/lib/utils';

type Option = { kind: 'query'; q: string } | { kind: 'product'; item: SearchItem } | { kind: 'category'; item: NavCategory };

interface SearchDialogProps {
  index: SearchItem[];
  categories: NavCategory[];
}

const matches = (text: string, q: string) => q.split(/\s+/).every((word) => text.toLowerCase().includes(word));

const SearchDialog: React.FC<SearchDialogProps> = ({ index, categories }) => {
  const router = useRouter();
  const open = useUi((s) => s.searchOpen);
  const setOpen = useUi((s) => s.setSearchOpen);
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const products = q ? index.filter((p) => matches(`${p.name} ${p.category} ${p.color}`, q)).slice(0, 6) : index.slice(0, 4);
  const cats = q ? categories.filter((c) => matches(c.name, q)) : categories;

  const options: Option[] = [
    ...(q ? [{ kind: 'query', q: query.trim() } as const] : []),
    ...cats.map((item) => ({ kind: 'category', item }) as const),
    ...products.map((item) => ({ kind: 'product', item }) as const),
  ];

  const close = () => {
    setOpen(false);
    setQuery('');
  };

  const onSelect = (option: Option | null) => {
    if (!option) return;
    if (option.kind === 'query') router.push(`/shop?q=${encodeURIComponent(option.q)}`);
    if (option.kind === 'category') router.push(`/category/${option.item.id}`);
    if (option.kind === 'product') router.push(`/product/${option.item.id}`);
    close();
  };

  const optionClass =
    'flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 data-focus:bg-muted';

  return (
    <Dialog open={open} onClose={close} className="relative z-50">
      <DialogBackdrop transition className="fixed inset-0 bg-black/40 backdrop-blur-sm transition duration-200 data-closed:opacity-0" />
      <div className="fixed inset-0 overflow-y-auto p-4 pt-[12vh]">
        <DialogPanel
          transition
          className="mx-auto max-w-xl overflow-hidden rounded-3xl border bg-background shadow-2xl transition duration-200 data-closed:scale-95 data-closed:opacity-0"
        >
          <DialogTitle className="sr-only">Search products</DialogTitle>
          <Combobox onChange={onSelect}>
            <div className="flex items-center gap-3 border-b px-5">
              <Search size={18} className="text-muted-foreground" />
              <ComboboxInput
                autoFocus
                className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
                placeholder="Search shoes, bags, outdoor gear…"
                onChange={(e) => setQuery(e.target.value)}
                displayValue={() => query}
              />
              <kbd className="rounded border bg-muted px-1.5 text-[10px] text-muted-foreground">ESC</kbd>
            </div>
            <ComboboxOptions static className="max-h-[60vh] overflow-y-auto p-2">
              {options.length === 0 && (
                <p className="px-3 py-10 text-center text-sm text-muted-foreground">No products match “{query}”.</p>
              )}
              {options.map((option) => {
                if (option.kind === 'query') {
                  return (
                    <ComboboxOption key="query" value={option} className={optionClass}>
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand text-brand-foreground">
                        <Search size={16} />
                      </span>
                      <span className="flex-1 text-sm">
                        See all results for <span className="font-semibold">“{option.q}”</span>
                      </span>
                      <CornerDownLeft size={14} className="text-muted-foreground" />
                    </ComboboxOption>
                  );
                }
                if (option.kind === 'category') {
                  return (
                    <ComboboxOption key={`c-${option.item.id}`} value={option} className={optionClass}>
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                        <ArrowRight size={16} />
                      </span>
                      <span className="text-sm font-medium">{option.item.name}</span>
                    </ComboboxOption>
                  );
                }
                const item = option.item;
                return (
                  <ComboboxOption key={item.id} value={option} className={optionClass}>
                    <span className="relative h-10 w-10 overflow-hidden rounded-lg bg-muted">
                      {item.image && <Image src={item.image} alt="" fill sizes="40px" className="object-cover" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{item.name}</span>
                      <span className="block text-xs text-muted-foreground">{item.category}</span>
                    </span>
                    <span className="text-sm font-semibold tabular-nums">{formatPrice(item.price)}</span>
                  </ComboboxOption>
                );
              })}
            </ComboboxOptions>
          </Combobox>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default SearchDialog;
