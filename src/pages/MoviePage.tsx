import PageLayout from '../Layout/PageLayout';
import Hero from '../components/Hero';
import MediaRow from '../components/MediaRow';
import { getNowPlaying, getPopularMovies, getTopRatedMovies, getUpcomingMovies } from '../api/movie.api';

export default function MoviePage() {
  return (
    <PageLayout title="Movies" overlayHeader>
      <Hero type="movie" label="Popular movie" fetchItems={getPopularMovies} />
      <MediaRow title="Popular" type="movie" fetchItems={getPopularMovies} />
      <MediaRow title="In cinemas now" type="movie" fetchItems={getNowPlaying} />
      <MediaRow title="Top rated" type="movie" fetchItems={getTopRatedMovies} />
      <MediaRow title="Coming soon" type="movie" fetchItems={getUpcomingMovies} />
    </PageLayout>
  );
}
