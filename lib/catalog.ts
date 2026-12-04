import type { Product } from '@/types';

export const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name: A to Z' },
] as const;

export type SortValue = (typeof sortOptions)[number]['value'];

export interface CatalogQuery {
  q?: string;
  categoryId?: string;
  colorId?: string;
  sizeId?: string;
  min?: string;
  max?: string;
  sort?: string;
}

const toNumber = (value?: string) => {
  if (value === undefined || value === '') return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
};

/**
 * Search, filter and sort a catalogue. The admin API filters by category, colour and size;
 * text search, price range and sorting happen here so they work with any admin version.
 */
export function applyCatalogQuery(products: Product[], query: CatalogQuery) {
  const q = query.q?.trim().toLowerCase();
  const min = toNumber(query.min);
  const max = toNumber(query.max);

  const filtered = products.filter((p) => {
    if (query.categoryId && p.category?.id !== query.categoryId) return false;
    if (query.colorId && p.color?.id !== query.colorId) return false;
    if (query.sizeId && p.size?.id !== query.sizeId) return false;
    const price = Number(p.price);
    if (min !== undefined && price < min) return false;
    if (max !== undefined && price > max) return false;
    if (q) {
      const haystack = [p.name, p.category?.name, p.color?.name, p.size?.name].join(' ').toLowerCase();
      if (!q.split(/\s+/).every((word) => haystack.includes(word))) return false;
    }
    return true;
  });

  const byDate = (p: Product) => (p.createdAt ? new Date(p.createdAt).getTime() : 0);
  const sorters: Record<SortValue, (a: Product, b: Product) => number> = {
    featured: (a, b) => Number(b.isFeatured) - Number(a.isFeatured) || byDate(b) - byDate(a),
    newest: (a, b) => byDate(b) - byDate(a),
    'price-asc': (a, b) => Number(a.price) - Number(b.price),
    'price-desc': (a, b) => Number(b.price) - Number(a.price),
    name: (a, b) => a.name.localeCompare(b.name),
  };
  const sort = (sortOptions.some((o) => o.value === query.sort) ? query.sort : 'featured') as SortValue;

  return [...filtered].sort(sorters[sort]);
}

/** "One size" products (bags, watches, mugs) shouldn't show a size picker or "size S" copy. */
export function isOneSize(product: Pick<Product, 'size'>) {
  const v = `${product.size?.name ?? ''} ${product.size?.value ?? ''}`.toLowerCase();
  return !product.size || /one size|\bos\b|n\/a/.test(v);
}

export function sizeLabel(product: Pick<Product, 'size'>) {
  if (isOneSize(product)) return 'One size';
  return `${product.size.name} (${product.size.value})`;
}

const categoryCopy: Record<string, string> = {
  shoes: 'Cushioned, grippy and broken-in from the first wear, so it handles city pavement and dirt paths alike.',
  accessories: 'A small upgrade you will reach for every day: well made, easy to care for and built to outlast trends.',
  outdoors: 'Light enough to bring every time and tough enough for weather that changes its mind.',
};

/** A short description built from the product's attributes (the schema has no description field). */
export function describeProduct(product: Product) {
  const category = product.category?.name?.toLowerCase() ?? '';
  const color = product.color?.name?.toLowerCase();
  const lead = `The ${product.name}${color ? ` in ${color}` : ''}.`;
  const body = categoryCopy[category] ?? 'Thoughtfully made for everyday use and easy to care for.';
  return `${lead} ${body} Free returns within 30 days.`;
}
