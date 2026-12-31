// The video player is a third-party iframe that takes TMDB IDs.
// Options: https://videasy.org/docs/customization
const PLAYER_URL = 'https://player.videasy.org';
const OPTIONS = '?color=FF4A2B'; // the site's stamp red

export const moviePlayerUrl = (id: string) => `${PLAYER_URL}/movie/${id}${OPTIONS}`;

export const episodePlayerUrl = (id: string, season: number, episode: number) =>
  `${PLAYER_URL}/tv/${id}/${season}/${episode}${OPTIONS}`;
