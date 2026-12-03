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

/** A short, honest description built from the product's attributes (the schema has no description field). */
export function describeProduct(product: Product) {
  const category = product.category?.name?.toLowerCase() ?? 'collection';
  const color = product.color?.name?.toLowerCase();
  const size = product.size?.name?.toLowerCase();
  return `The ${product.name} is part of our ${category} range${color ? `, shown here in ${color}` : ''}${
    size ? ` and cut in size ${size}` : ''
  }. Built for everyday use, easy to care for, and backed by free returns within 30 days.`;
}
