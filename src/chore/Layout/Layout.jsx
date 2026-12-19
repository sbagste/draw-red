import './Layout.css'
import Footer from '../Footer/Footer'
import Header from '../Header/Header'

const Layout = ({ children }) => (
  <div className="site-shell">
    <Header />
    <main id="top">{children}</main>
    <Footer />
  </div>
)

export default Layout
