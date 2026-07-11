/**
 * Phase B API client stub.
 * Wire to NEXT_PUBLIC_API_URL when commercialization is enabled.
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function fetchFromApi<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export function isApiEnabled(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_API_URL);
}
