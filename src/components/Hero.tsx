import { Link } from 'react-router-dom';
import { imageUrl, mediaScore, mediaTitle, mediaUrl, mediaYear } from '../lib/media';
import { button } from '../lib/styles';
import { useMediaList } from '../lib/useMediaList';
import type { MediaItem, MediaType } from '../types/movies';

interface HeroProps {
  type: MediaType;
  label: string;
  fetchItems: () => Promise<MediaItem[]>;
}

// The big banner: features the first title in the list that has artwork
export default function Hero({ type, label, fetchItems }: HeroProps) {
  const items = useMediaList(fetchItems);
  const item = items?.find((candidate) => candidate.backdrop_path);

  // Keep the space while loading, and as room for the header if nothing loads
  if (!item) return <div className={items ? 'h-24' : 'h-[min(760px,88svh)]'} />;

  const title = mediaTitle(item);
  const score = mediaScore(item);
  const url = mediaUrl(item, type);
  const size = title.length > 26 ? 'text-[clamp(34px,5vw,72px)]' : 'text-[clamp(44px,7.4vw,108px)]';

  return (
    <section className="relative flex min-h-[min(760px,88svh)] items-end">
      <img
        src={imageUrl(item.backdrop_path!, 'w1280')}
        alt=""
        className="absolute inset-0 size-full object-cover object-[60%_30%]"
      />
      <div className="absolute inset-0 bg-linear-to-b from-ink/80 to-transparent to-25%" />
      <div className="absolute inset-0 hidden bg-linear-to-r from-ink/90 to-transparent to-65% md:block" />
      <div className="absolute inset-0 bg-linear-to-t from-ink to-transparent to-70% md:to-40%" />

      <div className="gutter relative w-full pt-32 pb-8 md:pb-14">
        <h1 className={`max-w-[12em] leading-none wrap-break-word ${size}`}>{title}</h1>
        <p className="mt-4 mb-6 text-lg font-medium md:mt-5">
          {[label, mediaYear(item), score && `★ ${score}`].filter(Boolean).join(' · ')}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to={url} state={{ media: item }} className={button.primary}>
            <svg aria-hidden="true" width="16" height="18" viewBox="0 0 16 18" fill="currentColor">
              <path d="M0 0l16 9-16 9z" />
            </svg>
            Watch now
          </Link>
          <Link to={`${url}#details`} state={{ media: item }} className={button.light}>
            Details
          </Link>
        </div>
      </div>
    </section>
  );
}
