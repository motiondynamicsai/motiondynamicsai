// The opening demonstration in three beats: the rally, the tracking, the replay. Each clip plays to its end,
// the tab underneath fills with it, then the next beat starts. The first poster is the page's largest paint;
// the video is only fetched after the page has loaded. Reduced motion or Save-Data: posters, and Play on request.
import { useCallback, useEffect, useRef, useState } from 'react';
import { FiPlay } from 'react-icons/fi';
import { Corners, useLock } from '../site/media';

// One rally, three ways: Coll's dive against Crouin at the US Open 2026.
const BEATS = [
  {
    id: 'rally', label: 'The rally', tag: 'US Open 2026 · As filmed',
    src: '/media/home/beat-rally.mp4', poster: '/media/home/beat-rally-poster.webp',
    caption: 'The rally as filmed: Crouin v Coll at the US Open 2026, ending in Coll’s dive.',
  },
  {
    id: 'tracking', label: 'The tracking', tag: 'Players · pose · ball',
    src: '/media/home/beat-tracking.mp4', poster: '/media/home/beat-tracking-poster.webp',
    caption: 'The same rally with both players tracked, their body positions drawn and the ball’s path traced.',
  },
  {
    id: 'replay', label: 'The replay', tag: '3D reconstruction',
    src: '/media/home/beat-replay.mp4', poster: '/media/home/beat-replay-poster.webp',
    caption: 'Coll’s dive rebuilt in 3D and replayed from angles no camera had.',
  },
];

const canAutoplay = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData;

export default function DemoBeats() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [auto] = useState(canAutoplay);
  const [ready, setReady] = useState(false); // the page has loaded, so the clip will not compete with first paint
  const video = useRef(null);
  const fills = useRef([]);
  const tabs = useRef([]);
  const visible = useRef(true);
  const film = useLock();
  const beat = BEATS[index];

  useEffect(() => {
    if (document.readyState === 'complete') { setReady(true); return undefined; }
    const onLoad = () => setReady(true);
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  // load and play the current beat once allowed; pause off screen
  useEffect(() => {
    const el = video.current;
    if (!el || !ready || !auto) return;
    el.src = beat.src;
    if (visible.current) el.play().catch(() => {}); // a refused autoplay leaves the poster
  }, [beat.src, ready, auto]);

  useEffect(() => {
    const el = video.current;
    const root = film.current;
    if (!el || !root) return undefined;
    const io = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      if (!el.src) return;
      if (entry.isIntersecting && auto) el.play().catch(() => {});
      else el.pause();
    }, { threshold: 0.25 });
    io.observe(root);
    return () => io.disconnect();
  }, [auto, film]);

  // the tab underline follows the clip without re-rendering every frame
  useEffect(() => {
    const el = video.current;
    if (!el) return undefined;
    const tick = () => fills.current[index]?.style.setProperty('--p', el.duration ? String(el.currentTime / el.duration) : '0');
    el.addEventListener('timeupdate', tick);
    return () => el.removeEventListener('timeupdate', tick);
  }, [index]);

  const go = useCallback((next) => {
    fills.current.forEach((fill, i) => fill?.style.setProperty('--p', i < next ? '1' : '0'));
    setPlaying(false); // the new poster shows until the new clip has a frame
    if (!auto) video.current?.pause(); // without autoplay a new beat waits for Play
    setIndex(next);
  }, [auto]);

  const onEnded = () => {
    if (auto) go((index + 1) % BEATS.length);
    else setPlaying(false);
  };

  const playOnce = () => { // reduced motion: the visitor asked for this clip
    const el = video.current;
    el.src = beat.src;
    el.play().catch(() => {});
  };

  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); const to = e.key === 'Home' ? 0 : BEATS.length - 1; go(to); tabs.current[to]?.focus(); return; }
    if (!step) return;
    e.preventDefault();
    const to = (index + step + BEATS.length) % BEATS.length;
    go(to);
    tabs.current[to]?.focus();
  };

  return <div className="beats">
    <div ref={film} className={`film${playing ? ' playing' : ''}`} role="tabpanel" id="beat-panel" aria-labelledby={`beat-tab-${beat.id}`}>
      <img className="fill" src={beat.poster} alt="" width="960" height="540" fetchpriority={index === 0 ? 'high' : undefined} />
      <video ref={video} muted playsInline preload="none" disablePictureInPicture aria-hidden="true" tabIndex={-1} onEnded={onEnded} onPlaying={() => setPlaying(true)} />
      <span className="tag"><i aria-hidden="true" />{beat.tag}</span>
      <Corners />
      {!auto && !playing && <button className="beat-play" type="button" onClick={playOnce}><FiPlay aria-hidden="true" />Play clip</button>}
    </div>
    <div className="beat-tabs" role="tablist" aria-label="How we analyse a rally" onKeyDown={onKey}>
      {BEATS.map((item, i) => <button key={item.id} ref={(el) => { tabs.current[i] = el; }} id={`beat-tab-${item.id}`} type="button" role="tab"
        aria-selected={i === index} aria-controls="beat-panel" tabIndex={i === index ? 0 : -1} onClick={() => go(i)}>
        <span className="n">0{i + 1}</span><b>{item.label}</b>
        <span className="bar-fill" aria-hidden="true"><i ref={(el) => { fills.current[i] = el; }} /></span>
      </button>)}
    </div>
    <p className="beat-cap" aria-live="polite">{beat.caption}</p>
  </div>;
}
