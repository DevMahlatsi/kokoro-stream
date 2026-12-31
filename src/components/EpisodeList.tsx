import { useEffect, useRef } from 'react';
import { imageUrl } from '../lib/media';
import type { Episode } from '../types/movies';

interface EpisodeListProps {
  episodes: Episode[];
  current: number;
  onPick: (episode: number) => void;
}

export default function EpisodeList({ episodes, current, onPick }: EpisodeListProps) {
  const list = useRef<HTMLOListElement>(null);

  // Keep the current episode in view, scrolling only the list and not the page
  useEffect(() => {
    const active = list.current?.querySelector<HTMLElement>('[aria-current]');
    if (list.current && active) {
      list.current.scrollTop = active.offsetTop - list.current.clientHeight / 2 + active.offsetHeight / 2;
    }
  }, [episodes, current]);

  return (
    <ol ref={list} className="relative flex max-h-[430px] min-h-0 flex-col gap-2 overflow-y-auto lg:max-h-none lg:flex-1">
      {episodes.map((episode) => {
        const active = episode.episode_number === current;
        return (
          <li key={episode.episode_number}>
            <button
              type="button"
              aria-current={active || undefined}
              onClick={() => onPick(episode.episode_number)}
              className={`flex w-full items-center gap-4 rounded-md p-2.5 text-left -outline-offset-3! ${
                active ? 'bg-stamp text-ink focus-visible:outline-ink' : 'bg-coal hover:bg-smoke'
              }`}
            >
              {episode.still_path ? (
                <img
                  src={imageUrl(episode.still_path, 'w300')}
                  alt=""
                  loading="lazy"
                  className="aspect-video w-32 flex-none rounded-sm object-cover"
                />
              ) : (
                <span className="aspect-video w-32 flex-none rounded-sm bg-smoke" />
              )}
              <span className="min-w-0">
                <span className="line-clamp-2 leading-snug font-bold">
                  {episode.episode_number}. {episode.name}
                </span>
                {!!episode.runtime && <span className="text-[15px]">{episode.runtime} min</span>}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
