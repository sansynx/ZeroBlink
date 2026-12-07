import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const GLITCH = ['4', '0', '4', '@', '#', '$', '%', '&'];

const NotFound = () => {
  const [glitchText, setGlitchText] = useState('404');

  useEffect(() => {
    let reset;
    const id = setInterval(() => {
      setGlitchText(Array.from({ length: 3 }, () => GLITCH[Math.floor(Math.random() * GLITCH.length)]).join(''));
      reset = setTimeout(() => setGlitchText('404'), 120);
    }, 2000);
    return () => {
      clearInterval(id);
      clearTimeout(reset);
    };
  }, []);

  return (
    <section className="lost">
      <div className="lost__beam" aria-hidden="true" />
      <h1 className="lost__code" aria-label="404">{glitchText}</h1>
      <div className="lost__box">
        <span className="lost__tag">Error</span>
        <h2>Access denied</h2>
        <p>
          &gt; LOCATION NOT FOUND IN DATABASE<br />
          &gt; REQUESTED PATH DOES NOT EXIST<br />
          &gt; POSSIBLE SECURITY BREACH DETECTED
        </p>
      </div>
      <Link to="/" className="btn">← Return home</Link>
    </section>
  );
};

export default NotFound;
