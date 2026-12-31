import { Link } from 'react-router-dom';
import { getTopRatedTV } from '../api/tvshow.api';
import { mediaScore, mediaTitle, mediaUrl } from '../lib/media';
import { useMediaList } from '../lib/useMediaList';
import Poster from './Poster';

export default function TopShows() {
  const shows = useMediaList(getTopRatedTV);
  if (shows?.length === 0) return null;

  return (
    <section className="gutter my-8 bg-stamp py-14 text-ink md:py-16">
      <h2 className="mb-8 text-[clamp(36px,5vw,68px)] leading-none">Shows people love most</h2>
      <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
        {shows
          ? shows.slice(0, 6).map((show) => (
              <Link key={show.id} to={mediaUrl(show, 'tv')} state={{ media: show }} className="group block focus-visible:outline-ink">
                <Poster item={show} className="motion-safe:transition-transform motion-safe:duration-200 group-hover:-translate-y-2" />
                <span className="mt-3.5 block font-display text-[44px] leading-none">{mediaScore(show)}</span>
                <span className="mt-1.5 block leading-snug font-bold">{mediaTitle(show)}</span>
              </Link>
            ))
          : Array.from({ length: 6 }, (_, i) => (
              <div key={i} aria-hidden="true">
                <div className="aspect-2/3 rounded-md bg-ink/15 motion-safe:animate-pulse" />
                <div className="mt-3.5 h-20" />
              </div>
            ))}
      </div>
    </section>
  );
}
