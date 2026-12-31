import type { ReactNode } from 'react';
import type { MediaItem } from '../types/movies';

const NO_POSTER = 'https://moviereelist.com/wp-content/uploads/2019/08/cinema-bg-01.jpg';

interface MediaInfoProps {
  media: MediaItem;
  facts: ReactNode; // short items shown next to the rating
  children?: ReactNode; // extra panels below the overview
}

// Poster, title, rating, genres and overview, shared by both details pages
export default function MediaInfo({ media, facts, children }: MediaInfoProps) {
  const title = media.title || media.name;
  const rating = media.vote_average ?? 0;

  return (
    <div className="flex flex-col lg:flex-row gap-6 md:gap-8 mb-10 md:mb-12">
      <div className="lg:w-1/4">
        <img
          className="rounded-xl shadow-lg w-full h-auto max-w-sm mx-auto lg:max-w-none"
          src={media.poster_path ? `https://image.tmdb.org/t/p/w500${media.poster_path}` : NO_POSTER}
          alt={title}
        />
      </div>

      <div className="lg:w-3/4 text-left mt-4 lg:mt-0">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2">{title}</h1>
        {media.tagline && (
          <p className="text-gray-300 italic text-lg md:text-xl mb-4">"{media.tagline}"</p>
        )}

        <div className="flex flex-wrap items-center gap-3 mb-6 text-gray-300">
          {rating > 0 && (
            <div className="flex items-center gap-2 bg-gray-800 px-3 py-1 md:px-4 md:py-2 rounded-full">
              <span>⭐</span>
              <span className="text-white font-bold">{rating.toFixed(1)}/10</span>
              {media.vote_count !== undefined && (
                <span className="text-sm">({media.vote_count.toLocaleString()} votes)</span>
              )}
            </div>
          )}
          {facts}
          {media.genres?.slice(0, 4).map((genre) => (
            <span
              key={genre.id}
              className="px-2 py-1 bg-purple-900 text-purple-200 rounded-full text-xs md:text-sm"
            >
              {genre.name}
            </span>
          ))}
        </div>

        {media.overview && (
          <div className="mb-6 md:mb-8">
            <h3 className="text-xl md:text-2xl font-semibold mb-3">Overview</h3>
            <p className="text-gray-300 md:text-lg leading-relaxed">{media.overview}</p>
          </div>
        )}

        {children}
      </div>
    </div>
  );
}
