import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageLayout from '../Layout/PageLayout';
import MediaGrid from '../components/MediaGrid';
import SearchForm from '../components/SearchForm';
import { fetchSearchResults } from '../api/search.api';
import type { MediaItem } from '../types/movies';

function SearchResults({ query }: { query: string }) {
  const [results, setResults] = useState<MediaItem[] | null>(null);

  useEffect(() => {
    fetchSearchResults(query).then(setResults);
  }, [query]);

  if (results === null) return <p role="status">Searching...</p>;
  if (results.length === 0) return <p>Nothing found. Check the spelling or try a shorter title.</p>;
  return <MediaGrid items={results} />;
}

export default function Search() {
  const [params] = useSearchParams();
  const query = params.get('q')?.trim() ?? '';

  return (
    <PageLayout title={query ? `Search: ${query}` : 'Search'}>
      <div className="gutter min-h-[70svh] pt-6 pb-16">
        <div className="mb-8 md:hidden">
          <SearchForm />
        </div>
        <h1 className="mb-8 text-[clamp(32px,5vw,64px)] leading-none wrap-break-word">
          {query ? `Results for “${query}”` : 'Find something to watch'}
        </h1>
        {/* The key starts each new search from its loading state */}
        {query ? <SearchResults key={query} query={query} /> : <p>Search for a movie or TV show by its title.</p>}
      </div>
    </PageLayout>
  );
}
