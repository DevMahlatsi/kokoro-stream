import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <h1 className="text-7xl font-bold text-purple-400 mb-10">
      <Link to="/">KOKORO</Link>
    </h1>
  );
}
