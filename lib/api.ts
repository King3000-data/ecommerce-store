const API_URL = process.env.NEXT_PUBLIC_API_URL;

/**
 * GET a path on the admin's public API. Returns `fallback` when the API is unreachable or answers
 * with an error, so one failed request shows an empty state instead of crashing the page.
 */
export async function apiGet<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_URL}${path}`);
    if (!res.ok) return fallback;
    const data = await res.json();
    return (data ?? fallback) as T;
  } catch {
    return fallback;
  }
}
