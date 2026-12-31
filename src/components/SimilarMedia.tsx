import type { MediaItem, MediaType } from '../types/movies';
import MediaCard from './MediaCard';
import MediaGrid from './MediaGrid';

interface SimilarMediaProps {
  title: string;
  type: MediaType;
  items: MediaItem[];
}

export default function SimilarMedia({ title, type, items }: SimilarMediaProps) {
  if (items.length === 0) return null;

  return (
    <section className="mb-10 md:mb-16">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8">{title}</h2>
      <MediaGrid>
        {items.map((item) => (
          <MediaCard key={item.id} item={item} type={type} />
        ))}
      </MediaGrid>
    </section>
  );
}
