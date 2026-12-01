import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// New page: start at the top. A link with a #section: land on it, waiting a moment for a lazy page to render it.
export default function RouteScroll() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    let frame, tries = 0;
    const go = () => {
      if (!hash) { window.scrollTo({ top: 0, behavior: 'instant' }); return; }
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView();
      else if (tries++ < 60) frame = requestAnimationFrame(go);
    };
    frame = requestAnimationFrame(go);
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);
  return null;
}
