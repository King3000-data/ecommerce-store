import type { Category } from "@/types";

const URL=`${process.env.NEXT_PUBLIC_API_URL}/categories`;

const getCategory = async (id: string): Promise<Category | null> => {
  const res = await fetch(`${URL}/${id}`);

  if (!res.ok) return null;
  return res.json();
};

export default getCategory;
