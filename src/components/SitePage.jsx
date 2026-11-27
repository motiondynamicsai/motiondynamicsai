// Pieces the home page and the four service pages share: the first screen, a ruled list, the PSA list and the contact block.
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Enquiry from './Enquiry';
import { BroadcastBanner } from './SiteChrome';
import { psaEvents } from '../data/services';

export function usePageTitle(title, description) {
  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]');
    const before = { title: document.title, description: meta?.getAttribute('content') };
    document.title = title;
    if (description) meta?.setAttribute('content', description);
    return () => { document.title = before.title; if (before.description) meta?.setAttribute('content', before.description); };
  }, [title, description]);
}

// Sections ease up into place the first time they scroll into view. One pass, no repeats, and nothing moves for reduced motion.
const REVEAL = '.kick, h2, .md-lede, .md-svc-grid > *, .md-rows > div, .sq-insights > article, .sq-audience, .sq-events > div, .sq-lab-grid > article, .sq-lab-note, .md-pic, .sq-form, .md-stats > div, .md-score, .md-code, .sq-soon-grid > div, .sq-cricket-main, .sq-deal, .sq-perks, .sq-stack .sq-btn';
export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const items = [...root.querySelectorAll(REVEAL)].filter((el) => !el.closest('.md-hero'));
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach((el) => {
      const order = [...el.parentElement.children].filter((child) => items.includes(child)).indexOf(el);
      el.style.setProperty('--d', `${Math.min(order, 5) * 90}ms`);
      el.classList.add('rv');
      io.observe(el);
    });
    return () => { io.disconnect(); items.forEach((el) => el.classList.remove('rv', 'in')); };
  }, []);
  return ref;
}

// words on the left, the picture on the right. `inset` keeps the picture inside the page margin; without it the picture runs off the edge.
// `immersive` fills the first screen with the picture and sets the words over it.
export function PageHero({ tag, gold, white, sub, action, trust, caption, inset, immersive, foot, children }) {
  const copy = <div className="md-hero-copy">
    {tag && <div className="kick">{tag}</div>}
    <h1 className="md-h1" id="page-title"><span className="g">{gold}</span> <span>{white}</span></h1>
    <p className="md-sub">{sub}</p>
    <Link className="sq-btn solid" to={action.to}>{action.label}</Link>
    {trust && <p className="md-trust"><span>{trust.lead}</span>{trust.items.map((item) => <b key={item}>{item}</b>)}</p>}
  </div>;
  if (immersive) return <section className="md-hero im" aria-labelledby="page-title"><div className="md-hero-bg">{children}</div>{copy}{foot}</section>;
  return <section className="md-hero" aria-labelledby="page-title">
    {copy}
    <div className={`md-hero-pic${inset ? ' inset' : ''}`}>{children}{caption && <p className="md-cap">{caption}</p>}</div>
  </section>;
}

export function Rows({ id, tag, title, rows }) {
  return <section className="sq-after md-sec" id={id} aria-labelledby={`${id}-title`}>
    <div className="sq-wrap">
      <div className="kick">{tag}</div>
      <h2 id={`${id}-title`}>{title}</h2>
      <div className="md-rows">{rows.map((row) => <div key={row.title}><b>{row.title}</b><span>{row.text}</span></div>)}</div>
    </div>
  </section>;
}

export function PsaEvents() {
  return <section className="sq-after sq-proof" id="proof" aria-labelledby="proof-title">
    <div className="sq-wrap">
      <div className="kick">On the PSA World Tour</div>
      <h2 id="proof-title">The tracking behind PSA coverage.</h2>
      <div className="sq-events">{psaEvents.map((event) => <div key={event.name} className={event.live ? 'live' : ''}><b>{event.name}</b><span>{event.note}</span>{event.live && <BroadcastBanner className="sq-ev-gx" tag="PSA" event="U.S. OPEN" dates="NOV 1 TO 7" aria-hidden="true" />}</div>)}</div>
    </div>
  </section>;
}

export function ContactSection({ title, lede, topic, button, prompt }) {
  return <section className="sq-register md-sec" id="contact" aria-labelledby="contact-title">
    <div className="sq-wrap sq-register-grid">
      <div>
        <div className="kick">Get in touch</div>
        <h2 id="contact-title">{title}</h2>
        <p className="md-lede">{lede}</p>
      </div>
      <Enquiry topic={topic} button={button} prompt={prompt} />
    </div>
  </section>;
}
