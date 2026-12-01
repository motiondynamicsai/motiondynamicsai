import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiChevronDown, FiMenu, FiX } from 'react-icons/fi';
import MotionMark from '../assets/motion-dynamics-mark.png';
import { services } from '../data/services';
import './Site.css'; // the Services drop-down and menu headings on the squash page

export function MdMark() {
  return <svg viewBox="22.25 22.33 825.54 824.55" aria-hidden="true"><use href="/media/squash/md-mark.svg#md-mark" /></svg>;
}

// the strip over every page announces the next event; the PSA list reuses it for the last one
const NEXT_EVENT = { tag: 'UP NEXT', event: 'US JUNIOR OPEN', dates: 'DEC 18 TO 23', place: 'PHILADELPHIA' };

export function BroadcastBanner({ className = '', tag = NEXT_EVENT.tag, event = NEXT_EVENT.event, dates = NEXT_EVENT.dates, place = NEXT_EVENT.place, ...props }) {
  return <span className={`sq-gx ${className}`.trim()} {...props}><span className="gx gx-live"><i aria-hidden="true" />{tag}</span><span className="gx gx-event">{event}</span><span className="gx gx-rest"><b>{dates}</b><i aria-hidden="true" /><span>{place}</span></span></span>;
}

// the desktop Services menu: opens on hover, on click and from the keyboard
export function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const location = useLocation();
  useEffect(() => { setOpen(false); }, [location]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => { if (event.key === 'Escape') { setOpen(false); box.current?.querySelector('button')?.focus(); } };
    const onDown = (event) => { if (!box.current?.contains(event.target)) setOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown); };
  }, [open]);
  const hover = (value) => () => { if (window.matchMedia('(hover: hover)').matches) setOpen(value); };
  return <div ref={box} className={`sq-svc${open ? ' open' : ''}`} onMouseEnter={hover(true)} onMouseLeave={hover(false)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <button type="button" aria-expanded={open} aria-controls="sq-svc-panel" onClick={() => setOpen(!open)}>Services<FiChevronDown aria-hidden="true" /></button>
    <div className="sq-svc-drop" id="sq-svc-panel"><div className="sq-svc-panel">
      {services.map((item) => <Link key={item.to} to={item.to} onClick={() => setOpen(false)}><b>{item.name}</b><span>{item.line}</span></Link>)}
    </div></div>
  </div>;
}

// the links every header shares, in the bar on wide screens and in the menu on phones
export function BarLinks() {
  return <><ServicesMenu /><Link to="/#proof">On the PSA tour</Link><Link to="/team">Our team</Link></>;
}

export function MenuLinks({ onNavigate }) {
  return <>
    <span className="sq-menu-h">Services</span>
    {services.map((item) => <Link key={item.to} to={item.to} onClick={onNavigate}>{item.name}</Link>)}
    <span className="sq-menu-h">Company</span>
    <Link to="/#proof" onClick={onNavigate}>On the PSA World Tour</Link>
    <Link to="/team" onClick={onNavigate}>Our team</Link>
  </>;
}

const CONTACT = { label: 'Get in touch', to: '/#contact' };

/* every page opens with the same header: the event strip over the gold mark, the wordmark and the links */
function SiteHeader({ cta = CONTACT, over }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const location = useLocation();
  useEffect(() => { setOpen(false); }, [location]);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { // the open menu covers the page; the page behind does not scroll
    if (!open) return undefined;
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    const onKey = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { html.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open]);
  return <div className={`sq sq-chrome${over ? ' over' : ''}`}>
    <header className={`sq-bar solid-base${solid ? ' solid' : ''}${open ? ' open' : ''}`}>
      <div className="sq-notice"><BroadcastBanner /></div>
      <nav aria-label="Main">
        <Link className="sq-brand" to="/" aria-label="Motion Dynamics home"><MdMark /><span><b>motion</b> <i>dynamics</i></span></Link>
        <div className="sq-links"><BarLinks /><Link className="cta" to={cta.to}>{cta.label}</Link><button className="sq-menu-btn" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="sq-menu-page" onClick={() => setOpen(!open)}>{open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}</button></div>
      </nav>
      <div className="sq-menu" id="sq-menu-page" hidden={!open}>
        <MenuLinks onNavigate={() => setOpen(false)} />
        <Link className="cta" to={cta.to} onClick={() => setOpen(false)}>{cta.label}</Link>
      </div>
    </header>
  </div>;
}

export function Brand() {
  return <Link className="brand" to="/" aria-label="Motion Dynamics home"><img src={MotionMark} width="46" height="46" alt="" /><span>motion<span>dynamics</span></span></Link>;
}

export function Navigation({ cta, over }) {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader cta={cta} over={over} />
  </>;
}

/* the same footer on every page */
export function PageFooter() {
  return <footer className="sq-footer">
    <Link className="sq-brand" to="/" aria-label="Motion Dynamics home"><MdMark /><span><b>motion</b> <i>dynamics</i></span></Link>
    <div>{services.map((item) => <Link key={item.to} to={item.to}>{item.short}</Link>)}<Link to="/team">Our team</Link><a href="mailto:contact@motiondynamics.ai">contact@motiondynamics.ai</a><small>© {new Date().getFullYear()} Motion Dynamics</small></div>
  </footer>;
}

export function SiteFooter() {
  return <div className="sq sq-chrome"><PageFooter /></div>;
}

export function RouteScroll() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    let frame, tries = 0;
    const go = () => { // a page that is still loading has no section to land on yet: look again for a moment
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
