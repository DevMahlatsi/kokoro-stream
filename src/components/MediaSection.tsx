import { useEffect, useState } from 'react';
import type { MediaItem, MediaType } from '../types/movies';
import MediaCard from './MediaCard';
import MediaGrid from './MediaGrid';

interface MediaSectionProps {
  title: string;
  type: MediaType;
  // Must be a stable function (from src/api), as a new one triggers a refetch
  fetchItems: () => Promise<MediaItem[]>;
}

export default function MediaSection({ title, type, fetchItems }: MediaSectionProps) {
  const [items, setItems] = useState<MediaItem[] | null>(null);

  useEffect(() => {
    fetchItems().then(setItems);
  }, [fetchItems]);

  return (
    <section className="mb-4">
      <h2 className="text-purple-500 text-left text-3xl p-2">{title}</h2>
      {items === null ? (
        <p>Loading...</p>
      ) : items.length === 0 ? (
        <p>Nothing available</p>
      ) : (
        <MediaGrid>
          {items.map((item) => (
            <MediaCard key={item.id} item={item} type={type} />
          ))}
        </MediaGrid>
      )}
    </section>
  );
}
