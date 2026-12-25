import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Layout from './components/auto/Layout';
import Home from './pages/Home';

const Uslugi = lazy(() => import('./pages/Uslugi'));
const Galeriya = lazy(() => import('./pages/Galeriya'));
const ZaNas = lazy(() => import('./pages/ZaNas'));
const Kontakti = lazy(() => import('./pages/Kontakti'));
const PageNotFound = lazy(() => import('./lib/PageNotFound'));

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/uslugi" element={<Uslugi />} />
          <Route path="/galeriya" element={<Galeriya />} />
          <Route path="/za-nas" element={<ZaNas />} />
          <Route path="/kontakti" element={<Kontakti />} />
        </Route>
        <Route path="*" element={<Suspense fallback={null}><PageNotFound /></Suspense>} />
      </Routes>
    </Router>
  )
}

export default App
