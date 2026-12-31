import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import NavBar from '../Layout/Navbar';
import MediaCard from '../components/MediaCard';
import MediaGrid from '../components/MediaGrid';
import { fetchSearchResults } from '../api/search.api';
import type { MediaItem } from '../types/movies';

export default function Search() {
  const query: string = useLocation().state?.query ?? '';
  const [results, setResults] = useState<MediaItem[] | null>(null);

  useEffect(() => {
    setResults(null);
    fetchSearchResults(query).then(setResults);
  }, [query]);

  return (
    <>
      <NavBar />
      {results === null ? (
        <p>Loading search results...</p>
      ) : results.length === 0 ? (
        <p className="py-10">No results found for "{query}"</p>
      ) : (
        <MediaGrid>
          {results.map((item) => (
            <MediaCard
              key={`${item.media_type}-${item.id}`}
              item={item}
              type={item.media_type === 'movie' ? 'movie' : 'tv'}
            />
          ))}
        </MediaGrid>
      )}
    </>
  );
}
