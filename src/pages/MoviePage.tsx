import NavBar from '../Layout/Navbar';
import MediaSection from '../components/MediaSection';
import { getNowPlaying, getPopularMovies, getTopRatedMovies, getUpcomingMovies } from '../api/movie.api';

export default function MoviePage() {
  return (
    <>
      <NavBar />
      <MediaSection title="Movies Now Playing" type="movie" fetchItems={getNowPlaying} />
      <MediaSection title="Top Rated Movies" type="movie" fetchItems={getTopRatedMovies} />
      <MediaSection title="Popular Movies" type="movie" fetchItems={getPopularMovies} />
      <MediaSection title="Upcoming Movies" type="movie" fetchItems={getUpcomingMovies} />
    </>
  );
}
