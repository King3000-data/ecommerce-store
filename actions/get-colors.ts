import { apiGet } from '@/lib/api';
import type { Color } from '@/types';

const getColors = async (): Promise<Color[]> => {
  const colors = await apiGet<Color[]>('/colors', []);
  return Array.isArray(colors) ? colors : [];
};

export default getColors;
