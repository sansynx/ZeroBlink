import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="site-nav">
      <Link to="/" className="logo" aria-label="ZeroBlink home">
        ZER<span>0</span>BLINK
      </Link>
      <NavLink to="/archives" className="site-nav__link">
        Archives
      </NavLink>
    </header>
  );
};

export default Navbar;
