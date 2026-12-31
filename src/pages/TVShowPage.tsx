import NavBar from '../Layout/Navbar';
import MediaSection from '../components/MediaSection';
import { getAiringToday, getOnAir, getPopularTV, getTopRatedTV } from '../api/tvshow.api';

export default function TVShowPage() {
  return (
    <>
      <NavBar />
      <MediaSection title="TV Shows Airing Today" type="tv" fetchItems={getAiringToday} />
      <MediaSection title="TV Shows On Air" type="tv" fetchItems={getOnAir} />
      <MediaSection title="Popular TV Shows" type="tv" fetchItems={getPopularTV} />
      <MediaSection title="Top Rated TV Shows" type="tv" fetchItems={getTopRatedTV} />
    </>
  );
}
