import { Link } from 'react-router-dom';
import { getOnAir } from '../api/tvshow.api';
import { imageUrl, mediaTitle, mediaUrl } from '../lib/media';
import { useMediaList } from '../lib/useMediaList';

export default function OnTvThisWeek() {
  const shows = useMediaList(getOnAir)?.filter((show) => show.backdrop_path).slice(0, 8);
  if (!shows || shows.length === 0) return null;

  return (
    <section className="gutter pt-8 pb-16">
      <h2 className="mb-6 text-2xl md:text-[32px]">On TV this week</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {shows.map((show, index) => (
          <Link
            key={show.id}
            to={mediaUrl(show, 'tv')}
            state={{ media: show }}
            // Four are enough on a phone
            className={`flex-col overflow-hidden rounded-md bg-bone text-ink hover:bg-stamp ${index < 4 ? 'flex' : 'hidden sm:flex'}`}
          >
            <img src={imageUrl(show.backdrop_path!, 'w780')} alt="" loading="lazy" className="aspect-video w-full object-cover" />
            <span className="px-4 py-3.5 text-lg leading-snug font-bold">{mediaTitle(show)}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
