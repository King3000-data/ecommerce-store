'use client';

import { useState } from 'react';
import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';

import Filters, { type FilterData } from '@/components/shop/filters';
import { priceRanges } from '@/components/shop/price-ranges';
import { useQueryParams } from '@/components/shop/use-query-params';
import Button from '@/components/ui/button';
import Drawer from '@/components/ui/drawer';
import { isOneSize, sortOptions } from '@/lib/catalog';

interface ToolbarProps extends FilterData {
  total: number;
  hideCategories?: boolean;
}

const Toolbar: React.FC<ToolbarProps> = ({ total, hideCategories, ...filterData }) => {
  const { get, set, pending } = useQueryParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [q, setQ] = useState(get('q') ?? '');

  const chips: { label: string; clear: Record<string, null> }[] = [];
  const query = get('q');
  if (query) chips.push({ label: `“${query}”`, clear: { q: null } });
  const cat = filterData.categories.find((c) => c.id === get('category'));
  if (cat && !hideCategories) chips.push({ label: cat.name, clear: { category: null } });
  const color = filterData.colors.find((c) => c.id === get('color'));
  if (color) chips.push({ label: color.name, clear: { color: null } });
  const size = filterData.sizes.find((s) => s.id === get('size'));
  if (size) chips.push({ label: isOneSize({ size }) ? 'One size' : `Size ${size.value}`, clear: { size: null } });
  const range = priceRanges.find((r) => r.min === (get('min') ?? '') && r.max === (get('max') ?? ''));
  if (get('min') || get('max')) chips.push({ label: range?.label ?? 'Price', clear: { min: null, max: null } });

  const clearAll = () => {
    setQ('');
    set({ q: null, category: null, color: null, size: null, min: null, max: null });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <form
          className="relative min-w-0 flex-1 basis-60"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            set({ q: q.trim() || null });
          }}
        >
          <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search this collection"
            aria-label="Search products"
            className="h-11 w-full rounded-full border bg-card pl-10 pr-4 text-sm outline-none transition focus:border-foreground/40"
          />
        </form>
        <Button variant="outline" className="lg:hidden" onClick={() => setFiltersOpen(true)}>
          <SlidersHorizontal size={16} /> Filters
          {chips.length > 0 && <span className="rounded-full bg-foreground px-1.5 text-xs text-background">{chips.length}</span>}
        </Button>
        <label className="relative">
          <span className="sr-only">Sort by</span>
          <select
            value={get('sort') ?? 'featured'}
            onChange={(e) => set({ sort: e.target.value === 'featured' ? null : e.target.value })}
            className="h-11 appearance-none rounded-full border bg-card pl-4 pr-10 text-sm font-medium outline-none transition focus:border-foreground/40"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                Sort: {o.label}
              </option>
            ))}
          </select>
          <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="mr-1 text-muted-foreground" aria-live="polite">
          {pending ? 'Updating…' : `${total} ${total === 1 ? 'product' : 'products'}`}
        </span>
        {chips.map((chip) => (
          <button
            key={chip.label}
            type="button"
            onClick={() => {
              if ('q' in chip.clear) setQ('');
              set(chip.clear);
            }}
            className="flex items-center gap-1 rounded-full bg-muted py-1 pl-3 pr-2 font-medium transition hover:bg-border animate-fade-in"
          >
            {chip.label} <X size={14} aria-label="Remove filter" />
          </button>
        ))}
        {chips.length > 1 && (
          <button type="button" onClick={clearAll} className="px-2 font-medium underline underline-offset-4">
            Clear all
          </button>
        )}
      </div>

      <Drawer
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        title="Filters"
        footer={
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={clearAll}>Clear</Button>
            <Button className="flex-1" onClick={() => setFiltersOpen(false)}>Show {total} results</Button>
          </div>
        }
      >
        <div className="p-5">
          <Filters {...filterData} hideCategories={hideCategories} />
        </div>
      </Drawer>
    </div>
  );
};

export default Toolbar;
