// Shared motion helpers: the once-only rise for sections, and a muted loop that only plays while on screen.
import { useEffect, useRef } from 'react';

const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const savesData = () => Boolean(navigator.connection?.saveData);

// Anything marked data-rv rises into place the first time it scrolls into view. Siblings stagger by 90 ms.
export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || !('IntersectionObserver' in window)) return undefined;
    const items = [...root.querySelectorAll('[data-rv]')];
    if (prefersStill() || window.location.hash) { items.forEach((el) => el.classList.add('in')); return undefined; } // arriving on a #section: show it as is
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((el) => {
      const order = [...el.parentElement.children].filter((child) => child.hasAttribute('data-rv')).indexOf(el);
      el.style.setProperty('--d', `${Math.min(order, 5) * 90}ms`);
      el.classList.add('rv');
      io.observe(el);
    });
    return () => { io.disconnect(); items.forEach((el) => el.classList.remove('rv', 'in')); };
  }, []);
  return ref;
}

// Muted loop: the file is fetched as it nears the screen and plays whenever it is visible, including the
// moment it mounts already on screen (e.g. when a sport is picked). Reduced motion or Save-Data keeps the poster.
export function LoopVideo({ src, poster, label, className, fit }) {
  const video = useRef(null);
  useEffect(() => {
    const el = video.current;
    if (!el || prefersStill() || savesData()) return undefined;
    let visible = false;
    const sync = () => {
      if (visible && el.src && !document.hidden) el.play().catch(() => {}); // a refused autoplay leaves the poster
      else el.pause();
    };
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || el.src) return;
      el.src = src;
      near.disconnect();
      sync();
    }, { rootMargin: '600px 0px' });
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: 0.2 });
    near.observe(el); seen.observe(el);
    document.addEventListener('visibilitychange', sync);
    return () => { near.disconnect(); seen.disconnect(); document.removeEventListener('visibilitychange', sync); el.pause(); };
  }, [src]);
  return <video ref={video} className={className} poster={poster} muted loop playsInline preload="none" disablePictureInPicture
    aria-label={label} role={label ? 'img' : undefined} aria-hidden={label ? undefined : true} style={fit ? { objectFit: fit } : undefined} />;
}

export function Corners() {
  return <span className="corners" aria-hidden="true"><i /><i /><i /><i /></span>;
}

// The film panel's corners close in on the footage once it is on screen, like a tracking box locking on.
export function useLock() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (prefersStill() || !('IntersectionObserver' in window)) { el.classList.add('lock'); return undefined; }
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { el.classList.add('lock'); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

export function usePageMeta(title, description) {
  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]');
    const before = { title: document.title, description: meta?.getAttribute('content') };
    document.title = title;
    if (description) meta?.setAttribute('content', description);
    return () => { document.title = before.title; if (before.description) meta?.setAttribute('content', before.description); };
  }, [title, description]);
}
