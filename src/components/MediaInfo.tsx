import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { mediaScore, mediaTitle } from '../lib/media';
import type { MediaItem } from '../types/movies';
import Poster from './Poster';

interface MediaInfoProps {
  media: MediaItem;
  summary: (string | false | null | undefined)[]; // year, length and so on
  children?: ReactNode;
}

// The light "about this title" section, shared by both details pages
export default function MediaInfo({ media, summary, children }: MediaInfoProps) {
  const section = useRef<HTMLElement>(null);
  const { hash } = useLocation();
  const score = mediaScore(media);
  const genres = media.genres?.slice(0, 4).map((genre) => genre.name).join(', ');

  // The banner's Details button links here
  useEffect(() => {
    if (hash === '#details') section.current?.scrollIntoView();
  }, [hash]);

  return (
    <section ref={section} id="details" className="gutter scroll-mt-20 bg-bone py-12 text-ink md:py-16">
      <div className="flex flex-col gap-8 md:flex-row md:gap-14">
        <div className="w-44 flex-none md:w-60">
          <Poster item={media} size="w500" />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-[clamp(36px,5.6vw,80px)] leading-none wrap-break-word">{mediaTitle(media)}</h1>
          {media.tagline && <p className="mt-4 text-xl font-medium">{media.tagline}</p>}
          <p className="mt-4 text-lg font-bold">{[...summary, genres].filter(Boolean).join(' · ')}</p>
          {media.overview && <p className="mt-4 max-w-[62ch] text-lg leading-relaxed">{media.overview}</p>}
          {children}
        </div>
        {score && (
          <div className="flex-none self-start rounded-md bg-stamp px-6 py-5">
            <p className="font-display text-6xl leading-none">{score}</p>
            <p className="mt-1 font-bold">out of 10 on TMDB</p>
          </div>
        )}
      </div>
    </section>
  );
}
