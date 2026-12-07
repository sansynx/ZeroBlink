import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

// The "0" in ZER0BLINK is an eye: the pupil follows the pointer and the lid
// closes on a loop. Every close is counted.
const Eye = ({ onBlink }) => {
  const eyeRef = useRef(null);

  useEffect(() => {
    const eye = eyeRef.current;
    const move = (e) => {
      const r = eye.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const pull = Math.min(1, d / 260);
      eye.style.setProperty('--px', `${(dx / d) * pull * 100}%`);
      eye.style.setProperty('--py', `${(dy / d) * pull * 100}%`);
      eye.classList.add('is-tracking');
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return (
    <span className="eye" ref={eyeRef} aria-hidden="true">
      <span className="eye__pupil" />
      <span className="eye__lid" onAnimationIteration={onBlink} />
    </span>
  );
};

const Hero = () => {
  const [blinks, setBlinks] = useState(0);

  return (
    <section id="home" className="hero">
      <div className="hero__meta">
        <span className="chip">Independent CTF collective</span>
        <span className="chip chip--solid">Est. 2025</span>
      </div>

      <h1 className="wordmark" aria-label="ZeroBlink">
        <span className="wordmark__row" aria-hidden="true">
          <span>Z</span><span>E</span><span>R</span><Eye onBlink={() => setBlinks((b) => b + 1)} />
        </span>
        <span className="wordmark__row" aria-hidden="true">
          <span>B</span><span>L</span><span>I</span><span>N</span><span>K</span>
        </span>
      </h1>

      <div className="hero__foot">
        <p className="hero__tagline">
          We operate in the silence <em>between blinks.</em>
        </p>
        <div className="hero__actions">
          <Link to="/archives" className="btn">
            Explore archives <span aria-hidden="true">↗</span>
          </Link>
          <p className="hero__counter" aria-live="off">
            Blinks witnessed <b>{String(blinks).padStart(3, '0')}</b>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
