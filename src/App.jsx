import { HashRouter, Route, Routes } from 'react-router';
import Layout from './chore/Layout/Layout';
import * as Pages from './pages';

const homePath = '/';

const routes = [
  { path: homePath, Page: Pages.Welcome },
  { path: '/welcome', Page: Pages.Welcome },
  { path: '/ancestries', Page: Pages.Ancestries, label: 'Ancestries' },
  { path: '/cultures', Page: Pages.Cultures, label: 'Cultures' },
  { path: '/skills', Page: Pages.Skills, label: 'Skills' },
  { path: '/perks', Page: Pages.Perks, label: 'Perks' },
  { path: '/equipment', Page: Pages.Equipment, label: 'Equipment' },
];

const navigation = routes.filter(({ label }) => label);

const App = () => (
  <HashRouter>
    <Layout homePath={homePath} navigation={navigation}>
      <Routes>
        {routes.map(({ path, Page }) => (
          <Route key={path} path={path} element={<Page />} />
        ))}
      </Routes>
    </Layout>
  </HashRouter>
);

export default App;
