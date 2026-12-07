import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const MAX_X = 118;
const MAX_Y = 46;

// A giant watching eye. The iris follows the pointer (or drifts on its own on
// touch screens), the lids shut on a loop, and every blink is counted.
const WatchingEye = ({ onBlink, readout }) => {
  const irisRef = useRef(null);

  useEffect(() => {
    const iris = irisRef.current;
    const svg = iris.ownerSVGElement;
    const move = (e) => {
      const r = svg.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d) / d;
      const x = Math.round(dx * k * MAX_X);
      const y = Math.round(dy * k * MAX_Y * 2);
      const cy = Math.max(-MAX_Y, Math.min(MAX_Y, y));
      iris.style.transform = `translate(${x}px, ${cy}px)`;
      svg.classList.add('is-tracking');
      if (readout.current) {
        const f = (n) => `${n < 0 ? '−' : '+'}${String(Math.abs(n)).padStart(3, '0')}`;
        readout.current.textContent = `x ${f(x)}  y ${f(cy)}`;
      }
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [readout]);

  return (
    <svg className="eye" viewBox="0 0 800 400" aria-hidden="true">
      <defs>
        <clipPath id="eye-clip">
          <path d="M16 200C170 40 300 4 400 4s230 36 384 196C630 360 500 396 400 396S170 360 16 200Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#eye-clip)">
        <rect width="800" height="400" fill="#f5efe1" />
        <g className="eye__look">
          <g ref={irisRef} className="eye__iris">
            <circle cx="400" cy="200" r="150" fill="#ff3b1d" />
            <circle cx="400" cy="200" r="150" fill="none" stroke="#131114" strokeWidth="6" />
            <circle cx="400" cy="200" r="118" fill="none" stroke="#131114" strokeWidth="2" strokeDasharray="3 9" />
            <circle cx="400" cy="200" r="92" fill="none" stroke="#2f3bff" strokeWidth="10" />
            <circle cx="400" cy="200" r="58" fill="#131114" />
            <circle cx="372" cy="170" r="14" fill="#f5efe1" />
            <circle cx="424" cy="226" r="6" fill="#f5efe1" />
          </g>
        </g>
        <rect className="eye__lid eye__lid--top" y="-4" width="800" height="204" fill="#131114" onAnimationIteration={onBlink} />
        <rect className="eye__lid eye__lid--bottom" y="200" width="800" height="204" fill="#131114" />
      </g>
      <path d="M16 200C170 40 300 4 400 4s230 36 384 196C630 360 500 396 400 396S170 360 16 200Z" fill="none" stroke="#ebe4d3" strokeWidth="6" />
    </svg>
  );
};

const Hero = () => {
  const [blinks, setBlinks] = useState(0);
  const readout = useRef(null);

  return (
    <section id="home" className="hero">
      <div className="hero__meta">
        <span className="chip">Independent CTF collective</span>
        <span className="chip chip--solid">Est. 2025</span>
      </div>

      <div className="hero__stage">
        <span className="hud hud--tl">Tracking<b ref={readout}>x +000  y +000</b></span>
        <span className="hud hud--tr">Blinks<b>{String(blinks).padStart(3, '0')}</b></span>
        <span className="hud hud--bl">Lid cycle<b>4.6 s</b></span>
        <span className="hud hud--br">Status<b>Watching</b></span>
        <WatchingEye onBlink={() => setBlinks((b) => b + 1)} readout={readout} />
      </div>

      <h1 className="wordmark" aria-label="ZeroBlink">
        <span aria-hidden="true">ZER<i>0</i>BLINK</span>
      </h1>

      <div className="hero__foot">
        <p className="hero__tagline">
          We operate in the silence <em>between blinks.</em>
        </p>
        <Link to="/archives" className="btn btn--signal-sm">
          Explore archives <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
