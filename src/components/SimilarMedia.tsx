import type { MediaItem, MediaType } from '../types/movies';
import MediaGrid from './MediaGrid';

export default function SimilarMedia({ type, items }: { type: MediaType; items: MediaItem[] | null }) {
  if (items?.length === 0) return null;

  return (
    // Holds its space while loading, so jumping to the details section lands correctly
    <section className="gutter min-h-[60svh] py-14 md:py-16">
      <h2 className="mb-6 text-2xl md:text-[32px]">Watch next</h2>
      {items && <MediaGrid type={type} items={items.slice(0, 12)} />}
    </section>
  );
}
