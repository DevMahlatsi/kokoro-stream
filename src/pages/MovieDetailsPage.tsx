import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import PageLayout from '../Layout/PageLayout';
import DetailsStatus from '../components/DetailsStatus';
import MediaInfo from '../components/MediaInfo';
import Player from '../components/Player';
import SimilarMedia from '../components/SimilarMedia';
import { getMovie, getSimilarMovies } from '../api/movie.api';
import { mediaTitle, mediaYear } from '../lib/media';
import { moviePlayerUrl } from '../lib/player';
import type { MediaItem } from '../types/movies';

const list = (items: string[] | undefined) => items?.slice(0, 3).join(', ');
const money = (amount: number | undefined) => (amount ? `$${amount.toLocaleString()}` : undefined);

function MovieDetails({ id }: { id: string }) {
  const location = useLocation();
  const [movie, setMovie] = useState<MediaItem | null>(location.state?.media ?? null);
  const [similar, setSimilar] = useState<MediaItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [theater, setTheater] = useState(false);

  useEffect(() => {
    getMovie(id)
      .then(setMovie)
      .catch((err) => {
        console.error(err);
        setError('We could not load this movie.');
      });
    getSimilarMovies(id).then(setSimilar);
  }, [id]);

  if (!movie) return <DetailsStatus error={error} />;

  const title = mediaTitle(movie);
  const length = !!movie.runtime && `${movie.runtime} min`;
  const facts = [
    { label: 'Status', value: movie.status },
    { label: 'Languages', value: list(movie.spoken_languages?.map((language) => language.english_name)) },
    { label: 'Made by', value: list(movie.production_companies?.map((company) => company.name)) },
    { label: 'Budget', value: money(movie.budget) },
    { label: 'Box office', value: money(movie.revenue) },
  ].filter((fact) => fact.value);

  return (
    <PageLayout title={title} theater={theater}>
      <div className={theater ? '' : 'gutter pt-2 pb-8'}>
        <Player
          src={moviePlayerUrl(id)}
          title={title}
          subtitle={[mediaYear(movie), length].filter(Boolean).join(' · ')}
          theater={theater}
          onToggleTheater={() => setTheater(!theater)}
        />
      </div>

      {!theater && (
        <>
          <MediaInfo media={movie} summary={[mediaYear(movie), length]}>
            <dl className="mt-8 grid max-w-[62ch] gap-x-10 gap-y-5 sm:grid-cols-2">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[15px]">{fact.label}</dt>
                  <dd className="font-bold">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </MediaInfo>
          <SimilarMedia type="movie" items={similar} />
        </>
      )}
    </PageLayout>
  );
}

export default function MovieDetailsPage() {
  const { id = '' } = useParams();
  // The key resets everything when moving from one movie to another
  return <MovieDetails key={id} id={id} />;
}
