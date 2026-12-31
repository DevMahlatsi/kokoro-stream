import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useMediaList } from '../lib/useMediaList';
import type { MediaItem, MediaType } from '../types/movies';
import MediaCard from './MediaCard';

interface MediaRowProps {
  title: string;
  type: MediaType;
  fetchItems: () => Promise<MediaItem[]>;
  more?: { label: string; to: string };
}

const CARD = 'w-36 flex-none snap-start sm:w-44 lg:w-52';
const ARROW = 'hidden size-11 place-items-center rounded-md bg-smoke text-xl font-bold hover:bg-bone hover:text-ink md:grid';

// A row of posters that scrolls sideways
export default function MediaRow({ title, type, fetchItems, more }: MediaRowProps) {
  const items = useMediaList(fetchItems);
  const row = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) =>
    row.current?.scrollBy({ left: direction * row.current.clientWidth * 0.8 });

  if (items?.length === 0) return null;

  return (
    <section className="py-8">
      <div className="gutter mb-4 flex items-center gap-3">
        <h2 className="mr-auto text-2xl md:text-[32px]">{title}</h2>
        {more && (
          <Link to={more.to} className="px-3 py-2.5 font-bold whitespace-nowrap hover:text-stamp">
            {more.label}
          </Link>
        )}
        <button type="button" onClick={() => scroll(-1)} aria-label={`Scroll ${title} back`} className={ARROW}>
          ←
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label={`Scroll ${title} forward`} className={ARROW}>
          →
        </button>
      </div>
      <div
        ref={row}
        className="gutter no-scrollbar flex snap-x scroll-px-[max(20px,4vw)] gap-4 overflow-x-auto py-2.5 motion-safe:scroll-smooth lg:gap-5"
      >
        {items
          ? items.map((item) => (
              <div key={item.id} className={CARD}>
                <MediaCard item={item} type={type} />
              </div>
            ))
          : Array.from({ length: 8 }, (_, i) => (
              <div key={i} aria-hidden="true" className={CARD}>
                <div className="aspect-2/3 rounded-md bg-coal motion-safe:animate-pulse" />
                <div className="mt-3 h-12" />
              </div>
            ))}
      </div>
    </section>
  );
}
