import { Link } from 'react-router-dom';
import { mediaScore, mediaTitle, mediaUrl, mediaYear } from '../lib/media';
import type { MediaItem, MediaType } from '../types/movies';
import Poster from './Poster';

interface MediaCardProps {
  item: MediaItem;
  type: MediaType;
  showType?: boolean;
}

export default function MediaCard({ item, type, showType = false }: MediaCardProps) {
  const score = mediaScore(item);
  const details = [showType && (type === 'movie' ? 'Movie' : 'TV show'), mediaYear(item), score && `★ ${score}`];

  return (
    // The item in state lets the details page show something before it has loaded
    <Link to={mediaUrl(item, type)} state={{ media: item }} className="group block hover:text-stamp">
      <Poster item={item} className="motion-safe:transition-transform motion-safe:duration-200 group-hover:-translate-y-2" />
      <span className="mt-3 line-clamp-2 leading-snug font-bold">{mediaTitle(item)}</span>
      <span className="block text-[15px] text-ash">{details.filter(Boolean).join(' · ')}</span>
    </Link>
  );
}
