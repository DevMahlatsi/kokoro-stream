import type { ReactNode } from 'react';

export default function MediaGrid({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-2 justify-center">{children}</div>;
}
