import { apiGet } from '@/lib/api';
import type { Billboard } from '@/types';

const getBillboard = (id: string) => apiGet<Billboard | null>(`/billboards/${encodeURIComponent(id)}`, null);

/**
 * The homepage hero. Uses NEXT_PUBLIC_HOME_BILLBOARD_ID when set,
 * otherwise the store's first billboard, so a fresh database works.
 */
export const getHomeBillboard = async (): Promise<Billboard | null> => {
  const id = process.env.NEXT_PUBLIC_HOME_BILLBOARD_ID;
  if (id) {
    const billboard = await getBillboard(id);
    if (billboard) return billboard;
  }
  const billboards = await apiGet<Billboard[]>('/billboards', []);
  return Array.isArray(billboards) ? (billboards[0] ?? null) : null;
};

export default getBillboard;
