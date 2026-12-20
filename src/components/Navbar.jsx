import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="site-nav">
      <Link to="/" className="logo" aria-label="ZeroBlink home">
        <img src="/zeroblink.svg" width="30" height="30" alt="" />
        ZER0BLINK
      </Link>
      <NavLink to="/archives" className="site-nav__link">
        Archives
      </NavLink>
    </header>
  );
};

export default Navbar;
