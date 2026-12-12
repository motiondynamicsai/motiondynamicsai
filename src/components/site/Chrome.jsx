// Every page outside /squash shares this frame: the US Junior Open strip, the header, the footer and,
// on phones, a booking button that appears once the strip has scrolled away.
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiArrowRight, FiChevronDown, FiMenu, FiX } from 'react-icons/fi';
import { services } from '../../data/services';
import { event, eventLabel, eventPath } from '../../data/event';

export function Lockup({ className = '' }) {
  return <span className={`mark lockup ${className}`.trim()} role="img" aria-label="Motion Dynamics" />;
}

function EventStrip({ stripRef }) {
  return <Link ref={stripRef} className="strip" to={eventPath}>
    <span className="live"><i aria-hidden="true" /><b>{event.short}</b></span>
    <span className="sep opt" aria-hidden="true" />
    <span className="opt">{event.dates} · {event.city}</span>
    <span className="sep" aria-hidden="true" />
    <span className="cta">{eventLabel}<FiArrowRight aria-hidden="true" /></span>
  </Link>;
}

function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const location = useLocation();
  useEffect(() => { setOpen(false); }, [location]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); box.current?.querySelector('button')?.focus(); } };
    const onDown = (e) => { if (!box.current?.contains(e.target)) setOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown); };
  }, [open]);
  const hover = (value) => () => { if (window.matchMedia('(hover: hover)').matches) setOpen(value); };
  return <div ref={box} className={`svc${open ? ' open' : ''}`} onMouseEnter={hover(true)} onMouseLeave={hover(false)}
    onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
    <button type="button" aria-expanded={open} aria-controls="svc-panel" onClick={() => setOpen(!open)}>Services<FiChevronDown aria-hidden="true" /></button>
    <div className="svc-drop" id="svc-panel"><div className="svc-panel">
      {services.map((item) => <Link key={item.to} to={item.to} tabIndex={open ? 0 : -1}><img src={item.img} alt="" width="72" height="54" loading="lazy" /><span><b>{item.name}</b><span>{item.line}</span></span></Link>)}
    </div></div>
  </div>;
}

function Header({ cta }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [menuTop, setMenuTop] = useState(null);
  const bar = useRef(null);
  const location = useLocation();
  useEffect(() => { setOpen(false); }, [location]);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { // the open menu covers the page below the bar; the page behind does not scroll
    if (!open) return undefined;
    setMenuTop(bar.current?.getBoundingClientRect().bottom ?? null);
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    html.classList.add('menu-open');
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { html.style.overflow = ''; html.classList.remove('menu-open'); window.removeEventListener('keydown', onKey); };
  }, [open]);
  const here = (to) => (location.pathname === to ? 'page' : undefined);
  const close = () => setOpen(false);

  // the menu sits beside the header, not inside it: the header's backdrop blur would trap a fixed child
  return <>
  <header ref={bar} className={`bar${solid ? ' solid' : ''}`}>
    <nav className="wrap" aria-label="Main">
      <Link className="home" to="/" aria-label="Motion Dynamics home"><Lockup /></Link>
      <div className="links">
        <ServicesMenu />
        <Link to="/#sports">Sports in action</Link>
        <Link to="/team" aria-current={here('/team')}>Our team</Link>
        <Link className="btn" to={cta.to}>{cta.label}</Link>
        <button className="menu-btn" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </div>
    </nav>
  </header>
    {open && <div className="menu" id="site-menu" style={menuTop != null ? { top: menuTop } : undefined}>
      <h2>Services</h2>
      {services.map((item) => <Link key={item.to} to={item.to} onClick={close}>{item.name}<FiArrowRight aria-hidden="true" /></Link>)}
      <h2>Company</h2>
      <Link to="/#sports" onClick={close}>Sports in action<FiArrowRight aria-hidden="true" /></Link>
      <Link to="/team" onClick={close}>Our team<FiArrowRight aria-hidden="true" /></Link>
      <Link className="btn" to={cta.to} onClick={close}>{cta.label}</Link>
      {!event.closed && <Link className="btn coral ev" to={eventPath} onClick={close}>{event.short} · {eventLabel}</Link>}
    </div>}
  </>;
}

function Footer() {
  return <footer className="foot ink">
    <div className="wrap foot-in">
      <div>
        <span className="mark stacked" role="img" aria-label="Motion Dynamics" />
        <p className="foot-tag">Sports performance analysis from video, for athletes, coaches and broadcasters.</p>
        <div className="partners"><span>Working with</span>
          <img src="/media/partners/squashtv.png" alt="SquashTV" width="133" height="40" loading="lazy" />
          <img src="/media/partners/psa.png" alt="Professional Squash Association" width="75" height="40" loading="lazy" />
          <img src="/media/partners/teknik.png" alt="Teknik" width="82" height="40" loading="lazy" />
        </div>
      </div>
      <div className="foot-cols">
        <div><h2>Services</h2><ul>{services.map((item) => <li key={item.to}><Link to={item.to}>{item.name}</Link></li>)}</ul></div>
        <div><h2>Company</h2><ul>
          <li><Link to="/#sports">Sports in action</Link></li>
          <li><Link to="/squash">Squash</Link></li>
          <li><Link to="/team">Our team</Link></li>
          {!event.closed && <li><Link to={eventPath}>{event.short}</Link></li>}
        </ul></div>
        <div><h2>Contact</h2><ul>
          <li><Link to="/#contact">Book a free demo</Link></li>
          <li><a href="mailto:contact@motiondynamics.ai">contact@motiondynamics.ai</a></li>
          <li><Link to="/privacy">Privacy notice</Link></li>
        </ul></div>
      </div>
    </div>
    <div className="wrap foot-base"><small>© {new Date().getFullYear()} Motion Dynamics</small><a href="#top">Back to top</a></div>
  </footer>;
}

const CONTACT = { label: 'Get in touch', to: '/#contact' };

// `cta` swaps the header button for a page-specific action, e.g. Register interest on the platform page.
export function SitePage({ children, cta = CONTACT }) {
  const { pathname } = useLocation();
  const strip = useRef(null);
  const [stripGone, setStripGone] = useState(false);
  const showStrip = !event.closed;
  const onEventPage = pathname.startsWith(eventPath);
  useEffect(() => {
    const el = strip.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => setStripGone(!entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [showStrip]);
  const dock = showStrip && stripGone && !onEventPage;

  return <div id="top" className={`site${showStrip ? '' : ' no-strip'}${stripGone ? ' strip-gone' : ''}${dock ? ' has-dock' : ''}`}>
    <a className="skip-link" href="#main">Skip to content</a>
    {showStrip && <EventStrip stripRef={strip} />}
    <Header cta={cta} />
    <main id="main">{children}</main>
    <Footer />
    {dock && <div className="dock"><Link className="btn coral" to={eventPath}>{event.short} · {eventLabel}</Link></div>}
  </div>;
}
