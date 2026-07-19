import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import RootLayout from '../layouts/RootLayout';
import PageLoader from '../components/common/states/PageLoader';
import { ROUTES } from '../constants/routes';

// Route-level code splitting: each page becomes its own chunk.
const HomePage = lazy(() => import('../pages/Home'));
const ComponentsPage = lazy(() => import('../pages/Components'));
const ComponentDetailsPage = lazy(() => import('../pages/ComponentDetails'));
const DocumentationPage = lazy(() => import('../pages/Documentation'));
const AboutPage = lazy(() => import('../pages/About'));
const NotFoundPage = lazy(() => import('../pages/NotFound'));

const page = (element) => <Suspense fallback={<PageLoader />}>{element}</Suspense>;

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <RootLayout />,
    children: [
      { index: true, element: page(<HomePage />) },
      { path: ROUTES.COMPONENTS, element: page(<ComponentsPage />) },
      { path: ROUTES.COMPONENT_DETAILS, element: page(<ComponentDetailsPage />) },
      { path: ROUTES.DOCS, element: page(<DocumentationPage />) },
      { path: ROUTES.ABOUT, element: page(<AboutPage />) },
      { path: '*', element: page(<NotFoundPage />) },
    ],
  },
]);
