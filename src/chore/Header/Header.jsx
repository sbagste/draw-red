import { Link } from 'react-router';
import './Header.css';

const Header = ({ homePath, navigation }) => (
  <header className="site-header">
    <Link
      className="wordmark"
      to={homePath}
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
      {navigation.map(({ path, label }) => (
        <Link
          key={path}
          className="nav-link"
          to={path}
          onClick={() => window.scrollTo(0, 0)}
        >
          {label}
        </Link>
      ))}
    </nav>
  </header>
);

export default Header;
