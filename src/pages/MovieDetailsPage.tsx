import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import NavBar from '../Layout/Navbar';
import DetailsStatus from '../components/DetailsStatus';
import MediaInfo from '../components/MediaInfo';
import SimilarMedia from '../components/SimilarMedia';
import { getMovie, getSimilarMovies } from '../api/movie.api';
import type { MediaItem } from '../types/movies';

function TagPanel({ title, tags }: { title: string; tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <div className="bg-gray-900 p-4 rounded-xl">
      <h4 className="text-lg font-semibold mb-3">{title}</h4>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="px-3 py-1 bg-gray-800 text-gray-300 rounded text-sm">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <p className="text-gray-300">
      <span className="text-gray-400">{label}:</span> {value}
    </p>
  );
}

function MovieDetails({ id }: { id: string }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<MediaItem | null>(location.state?.media ?? null);
  const [similar, setSimilar] = useState<MediaItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [playerLoading, setPlayerLoading] = useState(true);

  useEffect(() => {
    getMovie(id)
      .then(setMovie)
      .catch((err) => {
        console.error(err);
        setError('Could not load this movie');
      });
    getSimilarMovies(id).then(setSimilar);
  }, [id]);

  if (!movie) return <DetailsStatus error={error} />;

  return (
    <>
      <NavBar />
      <div className="px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-black rounded-xl overflow-hidden shadow-lg mb-6 md:mb-8">
          <div className="aspect-video w-full relative">
            {playerLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                Loading player...
              </div>
            )}
            <iframe
              src={`https://player.videasy.net/movie/${id}`}
              title={movie.title}
              className="w-full h-full"
              allow="encrypted-media"
              allowFullScreen
              onLoad={() => setPlayerLoading(false)}
            />
          </div>

          <div className="bg-gray-900 p-3 md:p-4 flex flex-col md:flex-row justify-between items-center gap-3">
            <h3 className="text-lg md:text-xl font-bold">{movie.title}</h3>
            <div className="flex gap-3">
              <button
                onClick={() => navigate(-1)}
                className="px-3 py-2 bg-gray-800 rounded hover:bg-gray-700"
              >
                ← Back
              </button>
              <button
                onClick={() => window.location.reload()}
                className="px-3 py-2 bg-blue-600 rounded hover:bg-blue-700"
              >
                ↻ Reload Player
              </button>
            </div>
          </div>
        </div>

        <MediaInfo
          media={movie}
          facts={
            <>
              {movie.release_date && <span>📅 {new Date(movie.release_date).toLocaleDateString()}</span>}
              {!!movie.runtime && <span>⏱️ {movie.runtime} minutes</span>}
            </>
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <TagPanel
              title="Production Companies"
              tags={movie.production_companies?.slice(0, 3).map((company) => company.name) ?? []}
            />
            <TagPanel
              title="Languages"
              tags={movie.spoken_languages?.slice(0, 3).map((language) => language.english_name) ?? []}
            />
          </div>
          <div className="flex flex-wrap gap-4">
            {movie.status && <Fact label="Status" value={movie.status} />}
            {!!movie.budget && <Fact label="Budget" value={`$${movie.budget.toLocaleString()}`} />}
            {!!movie.revenue && <Fact label="Revenue" value={`$${movie.revenue.toLocaleString()}`} />}
          </div>
        </MediaInfo>

        <SimilarMedia title="Similar Movies" type="movie" items={similar} />
      </div>
    </>
  );
}

export default function MovieDetailsPage() {
  const { id = '' } = useParams();
  // The key resets everything when moving from one movie to another
  return <MovieDetails key={id} id={id} />;
}
