import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../Layout/Navbar";
import MovieLayout from "../Layout/MovieLayout";
import { ShowCard } from "../components/ShowCard";
import { getAiringToday, getOnAir, getPopularTV, getTopRatedTV } from "../api/tvshow.api";
import type { MediaItem } from "../types/movies";

const SECTIONS = [
  { title: "TV Shows Airing Today", fetchShows: getAiringToday },
  { title: "TV Shows On Air", fetchShows: getOnAir },
  { title: "Popular TV Shows", fetchShows: getPopularTV },
  { title: "Top Rated TV Shows", fetchShows: getTopRatedTV },
];

interface ShowSectionProps {
  title: string;
  fetchShows: () => Promise<MediaItem[]>;
}

function ShowSection({ title, fetchShows }: ShowSectionProps) {
  const navigate = useNavigate();
  const [shows, setShows] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // fetchShows handles its own errors and returns [] on failure
    fetchShows().then((results) => {
      setShows(results);
      setLoading(false);
    });
  }, [fetchShows]);

  const handleShowClick = (show: MediaItem) => {
    navigate(`/tv/${show.id}/season/1/episode/1`, { state: { show } });
  };

  return (
    <>
      <p className="text-purple-500 text-left text-3xl p-2 mt-4">{title}</p>
      <section className="for-the-tv-shows">
        {loading ? (
          <p>Loading TV shows...</p>
        ) : shows.length === 0 ? (
          <p>No TV shows available</p>
        ) : (
          <MovieLayout>
            {shows.map((show) => (
              <ShowCard key={show.id} show={show} onClick={handleShowClick} />
            ))}
          </MovieLayout>
        )}
      </section>
    </>
  );
}

export default function TVShowPage() {
  return (
    <>
      <NavBar />
      {SECTIONS.map((section) => (
        <ShowSection key={section.title} {...section} />
      ))}
    </>
  );
}
