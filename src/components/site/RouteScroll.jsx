import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// New page: start at the top. A link with a #section: land on it, waiting a moment for a lazy page to render it,
// then land again once fonts and images have loaded (they shift the page) unless the visitor has scrolled since.
export default function RouteScroll() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    let frame, tries = 0, moved = false;
    const stop = () => { moved = true; };
    const land = () => {
      const target = hash && document.getElementById(hash.slice(1));
      if (target && !moved) target.scrollIntoView();
      return Boolean(target);
    };
    const go = () => {
      if (!hash) { window.scrollTo({ top: 0, behavior: 'instant' }); return; }
      if (!land() && tries++ < 60) frame = requestAnimationFrame(go);
    };
    frame = requestAnimationFrame(go);
    if (!hash) return () => cancelAnimationFrame(frame);
    const settle = () => requestAnimationFrame(land);
    const events = ['wheel', 'touchstart', 'keydown'];
    events.forEach((name) => window.addEventListener(name, stop, { passive: true, once: true }));
    window.addEventListener('load', settle);
    document.fonts?.ready.then(settle);
    const late = setTimeout(settle, 1200);
    return () => {
      cancelAnimationFrame(frame); clearTimeout(late);
      window.removeEventListener('load', settle);
      events.forEach((name) => window.removeEventListener(name, stop));
    };
  }, [pathname, hash, key]);
  return null;
}
