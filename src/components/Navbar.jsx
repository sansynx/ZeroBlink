import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Shutters from './Shutters';

const utcClock = () => new Date().toISOString().slice(11, 19);

const Navbar = () => {
  const [time, setTime] = useState(utcClock);
  const [blinks, setBlinks] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTime(utcClock()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
    <Shutters onBlink={() => setBlinks((b) => b + 1)} />
    <header className="site-nav">
      <Link to="/" className="logo" aria-label="ZeroBlink home">ZER<span>0</span>BLINK</Link>
      <span className="site-nav__rec" aria-hidden="true"><i /> <span className="lbl">REC</span> <time>{time}</time> <span className="site-nav__blinks"><span className="lbl">Blinks</span> <b>{String(blinks).padStart(3, '0')}</b></span></span>
      <NavLink to="/archives" className="site-nav__link">Archives</NavLink>
    </header>
    </>
  );
};

export default Navbar;
