import PageLayout from '../Layout/PageLayout';
import Hero from '../components/Hero';
import MediaRow from '../components/MediaRow';
import OnTvThisWeek from '../components/OnTvThisWeek';
import TopShows from '../components/TopShows';
import { getNowPlaying } from '../api/movie.api';

export default function Home() {
  return (
    <PageLayout overlayHeader>
      <Hero type="movie" label="In cinemas now" fetchItems={getNowPlaying} />
      <MediaRow
        title="In cinemas now"
        type="movie"
        fetchItems={getNowPlaying}
        more={{ label: 'All movies', to: '/movies' }}
      />
      <TopShows />
      <OnTvThisWeek />
    </PageLayout>
  );
}
