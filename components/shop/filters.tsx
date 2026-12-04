'use client';

import { Check } from 'lucide-react';

import { priceRanges } from '@/components/shop/price-ranges';
import { isOneSize } from '@/lib/catalog';
import { useQueryParams } from '@/components/shop/use-query-params';
import { cn } from '@/lib/utils';
import type { Category, Color, Size } from '@/types';

export interface FilterData {
  categories: Pick<Category, 'id' | 'name'>[];
  colors: Color[];
  sizes: Size[];
  counts: { categories: Record<string, number>; colors: Record<string, number>; sizes: Record<string, number> };
}

interface FiltersProps extends FilterData {
  hideCategories?: boolean;
}

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <fieldset className="border-b pb-6 pt-6 first:pt-0">
    {/* A floated legend sits inside the padding like a normal heading instead of on the border. */}
    <legend className="float-left mb-3 w-full text-sm font-semibold">{title}</legend>
    <div className="clear-left">{children}</div>
  </fieldset>
);

const Filters: React.FC<FiltersProps> = ({ categories, colors: allColors, sizes: allSizes, counts, hideCategories }) => {
  const { get, set } = useQueryParams();
  // Only offer options that match at least one product (or are already selected).
  const colors = allColors.filter((c) => (counts.colors[c.id] ?? 0) > 0 || get('color') === c.id);
  const sizes = allSizes.filter((s) => (counts.sizes[s.id] ?? 0) > 0 || get('size') === s.id);
  const toggle = (key: string, id: string) => set({ [key]: get(key) === id ? null : id });
  const min = get('min') ?? '';
  const max = get('max') ?? '';

  return (
    <div>
      {!hideCategories && categories.length > 0 && (
        <Section title="Category">
          <div className="space-y-1">
            {categories.map((c) => {
              const active = get('category') === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => toggle('category', c.id)}
                  aria-pressed={active}
                  className={cn(
                    'flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm transition hover:bg-muted',
                    active && 'bg-muted font-medium',
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span className={cn('flex h-4 w-4 items-center justify-center rounded border', active && 'border-foreground bg-foreground text-background')}>
                      {active && <Check size={12} />}
                    </span>
                    {c.name}
                  </span>
                  <span className="text-xs text-muted-foreground">{counts.categories[c.id] ?? 0}</span>
                </button>
              );
            })}
          </div>
        </Section>
      )}

      {colors.length > 0 && (
        <Section title="Color">
          <div className="flex flex-wrap gap-2">
            {colors.map((c) => {
              const active = get('color') === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => toggle('color', c.id)}
                  aria-pressed={active}
                  title={`${c.name} (${counts.colors[c.id] ?? 0})`}
                  className={cn(
                    'flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-sm transition hover:border-foreground/40',
                    active && 'border-foreground bg-card font-medium',
                  )}
                >
                  <span className="h-6 w-6 rounded-full border shadow-inner" style={{ backgroundColor: c.value }} />
                  {c.name}
                </button>
              );
            })}
          </div>
        </Section>
      )}

      {sizes.length > 0 && (
        <Section title="Size">
          <div className="grid grid-cols-4 gap-2">
            {sizes.map((s) => {
              const active = get('size') === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => toggle('size', s.id)}
                  aria-pressed={active}
                  title={s.name}
                  className={cn(
                    'h-10 rounded-xl border px-2 text-sm font-medium transition hover:border-foreground/40',
                    isOneSize({ size: s }) && 'col-span-2',
                    active && 'border-foreground bg-foreground text-background',
                  )}
                >
                  {isOneSize({ size: s }) ? 'One size' : s.value}
                </button>
              );
            })}
          </div>
        </Section>
      )}

      <Section title="Price">
        <div className="space-y-1">
          {priceRanges.map((r) => {
            const active = min === r.min && max === r.max;
            return (
              <button
                key={r.label}
                type="button"
                onClick={() => set(active ? { min: null, max: null } : { min: r.min || null, max: r.max || null })}
                aria-pressed={active}
                className={cn('flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition hover:bg-muted', active && 'bg-muted font-medium')}
              >
                <span className={cn('h-4 w-4 rounded-full border', active && 'border-[5px] border-foreground')} />
                {r.label}
              </button>
            );
          })}
        </div>
      </Section>
    </div>
  );
};

export default Filters;
