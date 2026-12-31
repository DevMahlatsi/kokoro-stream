import type { ReactNode } from 'react';
import BottomNav from './BottomNav';
import Header from './Header';

interface PageLayoutProps {
  title?: string;
  overlayHeader?: boolean;
  theater?: boolean; // hides everything except the page itself
  children: ReactNode;
}

export default function PageLayout({ title, overlayHeader = false, theater = false, children }: PageLayoutProps) {
  return (
    <div className={theater ? '' : 'pb-16 md:pb-0'}>
      <title>{title ? `${title} | Kokoro` : 'Kokoro'}</title>
      {!theater && <Header overlay={overlayHeader} />}
      <main>{children}</main>
      {!theater && (
        <footer className="gutter flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-smoke py-7 text-[15px] text-ash">
          <p>Kokoro, a personal project</p>
          <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
        </footer>
      )}
      {!theater && <BottomNav />}
    </div>
  );
}
