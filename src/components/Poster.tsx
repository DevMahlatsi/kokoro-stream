import { useState } from 'react';
import { imageUrl, mediaTitle } from '../lib/media';
import type { MediaItem } from '../types/movies';

interface PosterProps {
  item: MediaItem;
  size?: 'w342' | 'w500';
  className?: string;
}

// Shows the title on a plain card when there is no poster or it fails to load
export default function Poster({ item, size = 'w342', className = '' }: PosterProps) {
  const [failed, setFailed] = useState(false);
  const shape = `block aspect-2/3 w-full rounded-md ${className}`;

  if (!item.poster_path || failed) {
    return (
      <span aria-hidden="true" className={`${shape} grid! place-items-center bg-smoke p-4 text-center font-display text-lg leading-tight text-bone`}>
        {mediaTitle(item)}
      </span>
    );
  }
  return (
    <img
      src={imageUrl(item.poster_path, size)}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${shape} bg-smoke object-cover`}
    />
  );
}
