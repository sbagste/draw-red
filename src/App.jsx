import { HashRouter, Route, Routes } from 'react-router';
import Layout from './chore/Layout/Layout';
import * as Pages from './pages';
import { classes } from './pages/Classes/classData';

const homePath = '/';

const classRoutes = classes.flatMap((classOption) => [
  {
    path: `/classes/${classOption.id}`,
    Page: Pages.ClassDocument,
    classId: classOption.id,
  },
  ...classOption.specializations.flatMap((specialization) => [
    {
      path: `/classes/${classOption.id}/${specialization.id}`,
      Page: Pages.ClassDocument,
      classId: classOption.id,
      specializationId: specialization.id,
    },
    ...(specialization.relatedDocuments ?? []).map((document) => ({
      path: `/classes/${classOption.id}/${specialization.id}/${document.id}`,
      Page: Pages.ClassDocument,
      classId: classOption.id,
      specializationId: specialization.id,
      documentId: document.id,
    })),
  ]),
]);

const routes = [
  { path: homePath, Page: Pages.Welcome },
  { path: '/welcome', Page: Pages.Welcome },
  { path: '/ancestries', Page: Pages.Ancestries },
  { path: '/cultures', Page: Pages.Cultures },
  { path: '/classes', Page: Pages.Classes },
  ...classRoutes,
  { path: '/skills', Page: Pages.Skills },
  { path: '/perks', Page: Pages.Perks },
  { path: '/equipment', Page: Pages.Equipment },
];

const navigation = [
  { path: '/ancestries', label: 'Ancestries' },
  { path: '/cultures', label: 'Cultures' },
  {
    path: '/classes',
    label: 'Classes',
    children: [
      { path: '/classes', label: 'All Classes' },
      ...classes.map((classOption) => ({
        path: `/classes/${classOption.id}`,
        label: classOption.label,
        children: classOption.specializations.map((specialization) => ({
          path: `/classes/${classOption.id}/${specialization.id}`,
          label: specialization.label,
        })),
      })),
    ],
  },
  { path: '/skills', label: 'Skills' },
  { path: '/perks', label: 'Perks' },
  { path: '/equipment', label: 'Equipment' },
];

const App = () => (
  <HashRouter>
    <Layout homePath={homePath} navigation={navigation}>
      <Routes>
        {routes.map(({ path, Page, classId, specializationId, documentId }) => (
          <Route
            key={path}
            path={path}
            element={
              <Page
                classId={classId}
                specializationId={specializationId}
                documentId={documentId}
              />
            }
          />
        ))}
      </Routes>
    </Layout>
  </HashRouter>
);

export default App;
