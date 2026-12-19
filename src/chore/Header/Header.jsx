import './Header.css'

const Header = () => (
  <header className="site-header">
    <a className="wordmark" href="#top" aria-label="Draw Red home">
      <img className="wordmark-symbol" src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" />
      <span>DRAW <span className="wordmark-red">RED</span></span>
    </a>
    <nav aria-label="Main navigation">
      <button className="nav-link" type="button" disabled>
        Ancestries <span className="nav-status">Coming soon</span>
      </button>
    </nav>
  </header>
)

export default Header
