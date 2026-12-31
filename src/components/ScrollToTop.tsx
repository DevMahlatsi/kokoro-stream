import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Opening a new page starts at the top. Changing episode replaces the URL
// rather than pushing a new one, so it keeps its scroll position.
export default function ScrollToTop() {
  const { key, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === 'PUSH' && !hash) window.scrollTo(0, 0);
  }, [key, hash, navigationType]);

  return null;
}
