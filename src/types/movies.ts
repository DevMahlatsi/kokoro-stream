export type MediaType = 'movie' | 'tv';

// Covers both movies and TV shows. Movies have title/release_date,
// shows have name/first_air_date.
export interface MediaItem {
  id: number;
  media_type?: MediaType | 'person'; // only returned by search
  title?: string;
  name?: string;
  poster_path: string | null;
  backdrop_path?: string | null;
  overview?: string;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
  vote_count?: number;

  // Only returned when fetching a single movie or show
  tagline?: string;
  runtime?: number;
  status?: string;
  budget?: number;
  revenue?: number;
  number_of_seasons?: number;
  seasons?: Season[];
  genres?: { id: number; name: string }[];
  production_companies?: { id: number; name: string }[];
  spoken_languages?: { iso_639_1: string; english_name: string }[];
}

export interface Season {
  season_number: number;
  episode_count: number;
}

export interface Episode {
  episode_number: number;
  name: string;
  overview: string;
  runtime?: number | null;
  still_path?: string | null;
}

export interface SeasonDetails {
  season_number: number;
  name: string;
  overview: string;
  air_date: string | null;
  episodes: Episode[];
}
