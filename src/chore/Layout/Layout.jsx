import './Layout.css'
import Footer from '../Footer/Footer'
import Header from '../Header/Header'

const Layout = ({ children, homePath, navigation }) => (
  <div className="site-shell">
    <Header homePath={homePath} navigation={navigation} />
    <main id="top">{children}</main>
    <Footer />
  </div>
)

export default Layout
