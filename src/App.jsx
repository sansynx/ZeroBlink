import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Shutters from './components/Shutters';
import Crosshair from './components/Crosshair';

const Writeups = lazy(() => import('./components/Writeups'));
const NotFound = lazy(() => import('./components/NotFound'));

function App() {
  return (
    <Router>
      <div className="app-shell">
        <Shutters />
        <Crosshair />
        <Navbar />

        <Suspense fallback={<main className="route-loader" aria-live="polite">Loading secure channel...</main>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/archives" element={<Writeups />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>

        <footer className="site-footer">
          <div className="site-footer__word" aria-hidden="true">ZER0BLINK</div>
          <div className="site-footer__row">
            <span>&copy; {new Date().getFullYear()} ZER0BLINK</span>
            <span>SECURE CHANNEL / OPEN</span>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
