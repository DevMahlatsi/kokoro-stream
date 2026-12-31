import { Link } from 'react-router-dom';

const MENU_ITEMS = [
  { name: 'Home', path: '/' },
  { name: 'Movies', path: '/movies' },
  { name: 'TV Shows', path: '/shows' },
];

export default function Menu() {
  return (
    <ul className="flex justify-center gap-1 p-3 text-purple-400">
      {MENU_ITEMS.map((item) => (
        <li key={item.path}>
          <Link to={item.path} className="px-3 hover:text-purple-700 hover:underline">
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
