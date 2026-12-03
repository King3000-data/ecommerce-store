import type { Category } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/categories`;

// The navbar renders on every page, including static ones built ahead of time.
// If the admin API can't be reached, show an empty nav instead of failing.
const getCategories = async (): Promise<Category[]> => {
  try {
    const res = await fetch(URL);
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
};

export default getCategories;
