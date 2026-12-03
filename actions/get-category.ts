import { apiGet } from '@/lib/api';
import type { Category } from '@/types';

const getCategory = (id: string) => apiGet<Category | null>(`/categories/${encodeURIComponent(id)}`, null);

export default getCategory;
