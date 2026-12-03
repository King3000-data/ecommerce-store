import { apiGet } from '@/lib/api';
import type { Size } from '@/types';

const getSizes = async (): Promise<Size[]> => {
  const sizes = await apiGet<Size[]>('/sizes', []);
  return Array.isArray(sizes) ? sizes : [];
};

export default getSizes;
