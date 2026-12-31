import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import PageLayout from '../Layout/PageLayout';
import DetailsStatus from '../components/DetailsStatus';
import EpisodeList from '../components/EpisodeList';
import MediaInfo from '../components/MediaInfo';
import Player from '../components/Player';
import SimilarMedia from '../components/SimilarMedia';
import { getSeason, getShow, getSimilarShows } from '../api/tvshow.api';
import { mediaTitle, mediaYear } from '../lib/media';
import { episodePlayerUrl } from '../lib/player';
import { button } from '../lib/styles';
import type { Episode, MediaItem, SeasonDetails } from '../types/movies';

const NO_EPISODES: Episode[] = [];

interface ShowDetailsProps {
  id: string;
  season: number;
  episode: number;
}

function ShowDetails({ id, season, episode }: ShowDetailsProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [show, setShow] = useState<MediaItem | null>(location.state?.media ?? null);
  const [similar, setSimilar] = useState<MediaItem[] | null>(null);
  const [loadedSeason, setLoadedSeason] = useState<SeasonDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [theater, setTheater] = useState(false);

  useEffect(() => {
    getShow(id)
      .then(setShow)
      .catch((err) => {
        console.error(err);
        setError('We could not load this TV show.');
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
  const episodes = seasonDetails?.episodes ?? NO_EPISODES;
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

  const title = mediaTitle(show);
  const seasonsText = !!show.number_of_seasons && `${show.number_of_seasons} season${show.number_of_seasons > 1 ? 's' : ''}`;

  return (
    <PageLayout title={title} theater={theater}>
      <div className={theater ? '' : 'gutter grid gap-x-7 gap-y-4 pt-2 pb-8 lg:grid-cols-[minmax(0,1fr)_360px]'}>
        <div className="min-w-0">
          <Player
            src={episodePlayerUrl(id, season, episode)}
            title={currentEpisode?.name ?? title}
            subtitle={`${season === 0 ? 'Specials' : `Season ${season}`}, episode ${episode}`}
            theater={theater}
            onToggleTheater={() => setTheater(!theater)}
          >
            <button type="button" onClick={goToPrevious} disabled={isFirst} className={button.dark}>
              Previous
            </button>
            <button type="button" onClick={goToNext} disabled={!seasonDetails || isLast} className={button.dark}>
              Next
            </button>
          </Player>
          {!theater && currentEpisode?.overview && <p className="max-w-[70ch] text-bone/85">{currentEpisode.overview}</p>}
        </div>

        {!theater && (
          // On large screens the list fills the height of the player and scrolls inside it
          <aside className="relative min-w-0">
            <div className="flex flex-col lg:absolute lg:inset-0 lg:min-h-0">
              <div className="mb-3.5 flex items-center justify-between gap-4">
                <h2 className="text-2xl">Episodes</h2>
                <select
                  aria-label="Season"
                  value={season}
                  onChange={(e) => goTo(Number(e.target.value), 1)}
                  className="h-12 min-w-0 rounded-md bg-smoke px-3.5 font-bold"
                >
                  {show.seasons?.map((s) => (
                    <option key={s.season_number} value={s.season_number}>
                      {s.season_number === 0 ? 'Specials' : `Season ${s.season_number}`}
                    </option>
                  )) ?? <option value={season}>Season {season}</option>}
                </select>
              </div>
              <EpisodeList episodes={episodes} current={episode} onPick={(picked) => goTo(season, picked)} />
            </div>
          </aside>
        )}
      </div>

      {!theater && (
        <>
          <MediaInfo media={show} summary={[mediaYear(show), seasonsText]} />
          <SimilarMedia type="tv" items={similar} />
        </>
      )}
    </PageLayout>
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
