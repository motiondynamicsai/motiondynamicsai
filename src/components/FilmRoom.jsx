import { useEffect, useRef } from 'react';

const MEDIA = '/media/squash/';

// The coach platform's film room: one clip of the screen recording loops in a plain window.
export default function FilmRoom() {
  const root = useRef(null);
  const video = useRef(null);
  useEffect(() => {
    const el = root.current, v = video.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData; // the poster alone: no motion, no megabytes
    const near = new IntersectionObserver(([entry]) => { // fetch the recording only as the section comes up
      if (!entry.isIntersecting) return;
      near.disconnect();
      if (!still) { v.muted = true; v.src = `${MEDIA}film-room-clip.mp4`; }
    }, { rootMargin: '600px 0px' });
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { if (v.src) v.play().catch(() => {}); } // a refused autoplay leaves the poster
      else v.pause();
    }, { threshold: 0.2 });
    near.observe(el); seen.observe(el);
    return () => { near.disconnect(); seen.disconnect(); v.pause(); };
  }, []);

  return <figure className="sq-film" ref={root} role="img" aria-label="The film room: a coach filters a match to one player's unforced errors and plays each clip back to back">
    <div className="sq-film-win">
      <div className="sq-film-bar" aria-hidden="true"><i /><i /><i /><span>Film room</span></div>
      <video ref={video} poster={`${MEDIA}film-room-clip-poster.webp`} width="1280" height="620" loop playsInline autoPlay preload="none" disablePictureInPicture aria-hidden="true" tabIndex={-1} />
    </div>
  </figure>;
}
