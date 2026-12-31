import type { MediaItem } from '../types/movies';

const BASE_URL = 'https://api.themoviedb.org/3';

interface ListResponse {
  results: MediaItem[];
}

export async function tmdbGet<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  const query = new URLSearchParams({ ...params, api_key: import.meta.env.VITE_TMDB_API_KEY });
  const response = await fetch(`${BASE_URL}/${path}?${query}`);
  if (!response.ok) throw new Error(`TMDB request for ${path} failed (${response.status})`);
  return response.json();
}

// Lists log errors and return [] so one failed list doesn't break the page
export async function tmdbList(path: string, params: Record<string, string> = {}): Promise<MediaItem[]> {
  try {
    const data = await tmdbGet<ListResponse>(path, params);
    return data.results;
  } catch (error) {
    console.error(error);
    return [];
  }
}

const categoryCache = new Map<string, Promise<MediaItem[]>>();

// TMDB returns 20 items per page, so fetch two pages for 40.
// Cached until reload, as the banner and the rows often share a list.
export function tmdbCategory(path: string): Promise<MediaItem[]> {
  const cached = categoryCache.get(path);
  if (cached) return cached;

  const request = Promise.all([tmdbList(path, { page: '1' }), tmdbList(path, { page: '2' })]).then((pages) => {
    // The same title can appear on both pages, so keep one of each
    const items = [...new Map(pages.flat().map((item) => [item.id, item])).values()];
    if (items.length === 0) categoryCache.delete(path); // try again next time
    return items;
  });
  categoryCache.set(path, request);
  return request;
}
