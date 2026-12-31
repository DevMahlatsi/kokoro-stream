import type { FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function SearchForm() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const currentQuery = params.get('q') ?? '';

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = String(new FormData(e.currentTarget).get('q')).trim();
    if (query) navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <form role="search" onSubmit={handleSubmit} className="flex items-center gap-2.5 rounded-md bg-smoke/90 px-4">
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" className="flex-none">
        <circle cx="8.5" cy="8.5" r="5.5" />
        <path d="M13 13l5 5" />
      </svg>
      <input
        key={currentQuery} // refill the box when the search in the URL changes
        name="q"
        type="search"
        defaultValue={currentQuery}
        aria-label="Search movies and shows"
        placeholder="Search movies and shows"
        className="h-12 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-bone/80"
      />
    </form>
  );
}
