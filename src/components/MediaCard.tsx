import { Link } from 'react-router-dom';
import type { MediaItem, MediaType } from '../types/movies';

const NO_POSTER = 'https://luchadb.com/events/posters/noposter.png';
const BROKEN_POSTER = 'https://moviereelist.com/wp-content/uploads/2019/08/cinema-bg-01.jpg';

interface MediaCardProps {
  item: MediaItem;
  type: MediaType;
}

export default function MediaCard({ item, type }: MediaCardProps) {
  const title = item.title || item.name || 'Untitled';
  const date = item.release_date || item.first_air_date;
  const url = type === 'movie' ? `/movie/${item.id}` : `/tv/${item.id}/season/1/episode/1`;

  return (
    <Link
      to={url}
      state={{ media: item }} // lets the details page show something before it has loaded
      className="p-2 basis-30 shrink-1 grow-1 max-w-40 rounded-2xl text-purple-800 hover:bg-black hover:text-white transition-all"
    >
      <img
        className="rounded-2xl w-full h-auto"
        src={item.poster_path ? `https://image.tmdb.org/t/p/w300${item.poster_path}` : NO_POSTER}
        alt={title}
        loading="lazy"
        onError={(e) => {
          if (e.currentTarget.src !== BROKEN_POSTER) e.currentTarget.src = BROKEN_POSTER;
        }}
      />
      <h6 className="text-xs pt-1 line-clamp-2">{title}</h6>
      {date && <p className="text-xs text-gray-500">{new Date(date).getFullYear()}</p>}
      {item.media_type && (
        <span className="text-xs px-1 py-0.5 rounded bg-gray-200 text-purple-800">
          {type === 'movie' ? 'Movie' : 'TV'}
        </span>
      )}
    </Link>
  );
}
