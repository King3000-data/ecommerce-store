import { apiGet } from '@/lib/api';
import type { Billboard, Category } from '@/types';

/**
 * All categories, each with its billboard. The admin's list endpoint returns
 * only `billboardId`, so billboards are fetched once and joined here.
 */
const getCategories = async (): Promise<Category[]> => {
  const categories = await apiGet<Category[]>('/categories', []);
  if (!Array.isArray(categories)) return [];
  if (categories.every((c) => c.billboard)) return categories;

  const billboards = await apiGet<Billboard[]>('/billboards', []);
  const byId = new Map((Array.isArray(billboards) ? billboards : []).map((b) => [b.id, b]));
  return categories.map((c) => ({ ...c, billboard: c.billboard ?? (c.billboardId ? byId.get(c.billboardId) : undefined) }));
};

export default getCategories;
