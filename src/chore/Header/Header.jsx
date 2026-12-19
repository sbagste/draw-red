import { Link } from 'react-router';
import './Header.css';

const Header = () => (
  <header className="site-header">
    <Link
      className="wordmark"
      to="/"
      aria-label="Draw Red home"
      onClick={() => window.scrollTo(0, 0)}
    >
      <img
        className="wordmark-symbol"
        src={`${import.meta.env.BASE_URL}favicon.svg`}
        alt=""
      />
      <span>
        DRAW <span className="wordmark-red">RED</span>
      </span>
    </Link>
    <nav aria-label="Main navigation">
      <Link
        className="nav-link"
        to="/ancestries"
        onClick={() => window.scrollTo(0, 0)}
      >
        Ancestries
      </Link>
      <Link
        className="nav-link"
        to="/cultures"
        onClick={() => window.scrollTo(0, 0)}
      >
        Cultures
      </Link>
      <Link
        className="nav-link"
        to="/skills"
        onClick={() => window.scrollTo(0, 0)}
      >
        Skills
      </Link>
      <Link
        className="nav-link"
        to="/perks"
        onClick={() => window.scrollTo(0, 0)}
      >
        Perks
      </Link>
      <Link
        className="nav-link"
        to="/equipment"
        onClick={() => window.scrollTo(0, 0)}
      >
        Equipment
      </Link>
    </nav>
  </header>
);

export default Header;
