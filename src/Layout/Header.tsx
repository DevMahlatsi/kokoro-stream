import { NavLink, Link } from 'react-router-dom';
import SearchForm from '../components/SearchForm';

const navLink = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2.5 hover:text-stamp ${isActive ? 'text-stamp' : ''}`;

// overlay: sits on top of the page's banner instead of above the content
export default function Header({ overlay }: { overlay: boolean }) {
  return (
    <header
      className={`gutter top-0 z-20 flex items-center gap-9 py-4 md:py-5 ${
        overlay ? 'absolute inset-x-0' : 'sticky bg-ink'
      }`}
    >
      <Link to="/" className="flex items-center gap-3 font-display text-2xl leading-none hover:text-stamp">
        <span
          aria-hidden="true"
          className="grid size-11 place-items-center rounded-md bg-stamp font-sans text-3xl leading-none font-black text-ink"
        >
          心
        </span>
        Kokoro
      </Link>
      <nav aria-label="Main" className="hidden gap-2 font-bold md:flex">
        <NavLink to="/movies" className={navLink}>
          Movies
        </NavLink>
        <NavLink to="/shows" className={navLink}>
          TV shows
        </NavLink>
      </nav>
      <div className="ml-auto hidden w-80 md:block">
        <SearchForm />
      </div>
    </header>
  );
}
