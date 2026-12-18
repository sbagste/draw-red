import './App.css'

const StainedWindow = () => (
  <svg className="stained-window" viewBox="0 0 500 650" fill="none" aria-hidden="true">
    <defs>
      <clipPath id="window-glass">
        <path d="M75 594V247C75 155 139 83 250 36c111 47 175 119 175 211v347Z" />
      </clipPath>
    </defs>
    <path d="M57 612V247C57 142 131 63 250 16c119 47 193 126 193 231v365Z" fill="#241b1b" stroke="#997664" strokeWidth="4" />
    <g clipPath="url(#window-glass)">
      <path d="M70 30h360v570H70z" fill="#1b2a40" />
      <path d="M70 30h180v570H70z" fill="#2a3d58" />
      <path d="M70 145l180 100 180-100M70 245l180 100 180-100M70 345l180 100 180-100M70 445l180 100 180-100M70 545l100 55M430 545l-100 55M70 345l180-100 180 100M70 445l180-100 180 100M70 545l180-100 180 100M70 245l180-100 180 100M250 30v570" stroke="#21191b" strokeWidth="5" strokeLinejoin="round" />
    </g>
    <path d="M75 594V247C75 155 139 83 250 36c111 47 175 119 175 211v347Z" stroke="#bc9079" strokeWidth="3" />
    <path d="M57 612h386" stroke="#997664" strokeWidth="4" />
  </svg>
)

const Crest = () => (
  <svg className="crest" viewBox="0 0 500 570" preserveAspectRatio="none" fill="none" aria-hidden="true">
    <defs>
      <clipPath id="shield-glass">
        <path d="M82 173C82 87 154 45 250 45s168 42 168 128c0 142-68 275-168 349C150 448 82 315 82 173Z" />
      </clipPath>
    </defs>
    <path d="M73 173C73 80 149 36 250 36s177 44 177 137c0 149-72 287-177 362C145 460 73 322 73 173Z" fill="#231919" stroke="#ad806b" strokeWidth="4" />
    <g clipPath="url(#shield-glass)">
      <path d="M70 35h180v510H70z" fill="#a54f4e" />
      <path d="M250 35h180v510H250z" fill="#59292d" />
      <path className="glass-lines" d="M250 35v510M70 165l90 35 90-50 90 50 90-35M70 275l80-35 100 60 100-60 80 35M70 350l95-25 85 60 85-60 95 25M90 440l85-55 75 50 75-50 85 55M175 35l-15 165-10 40 15 85 10 60 35 100M325 35l15 165 10 40-15 85-10 60-35 100" />
      <g className="chalice-outline">
        <path d="M169 181h162c-4 63-25 104-69 118v45l33 16v14h-90v-14l33-16v-45c-44-14-65-55-69-118Z" fill="#d2ac81" />
        <path d="M169 181h162l-3 17H172z" fill="#e1c29a" />
        <path d="M267 199l-13 22 11 14-17 19 10 15-13 25 6 16-8 22 9 14-7 28m20-139 15-8m-32 27-16-3m26 18 17 5m-32 58-12 8" fill="none" />
      </g>
    </g>
    <path d="M82 173C82 87 154 45 250 45s168 42 168 128c0 142-68 275-168 349C150 448 82 315 82 173Z" stroke="#c49a7e" strokeWidth="3" />
  </svg>
)

const App = () => (
  <div className="site-shell">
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

    <main id="top">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <h1 id="hero-title">Create your outstanding hero and <span>fight through Thedas.</span></h1>
          <div className="hero-rule" aria-hidden="true" />
          <p className="hero-copy">Follow the guide and forge your hero.</p>
          <button className="primary-link" type="button" disabled>
            START WITH YOUR ANCESTRY
            <svg className="crossed-swords" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 3l2 6 11 11 3-3L9 6 4 3zm16 0-2 6L7 20l-3-3L15 6l5-3zM14 18l4-4M6 14l4 4M18 20l2 2m-14-2-2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <p className="availability-note">Ancestries coming soon</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-glow" />
          <StainedWindow />
          <Crest />
        </div>
      </section>
    </main>

    <footer className="site-footer">
      <p className="footer-notice">
        <span className="footer-wordmark">DRAW <span className="wordmark-red">RED</span></span> is an unofficial fan project inspired by Draw Steel and Dragon Age.
        It is not affiliated with or endorsed by MCDM, BioWare, or Electronic Arts.
        Draw Steel, Dragon Age, and Thedas belong to their respective owners.
      </p>
    </footer>
  </div>
)

export default App
