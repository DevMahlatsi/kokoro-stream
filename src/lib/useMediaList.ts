import { useEffect, useState } from 'react';
import type { MediaItem } from '../types/movies';

// Returns null while loading. fetchItems must be a stable function
// (from src/api), as a new one triggers a refetch.
export function useMediaList(fetchItems: () => Promise<MediaItem[]>) {
  const [items, setItems] = useState<MediaItem[] | null>(null);

  useEffect(() => {
    fetchItems().then(setItems);
  }, [fetchItems]);

  return items;
}
