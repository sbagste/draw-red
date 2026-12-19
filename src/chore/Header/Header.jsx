import { Link } from 'react-router'
import './Header.css'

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
      <button className="nav-link" type="button" disabled>
        Ancestries <span className="nav-status">Coming soon</span>
      </button>
    </nav>
  </header>
)

export default Header
