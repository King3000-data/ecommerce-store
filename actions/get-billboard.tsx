import type { Billboard } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/billboards`;

const getBillboard = async (id: string): Promise<Billboard | null> => {
  const res = await fetch(`${URL}/${id}`);

  if (!res.ok) return null;
  return res.json();
};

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

  const res = await fetch(URL);
  if (!res.ok) return null;
  const billboards: Billboard[] = await res.json();
  return billboards[0] ?? null;
};

export default getBillboard;
