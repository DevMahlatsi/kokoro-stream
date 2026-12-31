import { Link } from 'react-router-dom';
import NavBar from '../Layout/Navbar';

// Shown by the details pages until there is something to display
export default function DetailsStatus({ error }: { error: string | null }) {
  return (
    <>
      <NavBar />
      {error ? (
        <div className="p-8">
          <h2 className="text-2xl font-bold text-red-600 mb-6">{error}</h2>
          <Link to="/" className="px-6 py-2 bg-blue-600 rounded hover:bg-blue-700">
            Return to Home
          </Link>
        </div>
      ) : (
        <p className="text-xl p-8">Loading...</p>
      )}
    </>
  );
}
