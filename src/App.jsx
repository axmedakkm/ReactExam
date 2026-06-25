import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './pages/Layout';

import { Suspense } from 'react';
import Buy from './pages/Buy';
import Blog from './components/Blog/Blog';
import Contact from './components/Contact/Contact';
import About from './components/About/About';
import Apartment from './components/Apartment/Apartment';
import Home from './components/Home/Home';

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Suspense fallback={<p>Loading...</p>}>
            <Buy />
          </Suspense>
        },
        {
          path: "/shopPage",
          element: <Suspense fallback={<p>Loading...</p>}>
            <Blog />
          </Suspense>
        },
        {
          path: "/Blogs",
          element: <Suspense fallback={<p>Loading...</p>}>
            <Contact />
          </Suspense>
        },
        {
          path: "/Plant",
          element: <Suspense fallback={<p>Loading...</p>}>
            <About />
          </Suspense>
        },
        {
          path: "/Apartment",
          element: <Suspense fallback={<p>Loading...</p>}>
            <Apartment />
          </Suspense>
        },
        {
          path: "/Home",
          element: <Suspense fallback={<p>Loading...</p>}>
            <Home />
          </Suspense>
        },
      ]
    }
  ])
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
