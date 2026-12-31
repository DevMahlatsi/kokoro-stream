import type { MediaItem, SeasonDetails } from '../types/movies';
import { tmdbCategory, tmdbGet, tmdbList } from './tmdb';

export const getAiringToday = () => tmdbCategory('tv/airing_today');
export const getOnAir = () => tmdbCategory('tv/on_the_air');
export const getPopularTV = () => tmdbCategory('tv/popular');
export const getTopRatedTV = () => tmdbCategory('tv/top_rated');

export const getShow = (id: string) => tmdbGet<MediaItem>(`tv/${id}`);
export const getSimilarShows = (id: string) => tmdbList(`tv/${id}/similar`);
export const getSeason = (id: string, season: number) =>
  tmdbGet<SeasonDetails>(`tv/${id}/season/${season}`);
