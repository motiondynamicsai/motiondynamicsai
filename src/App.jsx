import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import RouteScroll from './components/site/RouteScroll';
import Home from './pages/Home';
import './styles/site.css';

// The home page ships first. The squash landing, service, event, team and 404 pages load on demand.
const SquashLanding = lazy(() => import('./components/SquashLanding'));
const service = (name) => lazy(() => import('./pages/ServicePages').then((m) => ({ default: m[name] })));
const PlatformPage = service('PlatformPage');
const LabPage = service('LabPage');
const BroadcastPage = service('BroadcastPage');
const ApiPage = service('ApiPage');
const EventPage = lazy(() => import('./pages/EventPage').then((m) => ({ default: m.EventPage })));
const EventConfirmed = lazy(() => import('./pages/EventPage').then((m) => ({ default: m.EventConfirmed })));
const TeamPage = lazy(() => import('./pages/TeamRoutes').then((m) => ({ default: m.TeamPage })));
const TeamMemberPage = lazy(() => import('./pages/TeamRoutes').then((m) => ({ default: m.TeamMemberPage })));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage })));
const NotFound = lazy(() => import('./pages/TeamRoutes').then((m) => ({ default: m.NotFound })));

// The squash stage is dark; every other page is paper. index.html sets the same before anything mounts,
// so neither a refresh nor a bounce past the end of the page flashes the wrong colour.
const isDark = (pathname) => pathname.startsWith('/squash');
function RouteBackground() {
  const { pathname } = useLocation();
  useEffect(() => {
    const dark = isDark(pathname);
    document.documentElement.classList.toggle('dark-first', dark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#05070d' : '#F8F6F4');
  }, [pathname]);
  return null;
}

function PageFallback() {
  const { pathname } = useLocation();
  return <div className="page-fallback" style={{ minHeight: '100vh', background: isDark(pathname) ? '#05070d' : '#F8F6F4' }} />;
}

export default function App() {
  return <BrowserRouter>
    <RouteScroll />
    <RouteBackground />
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/squash" element={<SquashLanding />} />
        <Route path="/services" element={<Navigate to="/#services" replace />} />
        <Route path="/services/analytics-platform" element={<PlatformPage />} />
        <Route path="/services/performance-lab" element={<LabPage />} />
        <Route path="/services/broadcast" element={<BroadcastPage />} />
        <Route path="/services/api" element={<ApiPage />} />
        <Route path="/us-junior-open" element={<EventPage />} />
        <Route path="/us-junior-open/confirmed" element={<EventConfirmed />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/team/:id" element={<TeamMemberPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </BrowserRouter>;
}
