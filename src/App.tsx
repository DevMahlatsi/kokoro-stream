import { BrowserRouter, Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';

import PageLayout from './Layout/PageLayout';
import Message from './components/Message';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import MovieDetailsPage from './pages/MovieDetailsPage';
import MoviePage from './pages/MoviePage';
import Search from './pages/Search';
import TVShowDetailsPage from './pages/TVShowDetailsPage';
import TVShowPage from './pages/TVShowPage';

// <Navigate> does not fill in route params, so build the URL here
function FirstEpisodeRedirect() {
  const { id } = useParams();
  const location = useLocation();
  return <Navigate to={`/tv/${id}/season/1/episode/1`} state={location.state} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<MoviePage />} />
        <Route path="/movie/:id" element={<MovieDetailsPage />} />
        <Route path="/shows" element={<TVShowPage />} />
        <Route path="/tv/:id" element={<FirstEpisodeRedirect />} />
        <Route path="/tv/:id/season/:season/episode/:episode" element={<TVShowDetailsPage />} />
        <Route path="/search" element={<Search />} />
        <Route
          path="*"
          element={
            <PageLayout title="Page not found">
              <Message title="404, chief" text="The page was not found." />
            </PageLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
