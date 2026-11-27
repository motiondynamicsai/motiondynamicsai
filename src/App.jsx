import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { RouteScroll } from './components/SiteChrome';
import Home from './pages/Home';
import './components/SquashLanding.css';
import './components/Site.css';

// The home page ships first. The squash landing, service, team and 404 pages load on demand.
const SquashLanding = lazy(() => import('./components/SquashLanding'));
const service = (name) => lazy(() => import('./pages/ServicePages').then((m) => ({ default: m[name] })));
const PlatformPage = service('PlatformPage');
const LabPage = service('LabPage');
const BroadcastPage = service('BroadcastPage');
const ApiPage = service('ApiPage');
const TeamPage = lazy(() => import('./pages/TeamRoutes').then((m) => ({ default: m.TeamPage })));
const TeamMemberPage = lazy(() => import('./pages/TeamRoutes').then((m) => ({ default: m.TeamMemberPage })));
const NotFound = lazy(() => import('./pages/TeamRoutes').then((m) => ({ default: m.NotFound })));

// index.html paints the page dark for "/" before anything mounts; this keeps that in step when navigating.
function RouteBackground() {
  const { pathname } = useLocation();
  useEffect(() => { // one owner for the page colours behind the app: a bounce past either end must not flash the wrong one
    document.documentElement.classList.add('dark-first');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#05070d');
  }, [pathname]);
  return null;
}

const pageFallback = <div className="page-fallback" style={{ minHeight: '100vh', background: '#05070d' }} />;

export default function App() {
  return <BrowserRouter><RouteScroll /><RouteBackground /><Suspense fallback={pageFallback}><Routes><Route path="/" element={<Home />} /><Route path="/squash" element={<SquashLanding />} /><Route path="/services" element={<Navigate to="/#services" replace />} /><Route path="/services/analytics-platform" element={<PlatformPage />} /><Route path="/services/performance-lab" element={<LabPage />} /><Route path="/services/broadcast" element={<BroadcastPage />} /><Route path="/services/api" element={<ApiPage />} /><Route path="/team" element={<TeamPage />} /><Route path="/team/:id" element={<TeamMemberPage />} /><Route path="*" element={<NotFound />} /></Routes></Suspense></BrowserRouter>;
}
