import qs from 'query-string';

import { apiGet } from '@/lib/api';
import type { Product } from '@/types';

interface Query {
  categoryId?: string;
  colorId?: string;
  sizeId?: string;
  isFeatured?: boolean;
}

const getProducts = async (query: Query = {}): Promise<Product[]> => {
  const path = qs.stringifyUrl({ url: '/products', query: { ...query } }, { skipNull: true, skipEmptyString: true });
  const products = await apiGet<Product[]>(path, []);
  return Array.isArray(products) ? products : [];
};

export default getProducts;
