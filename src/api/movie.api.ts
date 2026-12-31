import type { MediaItem } from '../types/movies';
import { tmdbCategory, tmdbGet, tmdbList } from './tmdb';

export const getNowPlaying = () => tmdbCategory('movie/now_playing');
export const getUpcomingMovies = () => tmdbCategory('movie/upcoming');
export const getTopRatedMovies = () => tmdbCategory('movie/top_rated');
export const getPopularMovies = () => tmdbCategory('movie/popular');

export const getMovie = (id: string) => tmdbGet<MediaItem>(`movie/${id}`);
export const getSimilarMovies = (id: string) => tmdbList(`movie/${id}/similar`);
