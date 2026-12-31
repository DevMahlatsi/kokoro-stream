import type { MediaItem, MediaType } from '../types/movies';

export const imageUrl = (path: string, size: 'w300' | 'w342' | 'w500' | 'w780' | 'w1280') =>
  `https://image.tmdb.org/t/p/${size}${path}`;

export const mediaTitle = (item: MediaItem) => item.title || item.name || 'Untitled';

export const mediaYear = (item: MediaItem) => (item.release_date || item.first_air_date)?.slice(0, 4);

export const mediaUrl = (item: MediaItem, type: MediaType) =>
  type === 'movie' ? `/movie/${item.id}` : `/tv/${item.id}/season/1/episode/1`;

// Unrated titles come back as 0
export const mediaScore = (item: MediaItem) => (item.vote_average ? item.vote_average.toFixed(1) : null);
