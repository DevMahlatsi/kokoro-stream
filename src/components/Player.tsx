import { useState } from 'react';
import type { ReactNode } from 'react';
import { button } from '../lib/styles';

interface PlayerProps {
  src: string;
  title: string;
  subtitle: string;
  theater: boolean;
  onToggleTheater: () => void;
  children?: ReactNode; // extra controls
}

export default function Player({ src, title, subtitle, theater, onToggleTheater, children }: PlayerProps) {
  const [reloads, setReloads] = useState(0);

  return (
    <div>
      <iframe
        key={reloads} // a new key loads the player again
        src={src}
        title={`${title}, ${subtitle}`}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        className={`block aspect-video w-full bg-black ${theater ? 'max-h-[calc(100svh-6.5rem)]' : 'max-h-[76svh] rounded-md'}`}
      />
      <div className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-5 ${theater ? 'gutter' : ''}`}>
        <div className="min-w-0">
          <p className="font-display text-xl leading-tight md:text-2xl">{title}</p>
          <p className="text-ash">{subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {children}
          <button type="button" onClick={() => setReloads(reloads + 1)} className={button.dark}>
            Reload
          </button>
          <button type="button" onClick={onToggleTheater} className={button.light}>
            {theater ? 'Exit theater' : 'Theater mode'}
          </button>
        </div>
      </div>
    </div>
  );
}
