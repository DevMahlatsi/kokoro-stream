import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from '../Layout/Navbar';
import MediaSection from '../components/MediaSection';
import { getNowPlaying } from '../api/movie.api';
import { getAiringToday } from '../api/tvshow.api';

export default function Home() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate('/search', { state: { query: query.trim() } });
    }
  };

  return (
    <>
      <NavBar />
      <main>
        <form onSubmit={handleSearch} className="flex justify-center text-2xl text-purple-400 mb-16">
          <input
            value={query}
            type="search"
            aria-label="Search movies and TV shows"
            className="border border-purple-400 w-60 h-13 px-3 transition placeholder-purple-400 hover:border-purple-800 outline-none rounded-l-lg"
            placeholder="Search..."
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            className="border h-13 px-3 hover:cursor-pointer hover:border-purple-500 hover:text-purple-500 transition rounded-r-lg"
          >
            Search
          </button>
        </form>

        <MediaSection title="Movies Now Playing" type="movie" fetchItems={getNowPlaying} />
        <MediaSection title="TV Shows Airing Today" type="tv" fetchItems={getAiringToday} />
      </main>
    </>
  );
}
