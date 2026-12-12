import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiChevronDown } from 'react-icons/fi';
import { services } from '../data/services';
import { eventPath } from '../data/event';
import './Site.css'; // the Services drop-down and menu headings on the squash page

// The squash page's own header and footer pieces. Every other page uses components/site/Chrome.jsx.

// the brand lockup in white, for the dark squash header and footer
export function BrandMark() {
  return <span className="mark lockup" aria-hidden="true" style={{ height: 30, color: '#fff' }} />;
}

// the strip over every page announces the next event; the PSA list reuses it for the last one
const NEXT_EVENT = { tag: 'UP NEXT', event: 'US JUNIOR OPEN', dates: 'DEC 18 TO 23', place: 'PHILADELPHIA' };

// `to` makes the strip a link, as the header one is: it leads to the event's booking page
export function BroadcastBanner({ className = '', tag = NEXT_EVENT.tag, event = NEXT_EVENT.event, dates = NEXT_EVENT.dates, place = NEXT_EVENT.place, to, ...props }) {
  const inner = <><span className="gx gx-live"><i aria-hidden="true" />{tag}</span><span className="gx gx-event">{event}</span><span className="gx gx-rest"><b>{dates}</b><i aria-hidden="true" /><span>{place}</span></span></>;
  if (to) return <Link className={`sq-gx ${className}`.trim()} to={to} aria-label={`${event}, ${dates}, ${place}: match analysis details`} {...props}>{inner}</Link>;
  return <span className={`sq-gx ${className}`.trim()} {...props}>{inner}</span>;
}

export const BANNER_TO = eventPath;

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
  return <><ServicesMenu /><Link to="/#sports">Sports in action</Link><Link to="/team">Our team</Link></>;
}

export function MenuLinks({ onNavigate }) {
  return <>
    <span className="sq-menu-h">Services</span>
    {services.map((item) => <Link key={item.to} to={item.to} onClick={onNavigate}>{item.name}</Link>)}
    <span className="sq-menu-h">Company</span>
    <Link to="/#sports" onClick={onNavigate}>Sports in action</Link>
    <Link to="/team" onClick={onNavigate}>Our team</Link>
  </>;
}

/* the same footer on every page */
export function PageFooter() {
  return <footer className="sq-footer">
    <Link className="sq-brand" to="/" aria-label="Motion Dynamics home"><BrandMark /></Link>
    <div>{services.map((item) => <Link key={item.to} to={item.to}>{item.short}</Link>)}<Link to="/team">Our team</Link><a href="mailto:contact@motiondynamics.ai">contact@motiondynamics.ai</a><Link to="/privacy">Privacy notice</Link><small>© {new Date().getFullYear()} Motion Dynamics</small></div>
  </footer>;
}
