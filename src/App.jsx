import './App.css';
import React, { Suspense, lazy } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const AcademicsPage = lazy(() => import('./pages/AcademicsPage'));
const Admissions = lazy(() => import('./pages/Admissions'));
const ScienceExhibition2026 = lazy(() => import('./pages/ScienceExhibition2026'));
const Gallery = lazy(() => import('./pages/Gallery'));
const ContactForm = lazy(() => import('./pages/ContactForm'));
const NotFound = lazy(() => import('./pages/NotFound'));

const RouteFallback = () => (
  <div
    role="status"
    aria-live="polite"
    className="flex min-h-[50vh] items-center justify-center px-4 py-16 text-center"
  >
    <div className="space-y-3">
      <div className="mx-auto h-10 w-10 rounded-full border-4 border-teal-soft border-t-teal animate-spin" />
      <p className="font-heading text-sm font-bold text-teal-deep">Loading page...</p>
    </div>
  </div>
);

const withSuspense = (Component, props = {}) => (
  <Suspense fallback={<RouteFallback />}>
    <Component {...props} />
  </Suspense>
);

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: withSuspense(HomePage) },
      { path: '/about', element: withSuspense(AboutPage) },
      { path: '/academics', element: withSuspense(AcademicsPage) },
      { path: '/admissions', element: withSuspense(Admissions) },
      { path: '/science-exhibition-2026', element: withSuspense(ScienceExhibition2026) },
      { path: '/gallery', element: withSuspense(Gallery, { isPage: true }) },
      { path: '/contact', element: withSuspense(ContactForm, { isPage: true }) },
      { path: '*', element: withSuspense(NotFound) },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
