import { ALASKA_CITY_SLUGS } from './lib/cities';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { lazy, Suspense } from 'react';

const LocalGuidePage = lazy(() => import('./pages/LocalGuidePage'));
const HomePage = lazy(() => import('./pages/HomePage'));
const ReviewPage = lazy(() => import('./pages/ReviewPage'));
const CityPage = lazy(() => import('./pages/CityPage'));
const SaunaPage = lazy(() => import('./pages/SaunaPage'));

function SaltLakeCityRedirect() {
  const location = useLocation();
  return <Navigate to={`/city/park-city${location.search}${location.hash}`} state={location.state} replace />;
}

function AlaskaRedirect() {
  const location = useLocation();
  const path = location.pathname.replace(/^\/city\/[^/]+/, '/city/alaska');
  return <Navigate to={`${path}${location.search}${location.hash}`} state={location.state} replace />;
}

function App() {
  return (
    <Suspense fallback={<p className="p-8 text-warm-gray" role="status">Loading saunas…</p>}>
      <Routes>
        <Route path="/admin/review" element={<ReviewPage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/guides/:guideSlug" element={<LocalGuidePage />} />
        <Route path="/city/slc" element={<SaltLakeCityRedirect />} />
        {ALASKA_CITY_SLUGS.map(slug => <Route key={slug} path={`/city/${slug}/*`} element={<AlaskaRedirect />} />)}
        <Route path="/city/:citySlug" element={<CityPage />} />
        <Route path="/city/:citySlug/sauna/:saunaSlug" element={<SaunaPage />} />
      </Routes>
    </Suspense>
  );
}

export default App;
