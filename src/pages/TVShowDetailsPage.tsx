import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import NavBar from '../Layout/Navbar';
import DetailsStatus from '../components/DetailsStatus';
import MediaInfo from '../components/MediaInfo';
import SimilarMedia from '../components/SimilarMedia';
import { getSeason, getShow, getSimilarShows } from '../api/tvshow.api';
import type { MediaItem, SeasonDetails } from '../types/movies';

const BUTTON = 'px-3 md:px-4 py-2 bg-gray-800 rounded hover:bg-gray-700 disabled:opacity-50';
const SELECT = 'bg-gray-800 p-2 rounded max-w-48';

interface ShowDetailsProps {
  id: string;
  season: number;
  episode: number;
}

function ShowDetails({ id, season, episode }: ShowDetailsProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [show, setShow] = useState<MediaItem | null>(location.state?.media ?? null);
  const [similar, setSimilar] = useState<MediaItem[]>([]);
  const [loadedSeason, setLoadedSeason] = useState<SeasonDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isTheaterMode, setIsTheaterMode] = useState(false);

  useEffect(() => {
    getShow(id)
      .then(setShow)
      .catch((err) => {
        console.error(err);
        setError('Could not load this TV show');
      });
    getSimilarShows(id).then(setSimilar);
  }, [id]);

  useEffect(() => {
    let outdated = false;
    getSeason(id, season)
      .then((details) => {
        if (!outdated) setLoadedSeason(details);
      })
      .catch(console.error);
    return () => {
      outdated = true;
    };
  }, [id, season]);

  if (!show) return <DetailsStatus error={error} />;

  // Ignore the previous season's data while the next one loads
  const seasonDetails = loadedSeason?.season_number === season ? loadedSeason : null;
  const episodes = seasonDetails?.episodes ?? [];
  const currentEpisode = episodes.find((ep) => ep.episode_number === episode);
  const lastEpisode = episodes[episodes.length - 1]?.episode_number ?? 0;
  const seasonCount = show.number_of_seasons ?? 1;

  // The URL holds the season and episode, so changing them means navigating
  const goTo = (newSeason: number, newEpisode: number) =>
    navigate(`/tv/${id}/season/${newSeason}/episode/${newEpisode}`, {
      replace: true,
      state: location.state,
    });

  const goToPrevious = () => (episode > 1 ? goTo(season, episode - 1) : goTo(season - 1, 1));
  const goToNext = () => (episode < lastEpisode ? goTo(season, episode + 1) : goTo(season + 1, 1));

  const isFirst = episode <= 1 && season <= 1;
  const isLast = episode >= lastEpisode && season >= seasonCount;

  return (
    <>
      {!isTheaterMode && <NavBar />}

      <div className={`px-4 md:px-8 mx-auto ${isTheaterMode ? 'max-w-full' : 'max-w-7xl'}`}>
        <div
          className={`bg-black overflow-hidden shadow-lg mb-6 md:mb-8 ${isTheaterMode ? '' : 'rounded-xl'}`}
        >
          <iframe
            src={`https://player.videasy.net/tv/${id}/${season}/${episode}`}
            title={`${show.name} - Season ${season}, Episode ${episode}`}
            className="w-full aspect-video"
            allowFullScreen
          />

          <div className="bg-gray-900 p-3 md:p-4">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
              <div>
                <h3 className="text-lg md:text-xl font-bold">{show.name}</h3>
                <p className="text-gray-300 text-sm md:text-base">
                  Season {season} • Episode {episode}
                  {currentEpisode && `: ${currentEpisode.name}`}
                </p>
              </div>

              <div className="flex flex-wrap justify-center items-center gap-2">
                <button onClick={goToPrevious} disabled={isFirst} className={BUTTON}>
                  ← Prev
                </button>
                <button onClick={goToNext} disabled={!seasonDetails || isLast} className={BUTTON}>
                  Next →
                </button>
                <button
                  onClick={() => setIsTheaterMode(!isTheaterMode)}
                  className="px-3 md:px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
                >
                  {isTheaterMode ? '✕ Exit Theater' : '◼ Theater'}
                </button>
                <select
                  aria-label="Season"
                  value={season}
                  onChange={(e) => goTo(Number(e.target.value), 1)}
                  className={SELECT}
                >
                  {show.seasons?.map((s) => (
                    <option key={s.season_number} value={s.season_number}>
                      {s.season_number === 0 ? 'Specials' : `Season ${s.season_number}`} ({s.episode_count} eps)
                    </option>
                  )) ?? <option value={season}>Season {season}</option>}
                </select>
                <select
                  aria-label="Episode"
                  value={episode}
                  onChange={(e) => goTo(season, Number(e.target.value))}
                  className={SELECT}
                >
                  {episodes.length === 0 && <option value={episode}>Ep {episode}</option>}
                  {episodes.map((ep) => (
                    <option key={ep.episode_number} value={ep.episode_number}>
                      Ep {ep.episode_number}: {ep.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {currentEpisode?.overview && (
              <p className="mt-3 md:mt-4 p-3 bg-gray-800 rounded text-gray-300 text-sm md:text-base">
                {currentEpisode.overview}
              </p>
            )}
          </div>
        </div>

        {!isTheaterMode && (
          <>
            <MediaInfo
              media={show}
              facts={
                <>
                  {show.first_air_date && (
                    <span>📅 {new Date(show.first_air_date).toLocaleDateString()}</span>
                  )}
                  {!!show.number_of_seasons && (
                    <span>
                      {show.number_of_seasons} season{show.number_of_seasons > 1 && 's'}
                    </span>
                  )}
                </>
              }
            >
              {seasonDetails && (
                <div className="bg-gray-900 p-4 md:p-6 rounded-xl">
                  <h3 className="text-xl md:text-2xl font-semibold mb-3">{seasonDetails.name}</h3>
                  {seasonDetails.overview && (
                    <p className="text-gray-300 mb-3">{seasonDetails.overview}</p>
                  )}
                  <p className="text-gray-400">
                    {episodes.length} episodes
                    {seasonDetails.air_date && ` • Aired ${new Date(seasonDetails.air_date).getFullYear()}`}
                  </p>
                </div>
              )}
            </MediaInfo>

            <SimilarMedia title="Similar Shows" type="tv" items={similar} />
          </>
        )}
      </div>
    </>
  );
}

function toNumber(param: string | undefined) {
  const value = parseInt(param ?? '', 10);
  return Number.isNaN(value) ? 1 : value;
}

export default function TVShowDetailsPage() {
  const { id = '', season, episode } = useParams();
  // The key resets everything when moving from one show to another
  return <ShowDetails key={id} id={id} season={toNumber(season)} episode={toNumber(episode)} />;
}
