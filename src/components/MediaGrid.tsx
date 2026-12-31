import type { MediaItem, MediaType } from '../types/movies';
import MediaCard from './MediaCard';

interface MediaGridProps {
  items: MediaItem[];
  type?: MediaType; // leave out for mixed results that carry their own media_type
}

export default function MediaGrid({ items, type }: MediaGridProps) {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {items.map((item) => {
        const itemType = type ?? (item.media_type === 'movie' ? 'movie' : 'tv');
        return <MediaCard key={`${itemType}-${item.id}`} item={item} type={itemType} showType={!type} />;
      })}
    </div>
  );
}
