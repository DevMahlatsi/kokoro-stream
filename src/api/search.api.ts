import type { MediaItem } from '../types/movies';
import { tmdbList } from './tmdb';

export async function fetchSearchResults(query: string): Promise<MediaItem[]> {
  if (!query.trim()) return [];
  const results = await tmdbList('search/multi', { query });
  return results.filter((item) => item.media_type !== 'person');
}
