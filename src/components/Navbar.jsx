import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const utcClock = () => new Date().toISOString().slice(11, 19);

const Navbar = () => {
  const [time, setTime] = useState(utcClock);

  useEffect(() => {
    const id = setInterval(() => setTime(utcClock()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="site-nav">
      <div className="site-nav__inner">
        <Link to="/" className="logo" aria-label="ZeroBlink home">
          ZER<span>0</span>BLINK
        </Link>
        <span className="site-nav__clock" aria-hidden="true">
          <i /> UTC {time}
        </span>
        <NavLink to="/archives" className="site-nav__link">
          Archives <span aria-hidden="true">↗</span>
        </NavLink>
      </div>
    </header>
  );
};

export default Navbar;
