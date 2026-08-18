import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import NavBrutal from './components/brutal/NavBrutal';
import FooterBrutal from './components/brutal/FooterBrutal';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const AiServices = lazy(() => import('./pages/AiServices'));
const Solutions = lazy(() => import('./pages/Solutions'));
const CaseStudies = lazy(() => import('./pages/CaseStudies'));
const CaseStudy = lazy(() => import('./pages/CaseStudy'));
const Pricing = lazy(() => import('./pages/Pricing'));

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const tryScroll = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };
      if (tryScroll()) return;
      const t = setTimeout(tryScroll, 90);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, left: 0 });
  }, [pathname, hash]);

  return null;
}

function App() {
  // The home page runs on the brutalist system; the chrome switches with it so
  // the header/footer never contradict the page they wrap. As the remaining
  // pages migrate, this check goes away and the brutal chrome becomes global.
  const { pathname } = useLocation();
  const brutal = pathname === '/';

  return (
    <div
      className={`min-h-screen overflow-x-hidden ${
        brutal ? 'bg-paper text-ink' : 'bg-page text-slate-900'
      }`}
    >
      {brutal ? <NavBrutal /> : <Navbar />}
      <ScrollManager />
      <main>
        <Suspense fallback={<div className="flex min-h-[60vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-amber border-t-transparent" /></div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/ai-services" element={<AiServices />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/case-study" element={<CaseStudy />} />
            <Route path="/pricing" element={<Pricing />} />
          </Routes>
        </Suspense>
      </main>
      {brutal ? <FooterBrutal /> : <Footer />}
    </div>
  );
}

export default App;
