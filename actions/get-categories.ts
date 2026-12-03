import { apiGet } from '@/lib/api';
import type { Category } from '@/types';

const getCategories = async (): Promise<Category[]> => {
  const categories = await apiGet<Category[]>('/categories', []);
  return Array.isArray(categories) ? categories : [];
};

export default getCategories;
