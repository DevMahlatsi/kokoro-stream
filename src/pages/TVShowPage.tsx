import PageLayout from '../Layout/PageLayout';
import Hero from '../components/Hero';
import MediaRow from '../components/MediaRow';
import { getAiringToday, getOnAir, getPopularTV, getTopRatedTV } from '../api/tvshow.api';

export default function TVShowPage() {
  return (
    <PageLayout title="TV shows" overlayHeader>
      <Hero type="tv" label="Popular show" fetchItems={getPopularTV} />
      <MediaRow title="Popular" type="tv" fetchItems={getPopularTV} />
      <MediaRow title="On today" type="tv" fetchItems={getAiringToday} />
      <MediaRow title="On this week" type="tv" fetchItems={getOnAir} />
      <MediaRow title="Top rated" type="tv" fetchItems={getTopRatedTV} />
    </PageLayout>
  );
}
