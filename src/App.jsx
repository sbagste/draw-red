import { HashRouter, Route, Routes } from 'react-router';
import Layout from './chore/Layout/Layout';
import * as Pages from './pages';

const routes = {
  '/': Pages.Welcome,
  '/welcome': Pages.Welcome,
  '/ancestries': Pages.Ancestries,
  '/skills': Pages.Skills,
  '/cultures': Pages.Cultures,
  '/equipment': Pages.Equipment,
  '/perks': Pages.Perks,
};

const App = () => (
  <HashRouter>
    <Layout>
      <Routes>
        {Object.entries(routes).map(([path, Page]) => (
          <Route key={path} path={path} element={<Page />} />
        ))}
      </Routes>
    </Layout>
  </HashRouter>
);

export default App;
