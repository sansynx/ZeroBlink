import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Team from './components/Team';
import Manifesto from './components/Manifesto';
import Contact from './components/Contact';

const Writeups = lazy(() => import('./components/Writeups'));
const NotFound = lazy(() => import('./components/NotFound'));

function App() {
  return (
    <Router>
      <div className="app-shell">
        <Navbar />

        <Suspense fallback={<main className="route-loader" aria-live="polite">Loading secure channel...</main>}>
          <Routes>
            <Route path="/" element={
              <main>
                <Hero />
                <Marquee />
                <Team />
                <Manifesto />
                <Contact />
              </main>
            } />
            <Route path="/archives" element={<Writeups />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>

        <footer className="site-footer">
          <span>&copy; {new Date().getFullYear()} ZER0BLINK</span>
          <span>SECURE CHANNEL / OPEN</span>
        </footer>
      </div>
    </Router>
  );
}

export default App;
