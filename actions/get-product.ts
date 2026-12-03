import { apiGet } from '@/lib/api';
import type { Product } from '@/types';

const getProduct = (id: string) => apiGet<Product | null>(`/products/${encodeURIComponent(id)}`, null);

export default getProduct;
