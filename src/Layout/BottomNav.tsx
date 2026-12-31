import { NavLink } from 'react-router-dom';

const LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Movies', path: '/movies' },
  { name: 'Shows', path: '/shows' },
  { name: 'Search', path: '/search' },
];

// Phones only; larger screens use the links in the header
export default function BottomNav() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 bg-bone pb-[env(safe-area-inset-bottom)] text-base font-bold text-ink md:hidden"
    >
      {LINKS.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          className={({ isActive }) => `grid h-16 place-items-center ${isActive ? 'bg-stamp' : ''}`}
        >
          {link.name}
        </NavLink>
      ))}
    </nav>
  );
}
