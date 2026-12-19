import { HashRouter, Route, Routes } from 'react-router'
import Layout from './chore/Layout/Layout'
import Welcome from './pages/Welcome/Welcome'

const App = () => (
  <HashRouter>
    <Layout>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/welcome" element={<Welcome />} />
      </Routes>
    </Layout>
  </HashRouter>
)

export default App
